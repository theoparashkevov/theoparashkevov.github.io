#!/usr/bin/env node

/**
 * Translates blog posts from src/content/blog/*.md into every non-default
 * language (see src/i18n/utils.ts) using an LLM API, writing the results as
 * markdown source to src/content/blog/<lang>/. See ADR-0013.
 *
 * Incremental: a committed hash cache (src/content/blog/.translation-cache.json)
 * records the source hash of each translated file, so only new or changed
 * English posts are re-translated.
 *
 * Providers (first match wins):
 *   ANTHROPIC_API_KEY  → Anthropic Messages API (default model: claude-3-5-sonnet-20241022)
 *   OPENAI_API_KEY     → OpenAI Chat Completions (default model: gpt-4o-mini)
 * Override the model with TRANSLATE_MODEL.
 *
 * Usage:
 *   npm run translate              # translate new/changed posts
 *   npm run translate -- --check   # exit 1 if any translation is missing or stale (for CI)
 *   npm run translate -- --force   # re-translate everything
 *
 * Without an API key the script skips translation (the site falls back to
 * English at build time), so builds never depend on it.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

// Keep in sync with routedLangs in src/i18n/utils.ts
const TARGET_LANGS = ['zh', 'de'];

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const POSTS_DIR = path.join(SCRIPT_DIR, '..', 'src', 'content', 'blog');
const CACHE_FILE = path.join(POSTS_DIR, '.translation-cache.json');

const CHECK_MODE = process.argv.includes('--check');
const FORCE_MODE = process.argv.includes('--force');

function hashContent(content) {
  return crypto.createHash('sha256').update(content).digest('hex');
}

function loadCache() {
  if (!fs.existsSync(CACHE_FILE)) return {};
  return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
}

function saveCache(cache) {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2) + '\n');
}

function languageName(locale) {
  return new Intl.DisplayNames(['en'], { type: 'language' }).of(locale) ?? locale;
}

function buildPrompt(locale, markdown) {
  const language = languageName(locale);
  const system = [
    `You are a professional technical translator. Translate the following blog post from English to ${language}.`,
    'Rules:',
    '- Output ONLY the translated markdown file, starting with the YAML front matter. No commentary, no code fences around the whole file.',
    '- Keep the YAML front matter structure and all keys unchanged. Translate only the values of "title", "description", "heroAlt" and "excerpt". Keep "categories", "tags", "author", "heroImage", "pubDate", "updatedDate", "math" and "draft" unchanged.',
    '- Preserve all markdown structure: headings, lists, tables, links, and image references.',
    '- Never translate content inside code blocks or inline code. Keep identifiers, commands, and API names as-is.',
    '- Preserve math notation ($...$, $$...$$) exactly.',
    '- Keep URLs, file paths, and HTML tags unchanged.',
    '- Use natural, fluent technical language, not word-for-word translation.',
  ].join('\n');
  return { system, user: markdown };
}

function getProvider() {
  const model = process.env.TRANSLATE_MODEL;

  if (process.env.ANTHROPIC_API_KEY) {
    const modelName = model || 'claude-3-5-sonnet-20241022';
    return {
      name: `anthropic/${modelName}`,
      translate: async (system, user) => {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-api-key': process.env.ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: modelName,
            max_tokens: 8192,
            system,
            messages: [{ role: 'user', content: user }],
          }),
        });
        if (!res.ok) {
          throw new Error(`Anthropic API error ${res.status}: ${await res.text()}`);
        }
        const data = await res.json();
        return data.content
          .filter((block) => block.type === 'text')
          .map((block) => block.text)
          .join('');
      },
    };
  }

  if (process.env.OPENAI_API_KEY) {
    const modelName = model || 'gpt-4o-mini';
    return {
      name: `openai/${modelName}`,
      translate: async (system, user) => {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: modelName,
            messages: [
              { role: 'system', content: system },
              { role: 'user', content: user },
            ],
          }),
        });
        if (!res.ok) {
          throw new Error(`OpenAI API error ${res.status}: ${await res.text()}`);
        }
        const data = await res.json();
        return data.choices[0].message.content;
      },
    };
  }

  return null;
}

/** Remove a wrapping code fence if the model added one despite instructions. */
function unwrapFences(output) {
  const trimmed = output.trim();
  const match = trimmed.match(/^```(?:markdown|md|yaml)?\n([\s\S]*)\n```$/);
  return match ? match[1] : trimmed;
}

async function main() {
  const sourceFiles = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => !/^draft:\s*true$/m.test(fs.readFileSync(path.join(POSTS_DIR, f), 'utf8')))
    .sort();

  if (sourceFiles.length === 0) {
    console.log('No posts found in', POSTS_DIR);
    return;
  }

  const cache = loadCache();
  const provider = CHECK_MODE ? null : getProvider();

  if (!CHECK_MODE && !provider) {
    console.log('No ANTHROPIC_API_KEY or OPENAI_API_KEY set — skipping translation.');
    console.log('The site builds fine without translations (English fallback).');
    return;
  }
  if (provider) {
    console.log(`Using provider: ${provider.name}`);
  }

  let stale = 0;
  let translated = 0;
  let failed = 0;

  for (const lang of TARGET_LANGS) {
    const langDir = path.join(POSTS_DIR, lang);
    const language = languageName(lang);

    for (const file of sourceFiles) {
      const sourcePath = path.join(POSTS_DIR, file);
      const targetPath = path.join(langDir, file);
      const source = fs.readFileSync(sourcePath, 'utf8');
      const sourceHash = hashContent(source);
      const cacheKey = `${lang}/${file}`;

      const upToDate = !FORCE_MODE && cache[cacheKey] === sourceHash && fs.existsSync(targetPath);
      if (upToDate) continue;

      stale++;

      if (CHECK_MODE) {
        console.log(`STALE [${language}] ${file}`);
        continue;
      }

      console.log(`Translating [${language}] ${file} ...`);
      try {
        const { system, user } = buildPrompt(lang, source);
        const output = unwrapFences(await provider.translate(system, user));

        if (!output.startsWith('---')) {
          throw new Error('Model output does not start with YAML front matter — refusing to write');
        }

        if (!fs.existsSync(langDir)) {
          fs.mkdirSync(langDir, { recursive: true });
        }
        fs.writeFileSync(targetPath, output + '\n');
        cache[cacheKey] = sourceHash;
        saveCache(cache);
        translated++;
      } catch (err) {
        failed++;
        console.error(`FAILED [${language}] ${file}:`, err instanceof Error ? err.message : err);
      }
    }
  }

  if (CHECK_MODE) {
    if (stale > 0) {
      console.log(
        `\n${stale} translation(s) missing or stale. Run \`npm run translate\` to update.`
      );
      process.exit(1);
    }
    console.log('All translations are up to date.');
    return;
  }

  console.log(
    `\nDone: ${translated} translated, ${stale - translated - failed} already up to date, ${failed} failed.`
  );
  if (failed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Translation failed:', err);
  process.exit(1);
});

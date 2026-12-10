/**
 * UI strings for the About, Contact, and Projects pages, per language.
 * English is the source of truth — the PageStrings type forces every
 * language to define the same keys. See ADR-0013 and docs/handbook/i18n.md.
 */

const en = {
  about: {
    metaTitle: 'About',
    metaDescription:
      'About Teo Parashkevov, Machine Learning Engineer and Senior Python Developer: skills, tech stack, education, certifications and background.',
    heroEyebrow: 'About me',
    heroGreeting: "Hi, I'm",
    heroP1:
      "I'm a Machine Learning and Software Engineer with a solid foundation in both the theory and the practice of the field, and I bring that depth to every project I take on.",
    heroP2:
      'With a deep understanding of Python and machine learning algorithms, I combine technical expertise with a problem-solving mindset, and I have helped numerous organizations develop and deploy solutions to complex problems.',
    heroP3:
      'Beyond the technical side, I communicate clearly, have a keen eye for detail and enjoy collaborating with developers, data scientists and stakeholders to deliver high-quality work that exceeds expectations.',
    getInTouch: 'Get in touch',
    viewProjects: 'View projects',
    factFocusLabel: 'Focus',
    factFocusValue: 'Machine learning & scalable Python systems',
    factEducationLabel: 'Education',
    factEducationValue: "Bachelor's in Computer Science and Engineering, Southeast University",
    factLanguagesLabel: 'Languages',
    factLanguagesValue: 'English C1 · German C1 · Chinese HSK 4',
    portraitAlt: 'Portrait of {name} in a dark blazer with arms crossed',
    nav: {
      skills: 'Skills',
      stack: 'Tech stack',
      journey: 'Journey',
      certifications: 'Certifications',
      background: 'Background',
      whatsNext: "What's next",
    },
    onThisPage: 'On this page',
    backToTop: 'Back to top',
    skillsEyebrow: 'What I do',
    skillsTitle: 'Skills',
    skillsIntro:
      "I develop robust, scalable software systems that use machine learning algorithms to deliver exceptional performance and accuracy. Whether it's building data pipelines, training and evaluating models, or designing and implementing complex algorithms, I'm always up for a challenge.",
    hardSkillsTitle: 'Hard skills',
    hardSkills: [
      {
        title: 'Machine Learning',
        description:
          'Developing and deploying machine learning models for natural language processing, computer vision and predictive analytics.',
      },
      {
        title: 'Software Engineering',
        description:
          'Designing and building scalable, robust and efficient software, with a focus on performance optimization and maintainable code.',
      },
      {
        title: 'Object-oriented Programming',
        description:
          'Industry-standard OOP: design patterns, clean code and clean architecture. I have built and maintained both small and large-scale applications.',
      },
      {
        title: 'Database Design',
        description:
          'Designing and managing relational databases such as PostgreSQL and MySQL as a reliable foundation for data-driven applications.',
      },
      {
        title: 'Data Analysis',
        description:
          'Data preprocessing, exploratory data analysis and statistical modeling that enable insightful, data-driven decisions.',
      },
    ],
    languagesNote:
      'Over the years I have honed my skills in several programming languages and am well-versed in popular machine learning frameworks, including:',
    softSkillsTitle: 'Soft skills',
    softSkills: [
      {
        title: 'Communication',
        description:
          'Clear communication with developers, data scientists and stakeholders, which is vital for delivering solutions that meet and exceed expectations.',
      },
      {
        title: 'Teamwork & Leadership',
        description:
          'A team player who enjoys collaborating and works effectively as part of a team.',
      },
      {
        title: 'Problem-solving',
        description:
          'Solving complex problems and turning them into innovative solutions built on machine learning algorithms.',
      },
      {
        title: 'Attention to detail',
        description:
          'A keen eye for the specifics and intricacies that make software systems robust, scalable, accurate and performant.',
      },
      {
        title: 'Continuous learning',
        description:
          'Staying current with machine learning and AI through hackathons, conferences, meetups and open-source projects.',
      },
    ],
    stackEyebrow: 'Toolbox',
    stackTitle: 'Programming languages & tech stacks',
    stackIntro:
      'The languages, frameworks and platforms I reach for, grouped by the kind of work they power.',
    techGroups: [
      {
        title: 'Data Science & Machine Learning',
        summary:
          'Python with NumPy for numerical work, Pandas for data manipulation and scikit-learn for machine learning: a streamlined workflow to preprocess and explore data, then train and evaluate predictive models.',
        itemDescriptions: [
          'Programming',
          'Data science framework',
          'Data science framework',
          'ML framework',
        ],
      },
      {
        title: 'Generative AI & LLMs',
        summary:
          'Large language model applications: LLM APIs, agent frameworks and local models for retrieval-augmented generation over vector databases such as pgvector, function calling and structured output.',
        itemDescriptions: [
          'LLM API',
          'Agent & LLM framework',
          'Local LLM runtime',
          'Transformers & models',
        ],
      },
      {
        title: 'Machine Learning & Forecasting',
        summary:
          'Deep learning and gradient-boosted models for prediction and forecasting, plus MLOps tooling to track experiments and serve models reliably in production.',
        itemDescriptions: [
          'Deep learning framework',
          'Deep learning framework',
          'Gradient boosting',
          'MLOps & experiment tracking',
          'faster-whisper · VAD · diarization',
        ],
      },
      {
        title: 'APIs & Backend',
        summary:
          'Service-to-service and user-facing APIs: REST and WebSocket/SSE endpoints, high-performance Python APIs and strongly typed RPC for integrating analytics platforms with backend services.',
        itemDescriptions: ['Python API framework', 'RPC framework', 'WebSockets & realtime'],
      },
      {
        title: 'Web Development',
        summary:
          'Django on the backend with HTML5 and CSS3 on the front end, complemented by Selenium for automated testing and web scraping.',
        itemDescriptions: [
          'Python web framework',
          'Web scraping & testing',
          'Markup language',
          'Styling language',
          'Typed JavaScript',
          'Extensions · tabCapture · AudioWorklet',
        ],
      },
      {
        title: 'Object-oriented & Functional Programming',
        summary:
          'C and C++ for object-oriented design combined with functional programming principles: low-level efficiency with modern paradigms for flexible, performant software.',
        itemDescriptions: ['Programming', 'Programming'],
      },
      {
        title: 'Version Control',
        summary:
          'Git for efficient branching and version tracking, and GitHub for collaborative workflows, code reviews, project management and CI/CD.',
        itemDescriptions: ['Version control', 'Version control & CI/CD'],
      },
      {
        title: 'DevOps & CI/CD',
        summary:
          'Automated pipelines and container orchestration for building, testing and deploying reliably: CI with GitHub Actions, Kubernetes for orchestration and Nginx as a reverse proxy and ingress.',
        itemDescriptions: [
          'CI/CD pipelines',
          'Container orchestration',
          'Reverse proxy & ingress',
          'Git hosting & CI',
        ],
      },
      {
        title: 'Self-hosted Infrastructure & Platforms',
        summary:
          'The platforms I run and maintain myself: lightweight Kubernetes with k3s and containerd on Proxmox VE hypervisors, load balancing with MetalLB, service discovery with CoreDNS, secure remote access over OpenVPN, TLS via Let\u2019s Encrypt and a private container registry with Harbor.',
        itemDescriptions: [
          'Lightweight Kubernetes',
          'Container runtime',
          'Virtualization platform',
          'Load balancer',
          'Service discovery & DNS',
          'VPN & remote access',
          'TLS certificates',
          'Container registry',
        ],
      },
      {
        title: 'Enterprise & Manufacturing Integrations',
        summary:
          'Integrating AI and data systems with enterprise environments: Microsoft 365 collaboration suites, identity and access management with Active Directory, and shop-floor connectivity through OPC UA, ERP and MES systems — down to production formats such as MPR, DXF and BHX.',
        itemDescriptions: [
          'SharePoint · Exchange · Teams',
          'Collaboration & comms',
          'Identity & access (Entra)',
          'Industrial interoperability',
          'ERP & MES integration',
          'MPR / DXF / BHX formats',
        ],
      },
      {
        title: 'Core Development & Tooling',
        summary:
          'Day-to-day languages, environments and tools beyond the ML stack: systems and CLI work in Go and the fish shell, terminal editors from VS Code over Remote-SSH to Neovim and Emacs, and Herdr for running coding agents that keep working in the background.',
        itemDescriptions: [
          'Systems programming',
          'Shell scripting',
          'Editor · Remote-SSH',
          'Terminal editor',
          'Terminal editor',
          'Agent runtime',
        ],
      },
      {
        title: 'Database Design & Management',
        summary:
          'Relational databases such as PostgreSQL and MySQL: scalable, efficient storage and retrieval that gives data-driven applications a reliable foundation.',
        itemDescriptions: [
          'Database management system',
          'Database management system',
          'Cloud data warehouse',
        ],
      },
      {
        title: 'Cloud',
        summary:
          'Amazon Web Services for compute, storage, databases, machine learning and more, to build, deploy and scale applications in the cloud.',
        itemDescriptions: ['Cloud platform'],
      },
      {
        title: 'Virtualization & Hypervisors',
        summary:
          'Docker for lightweight containers, VirtualBox for desktop virtual machines and QEMU for flexible full-system emulation.',
        itemDescriptions: ['Containerization', 'Emulator & hypervisor', 'Hypervisor'],
      },
      {
        title: 'System Administration & Networking',
        summary:
          'Linux, with Debian as a stable distribution and Bash for automation, plus CMake and GCC for building and compiling, and SSH for remote access.',
        itemDescriptions: [
          'Operating system',
          'Linux distribution',
          'Shell scripting',
          'Build system',
          'Compiler',
          'Remote access',
        ],
      },
    ],
    journeyEyebrow: 'Education & experience',
    journeyTitle: 'My journey',
    journeyIntro:
      'A path marked by languages and adaptability: from a German language school in Bulgaria to a Computer Science degree taught entirely in Chinese, and on to engineering machine learning systems.',
    journeyEducation: 'Education',
    journeyExperience: 'Experience',
    journeyHighlights: 'Highlights',
    journeyPeople: 'Close professional relations',
    journeySortLabel: 'Sort journey',
    journeySortNewest: 'Newest first',
    journeySortOldest: 'Oldest first',
    cvExport: 'Export as CV',
    journeySteps: [
      {
        label: '2010 – 2015 · High school',
        title: 'German Language School',
        place: 'Ruse, Bulgaria',
        imageAlts: ['Emblem of the Friedrich Schiller German Language School in Ruse'],
        body: [
          'An educational path shaped by languages and a commitment to academic excellence. I graduated at the top of my class with honors.',
          'Alongside my studies I earned the German language diploma DSD II and a Cambridge English certificate, both at C1 level.',
        ],
        highlights: ['Top of class, with honors', 'DSD II · C1', 'Cambridge · C1'],
      },
      {
        label: '2015 – 2016 · University',
        title: 'Chinese Language Program',
        place: 'Southeast University · Nanjing, China',
        imageAlts: ['Southeast University emblem'],
        body: [
          'I continued my studies in a new culture at Southeast University in Nanjing. Undaunted by the language barrier, I completed a rigorous one-year Chinese language program and quickly reached the proficiency needed for a degree taught in Chinese.',
        ],
        highlights: ['Intensive one-year program'],
      },
      {
        label: '2019 – 2020 · Internship',
        title: 'Python Developer Intern',
        place: 'Southeast University · Nanjing, China',
        imageAlts: ['Southeast University emblem'],
        body: [
          'My first industry role: developing and testing Python code, troubleshooting technical issues and automating the testing of a new web application — from simulating user interactions to parsing data and generating detailed performance reports.',
        ],
        highlights: ['Python', 'Test automation', 'Data visualization'],
      },
      {
        label: '2019 – 2020 · Internship',
        title: 'Software Engineer Intern',
        place: 'Microsoft · Shanghai, China',
        imageAlts: ['Microsoft logo'],
        body: [
          'I designed, built and tested real product features across Microsoft platforms and services, working in C#, Java, Python and TypeScript. I collaborated with cross-functional teams and gained hands-on experience with Azure and modern cloud engineering in a fast-paced, global environment.',
        ],
        highlights: ['C# · Java · TypeScript', 'Azure'],
      },
      {
        label: '2016 – 2021 · University',
        title: "Bachelor's in Computer Science and Engineering",
        place: 'Southeast University · Nanjing, China',
        imageAlts: ['Southeast University emblem'],
        body: [
          'A four-year degree conducted entirely in Chinese. It sharpened my ability to adapt quickly to unfamiliar environments, grasp complex concepts and navigate diverse academic settings.',
          'Alongside my degree I worked as an NLP engineer and researcher, designing and training models on data extracted from Chinese travel websites — recommendation engines, sentiment analysis and predictive analytics — using NLTK, SpaCy and Gensim.',
        ],
        highlights: ['Taught entirely in Chinese', 'NLP research'],
      },
      {
        label: '2020 – 2022 · 2 years',
        title: 'Python & Embedded Systems Developer',
        place: 'ClusterDesktop · Sofia, Bulgaria',
        imageAlts: ['ClusterDesktop logo'],
        body: [
          'Server-side automation for data extraction and manipulation, embedded C development on Linux, and a facial recognition system for internal security applications. I optimized existing server applications to reduce memory and resource usage on Debian systems.',
        ],
        highlights: ['Python', 'Embedded C', 'Linux'],
      },
      {
        label: '2021 – 2022 · 1 year',
        title: '.NET & Python Developer · ML Engineer',
        place: 'Incess · Sofia, Bulgaria',
        imageAlts: ['Incess logo'],
        body: [
          'Desktop application development in .NET with MySQL database design and integration, Python modules for web scraping, system administration automation and two-factor authentication — plus data analysis and image processing work.',
        ],
        highlights: ['.NET', 'MySQL', 'Automation'],
      },
      {
        label: '2022 – 2024 · 2 years',
        title: 'Software Engineer → Senior Software Engineer (AI/ML)',
        place: 'B EYE · Sofia, Bulgaria',
        imageAlts: ['B EYE logo'],
        body: [
          'Platform engineering and AI/ML development: building Django backends that expose internal ML solutions and data analytics, machine learning for demand time-series prediction, and software that helps supply planners in manufacturing find optimal resource allocation during shortages and supply chain disruptions.',
        ],
        highlights: ['Python', 'Django', 'ML in production'],
      },
      {
        label: '2024 – Present',
        title: 'AI Solutions Manager & Software Product Development Team Lead',
        place: 'B EYE · Sofia, Bulgaria',
        imageAlts: ['B EYE logo'],
        body: [
          'I lead teams of ML engineers, developers and DevOps specialists, architecting scalable AI solutions from data ingestion to deployment — traditional ML and Generative AI, LLMs, vector databases and RAG systems — while managing projects from requirements to delivery and mentoring developers through code reviews and workshops.',
        ],
        highlights: ['Team leadership', 'Generative AI', 'RAG', 'Architecture'],
      },
      {
        label: '2022 – 2023 · Consulting',
        title: 'AI Consultant · Supply Chain Optimization',
        place: 'Edwards Lifesciences',
        imageAlts: ['Edwards Lifesciences logo'],
        body: [
          'Designed and built a material shortage optimization platform for supply planners in manufacturing: a set of Python tools with machine learning libraries for production and supply chain optimization, integrating a local Qlik Sense server with a Python framework over gRPC.',
          'The platform analyzes bill-of-materials structures under constraints such as budget, time and distance, and computes optimization strategies for chosen output variables — for example, optimizing delivery time given constraints on a specific material. Supply planners can simulate scenarios, compare allocation strategies and track KPIs such as inventory levels, supplier performance and lead times.',
        ],
        highlights: ['Python', 'gRPC', 'Qlik Sense', 'Optimization'],
      },
      {
        label: '2022 – 2023 · Consulting',
        title: 'AI Consultant · Healthcare Data Platform',
        place: 'AstraZeneca · MSD',
        imageAlts: ['AstraZeneca logo', 'MSD logo'],
        body: [
          'Led the development of a patient survey platform supporting breast cancer patients, in partnership with a Bulgarian non-profit organization. Patients in different focus groups, organized by disease stage, complete surveys on their physical and mental status; dependent questions are connected and machine learning models produce analyses and reports for each survey campaign.',
          'The platform was built with industry-standard encryption and compliance measures to protect sensitive health information, and it was designed to integrate with existing healthcare systems and EHR databases.',
        ],
        highlights: ['Team leadership', 'ML pipelines', 'Healthcare', 'Privacy'],
      },
      {
        label: '2024 · Consulting',
        title: 'AI Consultant · Production Optimization',
        place: 'Valmet',
        imageAlts: ['Valmet logo'],
        body: [
          'Worked embedded with an internal development team to enhance their production optimization software. The team had built an internal classification system for rolls of production-line products and materials; I helped redesign and optimize it on a Python backend, modeling the different levels of the production life cycle with clean object-oriented abstractions.',
        ],
        highlights: ['Python', 'OOP design', 'Production systems'],
      },
      {
        label: '2025 – 2026 · Consulting',
        title: 'AI Consultant · Enterprise AI',
        place: 'Merck Group',
        imageAlts: ['Merck Group logo'],
        body: [
          'Delivered two projects over the course of a year. The first was an internal Text-to-SQL solution backed by a Snowflake data warehouse: an easy-to-use visual interface where business users can ask questions in natural language and get real-time answers from live data, with a variety of AI providers integrated behind a common layer.',
          'The second was an independent development project: a knowledge capture, consolidation and management system for internal pharmaceutical research data, designed and implemented end to end for the stakeholder.',
        ],
        highlights: ['Text-to-SQL', 'Snowflake', 'LLMs', 'Knowledge management'],
      },
      {
        label: '2026 · Consulting',
        title: 'AI Consultant · Predictive Analytics',
        place: 'Novocure',
        imageAlts: ['Novocure logo'],
        body: [
          'Led the AI team in developing a machine learning forecasting algorithm for prescription behavior. Based on the available data sources, we trained and compared models — XGBoost, random forest and polynomial regression — to forecast, within a three-to-six-month horizon, whether a given healthcare professional or organization would prescribe a given medical product.',
        ],
        highlights: ['XGBoost', 'Forecasting', 'Team leadership'],
      },
      {
        label: '2025 – 2026 · 1 year',
        title: 'Chief Technology Officer',
        place: 'FluxAnalytics',
        imageAlts: ['FluxAnalytics logo'],
        body: [
          'Led the technical design and architecture of Flux end to end — agent orchestration, real-time meeting intelligence and the knowledge layer — and solved the hardest engineering problems across the stack. Flux is an early-stage AI company working on context debt.',
        ],
        highlights: ['CTO', 'Agent orchestration', 'Early-stage'],
      },
      {
        label: '2026 – Present',
        title: 'Senior Artificial Intelligence Engineer',
        place: 'adesso Bulgaria',
        imageAlts: ['adesso logo'],
        body: [
          'Senior engineering role in one of the leading IT service providers in the DACH region: designing and building production AI systems — from classical machine learning to Generative AI and LLM-powered solutions — for enterprise clients across industries.',
        ],
        highlights: ['Generative AI', 'Enterprise AI', 'Solution architecture'],
      },
    ],
    certEyebrow: 'Credentials',
    certTitle: 'Certifications',
    certIntro:
      'Machine learning, cloud and language certifications. Course certificates link to their verification pages.',
    certGroupTitles: ['Machine Learning & AI', 'Cloud', 'Languages'],
    certLanguageLevels: ['Level C1', 'Level C1', 'Level 4'],
    backgroundEyebrow: 'Background',
    backgroundTitle: "Problems I've worked on",
    backgroundIntro:
      'In my previous roles I have worked on a wide variety of projects across machine learning and software engineering.',
    domains: [
      { title: 'Computer vision', context: 'Algorithms for autonomous vehicles' },
      { title: 'Natural language processing', context: 'Models for chatbots' },
      { title: 'Recommendation systems', context: 'For e-commerce platforms' },
      { title: 'Fraud detection', context: 'Systems for financial institutions' },
      { title: 'Sentiment analysis', context: 'Models for social media platforms' },
    ],
    commitment:
      'As a Senior Python Developer and Machine Learning Engineer, I am committed to delivering high-quality solutions that meet and exceed the expectations of my clients. I believe the key to success is a combination of:',
    principles: ['Technical excellence', 'Collaboration', 'Customer-centric approach'],
    nextEyebrow: 'Future endeavors',
    nextTitle: "What's next",
    nextP1:
      "Looking ahead, I'm dedicated to exploring new horizons in Machine Learning and Software Engineering. I'm eager to keep contributing to impactful projects that push the boundaries of innovation and make a positive difference in the world.",
    nextP2a:
      'Feel free to reach out by email for collaboration, discussions or any inquiries, and connect with me on LinkedIn to stay updated with my latest endeavors. You can also browse my work on the',
    nextProjectsLink: 'Projects',
    nextP2b: 'page.',
    contactMe: 'Contact me',
    email: 'Email',
    opensNewTab: '(opens in a new tab)',
  },
  cv: {
    metaTitle: 'CV',
    metaDescription:
      'Curriculum vitae of Teo Parashkevov, Machine Learning Engineer and Senior Python Developer, in the European (Europass) format.',
    backToAbout: 'Back to about',
    savePdf: 'Save as PDF',
    profileTitle: 'About me',
    workTitle: 'Work experience',
    educationTitle: 'Education and training',
    languagesTitle: 'Language skills',
    skillsTitle: 'Digital skills',
    softSkillsTitle: 'Soft skills',
    domainsTitle: 'Industry experience',
    certificationsTitle: 'Certifications',
    languages: [
      { name: 'Bulgarian', level: 'Mother tongue' },
      { name: 'English', level: 'C1 · Cambridge CAE' },
      { name: 'German', level: 'C1 · DSD II' },
      { name: 'Chinese', level: 'HSK 4' },
    ],
  },
  newsletter: {
    metaTitle: 'AI Newsletter',
    metaDescription:
      'A daily, automatically generated digest of AI news and research papers. Subscribe via RSS or read the latest edition here.',
    title: 'AI & CS Digest',
    intro:
      'Every morning a scheduled agent collects the notable AI news and research papers of the day into a digest. Subscribe to the feed, or read the latest edition below.',
    subscribeTitle: 'Subscribe',
    subscribeText: 'Add the RSS feed to your reader to get every edition as it lands.',
    feedLabel: 'RSS feed',
    latestBadge: 'Latest edition',
    archiveTitle: 'Past editions',
    newsCount: '{count} news',
    papersCount: '{count} papers',
    windowLabel: 'Coverage window',
    generatedLabel: 'Automatically generated digest',
    backToLatest: 'Back to the latest edition',
    copyFeed: 'Copy URL',
    feedCopied: 'Copied!',
    feedCopyFailed: 'Copy failed',
    feedCopyStatus: 'Feed URL copied to clipboard',
    feedCopyFailedStatus: 'Copy failed. Select the feed URL to copy it manually.',
    newerEdition: 'Newer edition',
    olderEdition: 'Older edition',
    editionsCount: '{count} editions',
    newsTotal: '{count} news items',
    papersTotal: '{count} papers',
  },
  contact: {
    metaTitle: 'Contact',
    metaDescription:
      'Get in touch with Teo Parashkevov about job opportunities, development collaboration, or mentoring.',
    badge: 'Contact',
    titleA: "Let's",
    titleAccent: 'work together',
    subtitle:
      "Whether it's a role, a project, or mentoring, the best way to reach me is by email. Pick the topic that fits and a message will be ready to go.",
    emailBody: 'Hello Teo,\r\n\r\nI am reaching out to you, because ...',
    purposes: [
      {
        title: 'Job Opportunities',
        subject: 'Job Opportunity',
        text: 'If you are a recruiter or a hiring manager interested in my profile, I welcome you to reach out to me regarding any job opportunities.',
      },
      {
        title: 'Development Collaboration',
        subject: 'Development Collaboration',
        text: "If you are a passionate developer looking to create innovative projects together, please don't hesitate to get in touch for potential collaboration.",
      },
      {
        title: 'Teaching',
        subject: 'Mentoring',
        text: "If you're seeking to enhance your programming skills or embark on a journey in software development, feel free to contact me for mentoring opportunities.",
      },
    ],
    cardCta: 'Send me an email',
    qrHeading: 'Save my contact details',
    qrBadge: 'Scan to save',
    qrTitle: 'Add me to your contacts',
    qrText: 'Point your phone camera at the code to save my contact details — no typing needed.',
    qrDownload: 'Download vCard',
    waysAria: 'Ways to work with me',
    elsewhereTitle: 'Find me elsewhere',
    elsewhereSubtitle: 'Follow along, browse my code, or subscribe to new posts.',
    socialDescriptions: {
      GitHub: 'Code and open-source work',
      LinkedIn: 'Connect professionally',
      YouTube: 'Talks and tutorials',
      Email: 'The direct line',
      RSS: 'Follow new posts',
    },
    copy: 'Copy',
    copied: 'Copied!',
    copyManually: 'Copy manually',
    copyAria: 'Copy email address {email}',
    copiedAria: 'Copied {email}',
    copiedStatus: 'Email address copied to clipboard',
    copyFailedStatus: 'Copy failed. Select the email address to copy it manually.',
    opensNewTab: '(opens in a new tab)',
  },
  projects: {
    metaTitle: 'Projects',
    metaDescription:
      'Explore projects and work by Teo Parashkevov in machine learning, optimization, backend development, and more.',
    badge: 'Selected work',
    title: 'Projects',
    subtitle:
      'A selection of my recent work and contributions, from manufacturing optimization and healthcare analytics to open learning resources and systems tooling.',
    items: [
      {
        name: 'Manufacturing Optimization',
        description:
          'MRP/ERP optimization software based on linear programming and neural network optimization.',
      },
      {
        name: 'Referendo',
        description:
          'Python-based medical healthcare web platform for data analytics using surveys.',
      },
      {
        name: 'Python Learning Materials',
        description:
          'Various resources for learning the Python programming language, including code examples, exercises, and projects. Whether you are a beginner or an experienced programmer, you will find something useful here to help you improve your Python skills.',
      },
      {
        name: 'Telegram Resource Management Bot',
        description: 'A resource management bot service for Linux written in C/C++.',
      },
    ],
    tagsAria: 'Technologies and topics for {name}',
    moreTitle: 'More on GitHub',
    moreText:
      'Code, experiments and open-source work live on my GitHub profile. Interested in collaborating or learning more about my work? Get in touch.',
    viewGithub: 'View GitHub profile',
    getInTouch: 'Get in touch',
    opensNewTab: '(opens in a new tab)',
  },
};

export type PageStrings = typeof en;

const zh: PageStrings = {
  about: {
    metaTitle: '关于',
    metaDescription:
      '关于 Teo Parashkevov——机器学习工程师、高级 Python 开发者：技能、技术栈、教育背景、证书与经历。',
    heroEyebrow: '关于我',
    heroGreeting: '你好，我是',
    heroP1:
      '我是一名机器学习与软件工程师，在该领域的理论与实践方面都有扎实的基础，并将这份深度投入到每一个项目中。',
    heroP2:
      '凭借对 Python 和机器学习算法的深入理解，我将技术专长与解决问题的思维方式相结合，已帮助众多组织开发和部署复杂问题的解决方案。',
    heroP3:
      '在技术之外，我沟通清晰、注重细节，喜欢与开发者、数据科学家和利益相关者合作，交付超出预期的高质量成果。',
    getInTouch: '联系我',
    viewProjects: '查看项目',
    factFocusLabel: '专注领域',
    factFocusValue: '机器学习与可扩展的 Python 系统',
    factEducationLabel: '教育背景',
    factEducationValue: '计算机科学与工程学士，东南大学',
    factLanguagesLabel: '语言',
    factLanguagesValue: '英语 C1 · 德语 C1 · 中文 HSK 4',
    portraitAlt: '{name} 的肖像照，身着深色西装外套，双臂交叉',
    nav: {
      skills: '技能',
      stack: '技术栈',
      journey: '经历',
      certifications: '证书',
      background: '背景',
      whatsNext: '未来方向',
    },
    onThisPage: '本页目录',
    backToTop: '回到顶部',
    skillsEyebrow: '我的方向',
    skillsTitle: '技能',
    skillsIntro:
      '我开发健壮、可扩展的软件系统，利用机器学习算法实现卓越的性能与准确性。无论是构建数据管道、训练与评估模型，还是设计与实现复杂算法，我都乐于迎接挑战。',
    hardSkillsTitle: '硬技能',
    hardSkills: [
      {
        title: '机器学习',
        description: '开发和部署用于自然语言处理、计算机视觉与预测分析的机器学习模型。',
      },
      {
        title: '软件工程',
        description: '设计并构建可扩展、健壮且高效的软件，注重性能优化与可维护的代码。',
      },
      {
        title: '面向对象编程',
        description:
          '业界标准的 OOP：设计模式、整洁代码与整洁架构。我构建并维护过小型和大型的应用。',
      },
      {
        title: '数据库设计',
        description: '设计并管理 PostgreSQL、MySQL 等关系型数据库，为数据驱动的应用提供可靠基础。',
      },
      {
        title: '数据分析',
        description: '数据预处理、探索性数据分析与统计建模，支持富有洞察的数据驱动决策。',
      },
    ],
    languagesNote: '多年来，我精进了多门编程语言的技能，并熟练使用流行的机器学习框架，包括：',
    softSkillsTitle: '软技能',
    softSkills: [
      {
        title: '沟通',
        description:
          '与开发者、数据科学家和利益相关者清晰沟通，这对交付符合并超出预期的解决方案至关重要。',
      },
      {
        title: '团队合作与领导力',
        description: '富有团队精神，乐于协作，能在团队中高效工作。',
      },
      {
        title: '问题解决',
        description: '解决复杂问题，并将其转化为基于机器学习算法的创新解决方案。',
      },
      {
        title: '注重细节',
        description: '对细节和复杂性有敏锐的洞察力，使软件系统健壮、可扩展、精确且高性能。',
      },
      {
        title: '持续学习',
        description: '通过黑客松、会议、聚会和开源项目，紧跟机器学习与 AI 的最新进展。',
      },
    ],
    stackEyebrow: '工具箱',
    stackTitle: '编程语言与技术栈',
    stackIntro: '我常用的语言、框架与平台，按它们支撑的工作类型分组。',
    techGroups: [
      {
        title: '数据科学与机器学习',
        summary:
          'Python 搭配 NumPy 进行数值计算、Pandas 进行数据处理、scikit-learn 进行机器学习：从数据预处理与探索，到训练与评估预测模型的一条龙工作流。',
        itemDescriptions: ['编程语言', '数据科学框架', '数据科学框架', '机器学习框架'],
      },
      {
        title: '生成式 AI 与大语言模型',
        summary:
          '大语言模型应用：LLM API、智能体框架与本地模型，用于基于 pgvector 等向量数据库的检索增强生成（RAG）、函数调用与结构化输出。',
        itemDescriptions: [
          'LLM API',
          '智能体与 LLM 框架',
          '本地 LLM 运行时',
          'Transformers 与模型',
        ],
      },
      {
        title: '机器学习与预测',
        summary:
          '用于预测与预报的深度学习和梯度提升模型，辅以 MLOps 工具，跟踪实验并在生产环境中可靠地提供模型服务。',
        itemDescriptions: [
          '深度学习框架',
          '深度学习框架',
          '梯度提升',
          'MLOps 与实验跟踪',
          'faster-whisper · VAD · 说话人分离',
        ],
      },
      {
        title: 'API 与后端',
        summary:
          '服务间与面向用户的 API：REST 与 WebSocket/SSE 端点、高性能 Python API 和强类型 RPC，用于将分析平台与后端服务集成。',
        itemDescriptions: ['Python API 框架', 'RPC 框架', 'WebSocket 与实时通信'],
      },
      {
        title: 'Web 开发',
        summary:
          '后端使用 Django，前端使用 HTML5 与 CSS3，并辅以 Selenium 进行自动化测试与网页抓取。',
        itemDescriptions: [
          'Python Web 框架',
          '网页抓取与测试',
          '标记语言',
          '样式语言',
          '类型化 JavaScript',
          '扩展 · tabCapture · AudioWorklet',
        ],
      },
      {
        title: '面向对象与函数式编程',
        summary:
          '以 C 和 C++ 进行面向对象设计，结合函数式编程原则：底层效率与现代范式兼备，构建灵活、高性能的软件。',
        itemDescriptions: ['编程语言', '编程语言'],
      },
      {
        title: '版本控制',
        summary:
          '使用 Git 进行高效的分支与版本管理，使用 GitHub 进行协作工作流、代码审查、项目管理与 CI/CD。',
        itemDescriptions: ['版本控制', '版本控制与 CI/CD'],
      },
      {
        title: 'DevOps 与 CI/CD',
        summary:
          '用于可靠构建、测试与部署的自动化流水线和容器编排：GitHub Actions 做 CI，Kubernetes 做编排，Nginx 做反向代理与入口。',
        itemDescriptions: ['CI/CD 流水线', '容器编排', '反向代理与入口', 'Git 托管与 CI'],
      },
      {
        title: '自托管基础设施与平台',
        summary:
          '我自己运行和维护的平台：在 Proxmox VE 虚拟化平台上用 k3s 和 containerd 运行轻量级 Kubernetes，用 MetalLB 做负载均衡，CoreDNS 做服务发现，OpenVPN 提供安全远程访问，Let’s Encrypt 签发 TLS 证书，Harbor 作为私有容器镜像仓库。',
        itemDescriptions: [
          '轻量级 Kubernetes',
          '容器运行时',
          '虚拟化平台',
          '负载均衡器',
          '服务发现与 DNS',
          'VPN 与远程访问',
          'TLS 证书',
          '容器镜像仓库',
        ],
      },
      {
        title: '企业与制造业集成',
        summary:
          '将 AI 与数据系统同企业环境集成：Microsoft 365 协作套件、基于 Active Directory 的身份与访问管理，以及通过 OPC UA、ERP 与 MES 系统打通车间——直至 MPR、DXF、BHX 等生产格式。',
        itemDescriptions: [
          'SharePoint · Exchange · Teams',
          '协作与沟通',
          '身份与访问管理 (Entra)',
          '工业互操作',
          'ERP 与 MES 集成',
          'MPR / DXF / BHX 格式',
        ],
      },
      {
        title: '核心开发与工具',
        summary:
          'ML 栈之外的日常语言、环境与工具：用 Go 和 fish shell 做系统与 CLI 工作，从 VS Code Remote-SSH 到 Neovim、Emacs 的终端编辑器，以及让编码智能体在后台持续运行的 Herdr。',
        itemDescriptions: [
          '系统编程',
          'Shell 脚本',
          '编辑器 · Remote-SSH',
          '终端编辑器',
          '终端编辑器',
          '智能体运行时',
        ],
      },
      {
        title: '数据库设计与管理',
        summary:
          'PostgreSQL、MySQL 等关系型数据库：可扩展、高效的存储与检索，为数据驱动的应用提供可靠基础。',
        itemDescriptions: ['数据库管理系统', '数据库管理系统', '云数据仓库'],
      },
      {
        title: '云计算',
        summary:
          '使用 Amazon Web Services 的计算、存储、数据库、机器学习等服务，在云端构建、部署和扩展应用。',
        itemDescriptions: ['云平台'],
      },
      {
        title: '虚拟化与 Hypervisor',
        summary: 'Docker 用于轻量级容器，VirtualBox 用于桌面虚拟机，QEMU 用于灵活的全系统模拟。',
        itemDescriptions: ['容器化', '模拟器与 hypervisor', 'Hypervisor'],
      },
      {
        title: '系统管理与网络',
        summary:
          'Linux 系统，以 Debian 作为稳定的发行版，用 Bash 实现自动化，加上 CMake 与 GCC 进行构建编译，以及 SSH 远程访问。',
        itemDescriptions: [
          '操作系统',
          'Linux 发行版',
          'Shell 脚本',
          '构建系统',
          '编译器',
          '远程访问',
        ],
      },
    ],
    journeyEyebrow: '教育与经历',
    journeyTitle: '我的旅程',
    journeyIntro:
      '一段由语言与适应力铺就的道路：从保加利亚的德语学校，到全中文授课的计算机科学学位，再到机器学习系统工程。',
    journeyEducation: '教育',
    journeyExperience: '工作',
    journeyHighlights: '亮点',
    journeyPeople: '密切的合作关系',
    journeySortLabel: '排序经历',
    journeySortNewest: '最新优先',
    journeySortOldest: '最早优先',
    cvExport: '导出简历',
    journeySteps: [
      {
        label: '2010 – 2015 · 高中',
        title: '德语语言学校',
        place: '保加利亚 · 鲁塞',
        imageAlts: ['鲁塞弗里德里希·席勒德语学校校徽'],
        body: [
          '一段由语言和对学业卓越的追求所塑造的学习道路。我以全班第一名的成绩荣誉毕业。',
          '在学习之余，我获得了德语 DSD II 证书和剑桥英语证书，均为 C1 水平。',
        ],
        highlights: ['全班第一，荣誉毕业', 'DSD II · C1', '剑桥英语 · C1'],
      },
      {
        label: '2015 – 2016 · 大学',
        title: '中文语言项目',
        place: '东南大学 · 中国南京',
        imageAlts: ['东南大学校徽'],
        body: [
          '我在南京东南大学于全新的文化中继续学业。无畏语言障碍，我完成了为期一年的高强度中文语言项目，并很快达到了全中文授课学位所需的语言水平。',
        ],
        highlights: ['一年密集型项目'],
      },
      {
        label: '2019 – 2020 · 实习',
        title: 'Python 开发实习生',
        place: '东南大学 · 中国南京',
        imageAlts: ['东南大学校徽'],
        body: [
          '我的第一份行业工作：开发和测试 Python 代码、排查技术问题，并为一个新 Web 应用实现自动化测试——从模拟用户交互，到解析数据并生成详细的性能报告。',
        ],
        highlights: ['Python', '测试自动化', '数据可视化'],
      },
      {
        label: '2019 – 2020 · 实习',
        title: '软件工程师实习生',
        place: '微软 · 中国上海',
        imageAlts: ['微软标志'],
        body: [
          '我在微软的平台与服务中设计、构建并测试真实的产品功能，使用 C#、Java、Python 和 TypeScript。我与跨职能团队协作，在快节奏的全球化环境中获得了 Azure 与现代云工程的实践经验。',
        ],
        highlights: ['C# · Java · TypeScript', 'Azure'],
      },
      {
        label: '2016 – 2021 · 大学',
        title: '计算机科学与工程学士',
        place: '东南大学 · 中国南京',
        imageAlts: ['东南大学校徽'],
        body: [
          '一个完全以中文授课的四年制学位。它锤炼了我快速适应陌生环境、理解复杂概念、应对多元学术环境的能力。',
          '在学位之外，我还作为 NLP 工程师和研究员，基于从中国旅游网站提取的数据设计和训练模型——推荐引擎、情感分析与预测分析——使用 NLTK、SpaCy 和 Gensim。',
        ],
        highlights: ['全中文授课', 'NLP 研究'],
      },
      {
        label: '2020 – 2022 · 2 年',
        title: 'Python 与嵌入式系统开发者',
        place: 'ClusterDesktop · 保加利亚索非亚',
        imageAlts: ['ClusterDesktop 标志'],
        body: [
          '负责数据提取与处理的服务端自动化、Linux 上的嵌入式 C 开发，以及用于内部安防的人脸识别系统。我优化了现有服务端应用，降低了 Debian 系统上的内存与资源占用。',
        ],
        highlights: ['Python', '嵌入式 C', 'Linux'],
      },
      {
        label: '2021 – 2022 · 1 年',
        title: '.NET 与 Python 开发者 · 机器学习工程师',
        place: 'Incess · 保加利亚索非亚',
        imageAlts: ['Incess 标志'],
        body: [
          '使用 .NET 开发桌面应用，设计并集成 MySQL 数据库，编写用于网页抓取、系统管理自动化和双因素认证的 Python 模块——此外还有数据分析与图像处理工作。',
        ],
        highlights: ['.NET', 'MySQL', '自动化'],
      },
      {
        label: '2022 – 2024 · 2 年',
        title: '软件工程师 → 高级软件工程师（AI/ML）',
        place: 'B EYE · 保加利亚索非亚',
        imageAlts: ['B EYE 标志'],
        body: [
          '平台工程与 AI/ML 开发：构建暴露内部 ML 解决方案与数据分析能力的 Django 后端、用于需求时间序列预测的机器学习，以及帮助制造业供应计划员在短缺与供应链中断期间找到最优资源配置的软件。',
        ],
        highlights: ['Python', 'Django', '生产环境 ML'],
      },
      {
        label: '2024 至今',
        title: 'AI 解决方案经理 & 软件产品开发团队负责人',
        place: 'B EYE · 保加利亚索非亚',
        imageAlts: ['B EYE 标志'],
        body: [
          '我领导由 ML 工程师、开发者和 DevOps 专家组成的团队，架构从数据接入到部署的可扩展 AI 解决方案——传统 ML 与生成式 AI、LLM、向量数据库和 RAG 系统——同时管理从需求到交付的项目，并通过代码审查和工作坊指导开发者。',
        ],
        highlights: ['团队领导', '生成式 AI', 'RAG', '架构'],
      },
      {
        label: '2022 – 2023 · 咨询',
        title: 'AI 顾问 · 供应链优化',
        place: 'Edwards Lifesciences',
        imageAlts: ['Edwards Lifesciences 标志'],
        body: [
          '为制造业供应计划员设计并构建了物料短缺优化平台：一套结合机器学习库的 Python 工具，用于生产与供应链优化，并通过 gRPC 将本地 Qlik Sense 服务器与 Python 框架集成。',
          '该平台在预算、时间、距离等约束下分析物料清单（BOM）结构，并为选定的输出变量计算优化策略——例如在特定物料受限的情况下优化交付时间。供应计划员可以模拟场景、比较分配策略，并跟踪库存水平、供应商表现和交付周期等 KPI。',
        ],
        highlights: ['Python', 'gRPC', 'Qlik Sense', '优化'],
      },
      {
        label: '2022 – 2023 · 咨询',
        title: 'AI 顾问 · 医疗数据平台',
        place: 'AstraZeneca · MSD',
        imageAlts: ['AstraZeneca 标志', 'MSD 标志'],
        body: [
          '与一家保加利亚非营利组织合作，领导开发了支持乳腺癌患者的患者调查平台。按疾病阶段组织的不同焦点小组的患者填写关于其身体与心理状况的问卷；关联问题相互连接，机器学习模型为每次调查活动生成分析与报告。',
          '平台采用业界标准的加密与合规措施来保护敏感健康信息，并被设计为可与现有医疗系统和 EHR 数据库集成。',
        ],
        highlights: ['团队领导', 'ML 流水线', '医疗健康', '隐私'],
      },
      {
        label: '2024 · 咨询',
        title: 'AI 顾问 · 生产优化',
        place: 'Valmet',
        imageAlts: ['Valmet 标志'],
        body: [
          '嵌入其内部开发团队，改进其生产优化软件。该团队为生产线产品与物料的卷材构建了内部分类系统；我帮助用 Python 后端重新设计并优化了它，以整洁的面向对象抽象对生产生命周期的不同层级建模。',
        ],
        highlights: ['Python', 'OOP 设计', '生产系统'],
      },
      {
        label: '2025 – 2026 · 咨询',
        title: 'AI 顾问 · 企业级 AI',
        place: 'Merck Group',
        imageAlts: ['Merck Group 标志'],
        body: [
          '在一年内交付了两个项目。第一个是基于 Snowflake 数据仓库的内部 Text-to-SQL 解决方案：一个易用的可视化界面，业务用户可以用自然语言提问，并从实时数据中获得实时答案，多种 AI 供应商集成在统一层之后。',
          '第二个是独立开发项目：一个面向内部医药研究数据的知识捕获、整合与管理系统，为利益相关者端到端设计与实现。',
        ],
        highlights: ['Text-to-SQL', 'Snowflake', 'LLM', '知识管理'],
      },
      {
        label: '2026 · 咨询',
        title: 'AI 顾问 · 预测分析',
        place: 'Novocure',
        imageAlts: ['Novocure 标志'],
        body: [
          '领导 AI 团队开发用于处方行为的机器学习预测算法。基于可用数据源，我们训练并比较了多种模型——XGBoost、随机森林和多项式回归——以在三到六个月的预测期内预测特定医疗专业人士或机构是否会开具某种医疗产品。',
        ],
        highlights: ['XGBoost', '预测', '团队领导'],
      },
      {
        label: '2025 – 2026',
        title: '首席技术官（CTO）',
        place: 'FluxAnalytics',
        imageAlts: ['FluxAnalytics 标志'],
        body: [
          '端到端领导 Flux 的技术设计与架构——智能体编排、实时会议智能和知识层——并解决全栈中最难的工程问题。Flux 是一家致力于解决上下文债务（context debt）的早期 AI 公司。',
        ],
        highlights: ['CTO', '智能体编排', '早期阶段'],
      },
      {
        label: '2026 至今',
        title: '高级人工智能工程师',
        place: 'adesso Bulgaria',
        imageAlts: ['adesso 标志'],
        body: [
          '在 DACH 地区领先的 IT 服务提供商之一担任高级工程职位：为各行业的企业客户设计和构建生产级 AI 系统——从传统机器学习到生成式 AI 和基于大语言模型的解决方案。',
        ],
        highlights: ['生成式 AI', '企业级 AI', '解决方案架构'],
      },
    ],
    certEyebrow: '资质',
    certTitle: '证书',
    certIntro: '机器学习、云计算与语言类证书。课程证书链接至其验证页面。',
    certGroupTitles: ['机器学习与 AI', '云计算', '语言'],
    certLanguageLevels: ['C1 等级', 'C1 等级', '4 级'],
    backgroundEyebrow: '背景',
    backgroundTitle: '我解决过的问题',
    backgroundIntro: '在以往的工作中，我参与了机器学习与软件工程领域各种各样的项目。',
    domains: [
      { title: '计算机视觉', context: '自动驾驶汽车算法' },
      { title: '自然语言处理', context: '聊天机器人模型' },
      { title: '推荐系统', context: '电子商务平台' },
      { title: '欺诈检测', context: '金融机构系统' },
      { title: '情感分析', context: '社交媒体平台模型' },
    ],
    commitment:
      '作为高级 Python 开发者兼机器学习工程师，我致力于交付符合并超出客户预期的高质量解决方案。我相信成功的关键在于以下要素的结合：',
    principles: ['技术卓越', '协作', '以客户为中心'],
    nextEyebrow: '未来展望',
    nextTitle: '未来方向',
    nextP1:
      '展望未来，我致力于探索机器学习与软件工程的新领域。我渴望继续为突破创新边界、为世界带来积极改变的有影响力的项目做出贡献。',
    nextP2a:
      '欢迎通过邮件与我联系，洽谈合作、交流或任何咨询，也可以在 LinkedIn 上关注我，了解我的最新动态。您还可以在',
    nextProjectsLink: '项目',
    nextP2b: '页面浏览我的作品。',
    contactMe: '联系我',
    email: '邮件',
    opensNewTab: '（在新标签页打开）',
  },
  cv: {
    metaTitle: '简历',
    metaDescription:
      'Teo Parashkevov 的个人简历（欧式 Europass 格式）：机器学习工程师、高级 Python 开发者。',
    backToAbout: '返回关于页',
    savePdf: '保存为 PDF',
    profileTitle: '关于我',
    workTitle: '工作经历',
    educationTitle: '教育与培训',
    languagesTitle: '语言能力',
    skillsTitle: '数字技能',
    softSkillsTitle: '软技能',
    domainsTitle: '行业经验',
    certificationsTitle: '证书',
    languages: [
      { name: '保加利亚语', level: '母语' },
      { name: '英语', level: 'C1 · Cambridge CAE' },
      { name: '德语', level: 'C1 · DSD II' },
      { name: '中文', level: 'HSK 4' },
    ],
  },
  newsletter: {
    metaTitle: 'AI 简报',
    metaDescription: '每日自动生成的 AI 新闻与研究论文摘要。可通过 RSS 订阅，或在此阅读最新一期。',
    title: 'AI 与 CS 简报',
    intro:
      '每天清晨，定时运行的智能体会收集当天的重要 AI 新闻与研究论文，整理成简报。订阅 RSS feed，或在下方阅读最新一期。',
    subscribeTitle: '订阅',
    subscribeText: '将 RSS feed 添加到你的阅读器，每一期发布后即可收到。',
    feedLabel: 'RSS feed',
    latestBadge: '最新一期',
    archiveTitle: '往期内容',
    newsCount: '{count} 条新闻',
    papersCount: '{count} 篇论文',
    windowLabel: '覆盖时间窗',
    generatedLabel: '自动生成的简报',
    backToLatest: '返回最新一期',
    copyFeed: '复制链接',
    feedCopied: '已复制！',
    feedCopyFailed: '复制失败',
    feedCopyStatus: 'Feed 链接已复制到剪贴板',
    feedCopyFailedStatus: '复制失败。请手动选择 feed 链接进行复制。',
    newerEdition: '较新的一期',
    olderEdition: '较早的一期',
    editionsCount: '{count} 期',
    newsTotal: '{count} 条新闻',
    papersTotal: '{count} 篇论文',
  },
  contact: {
    metaTitle: '联系',
    metaDescription: '联系 Teo Parashkevov，洽谈工作机会、开发合作或指导学习。',
    badge: '联系',
    titleA: '让我们',
    titleAccent: '携手合作',
    subtitle:
      '无论是职位、项目还是指导学习，最好的联系方式是邮件。选择适合的主题，邮件内容会自动准备好。',
    emailBody: '你好 Teo，\r\n\r\n我联系您是因为……',
    purposes: [
      {
        title: '工作机会',
        subject: '工作机会',
        text: '如果您是对我的背景感兴趣的招聘人员或招聘经理，欢迎随时就任何工作机会与我联系。',
      },
      {
        title: '开发合作',
        subject: '开发合作',
        text: '如果您是一位充满热情的开发者，希望共同创造创新的项目，请不要犹豫，与我联系洽谈合作。',
      },
      {
        title: '教学指导',
        subject: '指导学习',
        text: '如果您希望提升编程技能，或开启软件开发之旅，欢迎联系我获取指导学习的机会。',
      },
    ],
    cardCta: '给我发邮件',
    qrHeading: '保存我的联系方式',
    qrBadge: '扫码保存',
    qrTitle: '将我添加到您的联系人',
    qrText: '用手机摄像头扫描二维码即可保存我的联系方式——无需手动输入。',
    qrDownload: '下载 vCard',
    waysAria: '与我合作的方式',
    elsewhereTitle: '在其他平台找到我',
    elsewhereSubtitle: '关注我、浏览我的代码，或订阅新文章。',
    socialDescriptions: {
      GitHub: '代码与开源工作',
      LinkedIn: '职业社交',
      YouTube: '演讲与教程',
      Email: '最直接的联系方式',
      RSS: '订阅新文章',
    },
    copy: '复制',
    copied: '已复制！',
    copyManually: '手动复制',
    copyAria: '复制邮箱地址 {email}',
    copiedAria: '已复制 {email}',
    copiedStatus: '邮箱地址已复制到剪贴板',
    copyFailedStatus: '复制失败。请选中邮箱地址手动复制。',
    opensNewTab: '（在新标签页打开）',
  },
  projects: {
    metaTitle: '项目',
    metaDescription: '浏览 Teo Parashkevov 在机器学习、优化、后端开发等领域的项目与作品。',
    badge: '精选作品',
    title: '项目',
    subtitle: '我的部分近期作品与贡献——从制造业优化、医疗数据分析，到开放学习资源与系统工具。',
    items: [
      {
        name: '制造业优化',
        description: '基于线性规划与神经网络优化的 MRP/ERP 优化软件。',
      },
      {
        name: 'Referendo',
        description: '基于 Python 的医疗健康 Web 平台，通过问卷进行数据分析。',
      },
      {
        name: 'Python 学习资料',
        description:
          '学习 Python 编程语言的各种资源，包括代码示例、练习和项目。无论您是初学者还是经验丰富的程序员，都能在这里找到有助于提升 Python 技能的有用内容。',
      },
      {
        name: 'Telegram 资源管理机器人',
        description: '用 C/C++ 编写的 Linux 资源管理机器人服务。',
      },
    ],
    tagsAria: '{name} 的技术与主题',
    moreTitle: 'GitHub 上查看更多',
    moreText: '代码、实验和开源工作都在我的 GitHub 主页上。有兴趣合作或了解更多？欢迎联系我。',
    viewGithub: '查看 GitHub 主页',
    getInTouch: '联系我',
    opensNewTab: '（在新标签页打开）',
  },
};

const de: PageStrings = {
  about: {
    metaTitle: 'Über mich',
    metaDescription:
      'Über Teo Parashkevov, Machine-Learning-Engineer und Senior Python Developer: Fähigkeiten, Tech-Stack, Ausbildung, Zertifikate und Hintergrund.',
    heroEyebrow: 'Über mich',
    heroGreeting: 'Hallo, ich bin',
    heroP1:
      'Ich bin Machine-Learning- und Software-Engineer mit einer soliden Grundlage in Theorie und Praxis des Fachs – und ich bringe diese Tiefe in jedes Projekt ein, das ich übernehme.',
    heroP2:
      'Mit einem tiefen Verständnis für Python und Machine-Learning-Algorithmen verbinde ich technische Expertise mit einem lösungsorientierten Denken und habe zahlreiche Organisationen bei der Entwicklung und Bereitstellung von Lösungen für komplexe Probleme unterstützt.',
    heroP3:
      'Neben der Technik kommuniziere ich klar, habe ein Auge fürs Detail und arbeite gern mit Entwicklern, Data Scientists und Stakeholdern zusammen, um hochwertige Arbeit zu liefern, die Erwartungen übertrifft.',
    getInTouch: 'Kontakt aufnehmen',
    viewProjects: 'Projekte ansehen',
    factFocusLabel: 'Fokus',
    factFocusValue: 'Machine Learning & skalierbare Python-Systeme',
    factEducationLabel: 'Ausbildung',
    factEducationValue: 'B.Sc. Computer Science and Engineering, Southeast University',
    factLanguagesLabel: 'Sprachen',
    factLanguagesValue: 'Englisch C1 · Deutsch C1 · Chinesisch HSK 4',
    portraitAlt: 'Porträt von {name} in dunklem Blazer mit verschränkten Armen',
    nav: {
      skills: 'Fähigkeiten',
      stack: 'Tech-Stack',
      journey: 'Werdegang',
      certifications: 'Zertifikate',
      background: 'Hintergrund',
      whatsNext: 'Was kommt',
    },
    onThisPage: 'Auf dieser Seite',
    backToTop: 'Nach oben',
    skillsEyebrow: 'Was ich mache',
    skillsTitle: 'Fähigkeiten',
    skillsIntro:
      'Ich entwickle robuste, skalierbare Softwaresysteme, die Machine-Learning-Algorithmen für außergewöhnliche Performance und Genauigkeit nutzen. Ob Datenpipelines, das Training und Evaluieren von Modellen oder das Entwerfen komplexer Algorithmen – ich stelle mich gern jeder Herausforderung.',
    hardSkillsTitle: 'Hard Skills',
    hardSkills: [
      {
        title: 'Machine Learning',
        description:
          'Entwicklung und Bereitstellung von Machine-Learning-Modellen für Natural Language Processing, Computer Vision und predictive Analytics.',
      },
      {
        title: 'Softwareentwicklung',
        description:
          'Entwurf und Umsetzung skalierbarer, robuster und effizienter Software mit Fokus auf Performance-Optimierung und wartbaren Code.',
      },
      {
        title: 'Objektorientierte Programmierung',
        description:
          'OOP nach Industriestandard: Design Patterns, Clean Code und Clean Architecture. Ich habe kleine und große Anwendungen gebaut und gepflegt.',
      },
      {
        title: 'Datenbankdesign',
        description:
          'Entwurf und Verwaltung relationaler Datenbanken wie PostgreSQL und MySQL als zuverlässiges Fundament für datengetriebene Anwendungen.',
      },
      {
        title: 'Datenanalyse',
        description:
          'Datenaufbereitung, explorative Datenanalyse und statistische Modellierung für fundierte, datenbasierte Entscheidungen.',
      },
    ],
    languagesNote:
      'Im Laufe der Jahre habe ich mir Kenntnisse in mehreren Programmiersprachen erarbeitet und beherrsche gängige Machine-Learning-Frameworks, darunter:',
    softSkillsTitle: 'Soft Skills',
    softSkills: [
      {
        title: 'Kommunikation',
        description:
          'Klare Kommunikation mit Entwicklern, Data Scientists und Stakeholdern – entscheidend für Lösungen, die Erwartungen erfüllen und übertreffen.',
      },
      {
        title: 'Teamarbeit & Führung',
        description: 'Ein Teamplayer, der gerne zusammenarbeitet und effektiv im Team arbeitet.',
      },
      {
        title: 'Problemlösung',
        description:
          'Komplexe Probleme lösen und sie in innovative Lösungen auf Basis von Machine-Learning-Algorithmen verwandeln.',
      },
      {
        title: 'Auge fürs Detail',
        description:
          'Ein geschärter Blick für die Details und Feinheiten, die Softwaresysteme robust, skalierbar, präzise und performant machen.',
      },
      {
        title: 'Lebenslanges Lernen',
        description:
          'Auf dem Laufenden bleiben bei ML und KI – durch Hackathons, Konferenzen, Meetups und Open-Source-Projekte.',
      },
    ],
    stackEyebrow: 'Werkzeugkasten',
    stackTitle: 'Programmiersprachen & Tech-Stacks',
    stackIntro:
      'Die Sprachen, Frameworks und Plattformen, auf die ich zurückgreife – gruppiert nach der Arbeit, die sie ermöglichen.',
    techGroups: [
      {
        title: 'Data Science & Machine Learning',
        summary:
          'Python mit NumPy für numerische Berechnungen, Pandas für Datenmanipulation und scikit-learn für Machine Learning: ein straffer Workflow von der Datenaufbereitung und -exploration bis zum Training und Evaluieren von Modellen.',
        itemDescriptions: [
          'Programmierung',
          'Data-Science-Framework',
          'Data-Science-Framework',
          'ML-Framework',
        ],
      },
      {
        title: 'Generative KI & LLMs',
        summary:
          'Anwendungen mit großen Sprachmodellen: LLM-APIs, Agent-Frameworks und lokale Modelle für Retrieval-Augmented Generation über Vektordatenbanken wie pgvector, Function Calling und strukturierte Ausgaben.',
        itemDescriptions: [
          'LLM-API',
          'Agent- & LLM-Framework',
          'Lokale LLM-Runtime',
          'Transformers & Modelle',
        ],
      },
      {
        title: 'Machine Learning & Forecasting',
        summary:
          'Deep-Learning- und Gradient-Boosting-Modelle für Prediction und Forecasting, plus MLOps-Tooling zum Tracken von Experimenten und zuverlässigen Bereitstellen von Modellen in Produktion.',
        itemDescriptions: [
          'Deep-Learning-Framework',
          'Deep-Learning-Framework',
          'Gradient Boosting',
          'MLOps & Experiment-Tracking',
          'faster-whisper · VAD · Diarisierung',
        ],
      },
      {
        title: 'APIs & Backend',
        summary:
          'Service-zu-Service- und nutzerorientierte APIs: REST- und WebSocket/SSE-Endpunkte, Hochleistungs-Python-APIs und stark typisiertes RPC zur Integration von Analyseplattformen mit Backend-Services.',
        itemDescriptions: ['Python-API-Framework', 'RPC-Framework', 'WebSockets & Echtzeit'],
      },
      {
        title: 'Webentwicklung',
        summary:
          'Django im Backend, HTML5 und CSS3 im Frontend, ergänzt durch Selenium für automatisierte Tests und Web-Scraping.',
        itemDescriptions: [
          'Python-Webframework',
          'Web-Scraping & Testing',
          'Auszeichnungssprache',
          'Stylesheet-Sprache',
          'Typisiertes JavaScript',
          'Erweiterungen · tabCapture · AudioWorklet',
        ],
      },
      {
        title: 'Objektorientierte & funktionale Programmierung',
        summary:
          'C und C++ für objektorientiertes Design, kombiniert mit funktionalen Programmierprinzipien: Low-Level-Effizienz mit modernen Paradigmen für flexible, performante Software.',
        itemDescriptions: ['Programmierung', 'Programmierung'],
      },
      {
        title: 'Versionskontrolle',
        summary:
          'Git für effizientes Branching und Versionsverwaltung, GitHub für kollaborative Workflows, Code Reviews, Projektmanagement und CI/CD.',
        itemDescriptions: ['Versionskontrolle', 'Versionskontrolle & CI/CD'],
      },
      {
        title: 'DevOps & CI/CD',
        summary:
          'Automatisierte Pipelines und Container-Orchestrierung für zuverlässiges Bauen, Testen und Deployen: CI mit GitHub Actions, Kubernetes zur Orchestrierung und Nginx als Reverse Proxy und Ingress.',
        itemDescriptions: [
          'CI/CD-Pipelines',
          'Container-Orchestrierung',
          'Reverse Proxy & Ingress',
          'Git-Hosting & CI',
        ],
      },
      {
        title: 'Self-hosted Infrastruktur & Plattformen',
        summary:
          'Die Plattformen, die ich selbst betreibe und pflege: leichtgewichtiges Kubernetes mit k3s und containerd auf Proxmox-VE-Hypervisoren, Loadbalancing mit MetalLB, Service Discovery mit CoreDNS, sicherer Remote-Zugriff über OpenVPN, TLS via Let’s Encrypt und eine private Container-Registry mit Harbor.',
        itemDescriptions: [
          'Leichtgewichtiges Kubernetes',
          'Container-Runtime',
          'Virtualisierungsplattform',
          'Load Balancer',
          'Service Discovery & DNS',
          'VPN & Remote-Zugriff',
          'TLS-Zertifikate',
          'Container-Registry',
        ],
      },
      {
        title: 'Enterprise- & Fertigungsintegrationen',
        summary:
          'Integration von KI- und Datensystemen in Unternehmensumgebungen: Microsoft-365-Kollaborationssuites, Identity- und Access-Management mit Active Directory und Shopfloor-Anbindung über OPC UA, ERP- und MES-Systeme — bis hin zu Produktionsformaten wie MPR, DXF und BHX.',
        itemDescriptions: [
          'SharePoint · Exchange · Teams',
          'Kollaboration & Kommunikation',
          'Identity & Access (Entra)',
          'Industrielle Interoperabilität',
          'ERP- & MES-Integration',
          'MPR- / DXF- / BHX-Formate',
        ],
      },
      {
        title: 'Kernentwicklung & Tooling',
        summary:
          'Alltägliche Sprachen, Umgebungen und Werkzeuge jenseits des ML-Stacks: System- und CLI-Arbeit in Go und der fish-Shell, Terminal-Editoren von VS Code über Remote-SSH bis Neovim und Emacs, und Herdr zum Ausführen von Coding-Agenten, die im Hintergrund weiterarbeiten.',
        itemDescriptions: [
          'Systemprogrammierung',
          'Shell-Skripting',
          'Editor · Remote-SSH',
          'Terminal-Editor',
          'Terminal-Editor',
          'Agent-Runtime',
        ],
      },
      {
        title: 'Datenbankdesign & -verwaltung',
        summary:
          'Relationale Datenbanken wie PostgreSQL und MySQL: skalierbare, effiziente Speicherung und Abfrage als zuverlässiges Fundament für datengetriebene Anwendungen.',
        itemDescriptions: [
          'Datenbankmanagementsystem',
          'Datenbankmanagementsystem',
          'Cloud Data Warehouse',
        ],
      },
      {
        title: 'Cloud',
        summary:
          'Amazon Web Services für Compute, Storage, Datenbanken, Machine Learning und mehr – zum Bauen, Bereitstellen und Skalieren von Anwendungen in der Cloud.',
        itemDescriptions: ['Cloud-Plattform'],
      },
      {
        title: 'Virtualisierung & Hypervisor',
        summary:
          'Docker für leichtgewichtige Container, VirtualBox für Desktop-VMs und QEMU für flexible Full-System-Emulation.',
        itemDescriptions: ['Containerisierung', 'Emulator & Hypervisor', 'Hypervisor'],
      },
      {
        title: 'Systemadministration & Netzwerke',
        summary:
          'Linux mit Debian als stabiler Distribution und Bash für Automatisierung, dazu CMake und GCC zum Bauen und Kompilieren sowie SSH für Remote-Zugriff.',
        itemDescriptions: [
          'Betriebssystem',
          'Linux-Distribution',
          'Shell-Skripting',
          'Build-System',
          'Compiler',
          'Remote-Zugriff',
        ],
      },
    ],
    journeyEyebrow: 'Ausbildung & Erfahrung',
    journeyTitle: 'Mein Werdegang',
    journeyIntro:
      'Ein Weg geprägt von Sprachen und Anpassungsfähigkeit: von einer deutschen Sprachschule in Bulgarien über ein vollständig auf Chinesisch unterrichtetes Informatikstudium bis zur Entwicklung von Machine-Learning-Systemen.',
    journeyEducation: 'Ausbildung',
    journeyExperience: 'Berufserfahrung',
    journeyHighlights: 'Highlights',
    journeyPeople: 'Enge berufliche Beziehungen',
    journeySortLabel: 'Werdegang sortieren',
    journeySortNewest: 'Neueste zuerst',
    journeySortOldest: 'Älteste zuerst',
    cvExport: 'Als Lebenslauf exportieren',
    journeySteps: [
      {
        label: '2010 – 2015 · Gymnasium',
        title: 'Deutsche Sprachschule',
        place: 'Ruse, Bulgarien',
        imageAlts: ['Emblem der Friedrich-Schiller-Deutschen-Sprachschule in Ruse'],
        body: [
          'Ein Bildungsweg, geprägt von Sprachen und dem Anspruch akademischer Exzellenz. Ich habe als Klassenbester mit Auszeichnung abgeschlossen.',
          'Neben dem Unterricht habe ich das Deutsche Sprachdiplom II und ein Cambridge-Englisch-Zertifikat erworben, beide auf C1-Niveau.',
        ],
        highlights: ['Klassenbester mit Auszeichnung', 'DSD II · C1', 'Cambridge · C1'],
      },
      {
        label: '2015 – 2016 · Universität',
        title: 'Chinesisch-Sprachprogramm',
        place: 'Southeast University · Nanjing, China',
        imageAlts: ['Emblem der Southeast University'],
        body: [
          'Ich setzte mein Studium in einer neuen Kultur an der Southeast University in Nanjing fort. Unbeeindruckt von der Sprachbarriere absolvierte ich ein anspruchsvolles einjähriges Chinesisch-Programm und erreichte schnell das Niveau, das für ein auf Chinesisch unterrichtetes Studium nötig ist.',
        ],
        highlights: ['Intensives einjähriges Programm'],
      },
      {
        label: '2019 – 2020 · Praktikum',
        title: 'Python-Entwickler (Praktikum)',
        place: 'Southeast University · Nanjing, China',
        imageAlts: ['Emblem der Southeast University'],
        body: [
          'Meine erste Industrierolle: Entwicklung und Testing von Python-Code, Fehlersuche und die Automatisierung des Testens einer neuen Webanwendung — von der Simulation von Nutzerinteraktionen über das Parsen von Daten bis zur Erstellung detaillierter Performance-Berichte.',
        ],
        highlights: ['Python', 'Testautomatisierung', 'Datenvisualisierung'],
      },
      {
        label: '2019 – 2020 · Praktikum',
        title: 'Software Engineer (Praktikum)',
        place: 'Microsoft · Shanghai, China',
        imageAlts: ['Microsoft-Logo'],
        body: [
          'Ich habe echte Produktfeatures für Microsoft-Plattformen und -Dienste entworfen, gebaut und getestet — in C#, Java, Python und TypeScript. Ich habe mit funktionsübergreifenden Teams zusammengearbeitet und in einem schnelllebigen, globalen Umfeld praktische Erfahrung mit Azure und modernem Cloud-Engineering gesammelt.',
        ],
        highlights: ['C# · Java · TypeScript', 'Azure'],
      },
      {
        label: '2016 – 2021 · Universität',
        title: 'B.Sc. Computer Science and Engineering',
        place: 'Southeast University · Nanjing, China',
        imageAlts: ['Emblem der Southeast University'],
        body: [
          'Ein vierjähriges Studium, vollständig auf Chinesisch. Es schärfte meine Fähigkeit, mich schnell an unbekannte Umgebungen anzupassen, komplexe Konzepte zu erfassen und mich in unterschiedlichen akademischen Kontexten zurechtzufinden.',
          'Neben dem Studium arbeitete ich als NLP-Engineer und -Forscher und trainierte Modelle auf Daten aus chinesischen Reiseportalen — Empfehlungssysteme, Sentiment-Analyse und Predictive Analytics — mit NLTK, SpaCy und Gensim.',
        ],
        highlights: ['Vollständig auf Chinesisch unterrichtet', 'NLP-Forschung'],
      },
      {
        label: '2020 – 2022 · 2 Jahre',
        title: 'Python- & Embedded-Systems-Entwickler',
        place: 'ClusterDesktop · Sofia, Bulgarien',
        imageAlts: ['ClusterDesktop-Logo'],
        body: [
          'Serverseitige Automatisierung für Datenextraktion und -verarbeitung, Embedded-C-Entwicklung unter Linux und ein Gesichtserkennungssystem für interne Sicherheitsanwendungen. Ich habe bestehende Serveranwendungen optimiert, um Speicher- und Ressourcenverbrauch auf Debian-Systemen zu senken.',
        ],
        highlights: ['Python', 'Embedded C', 'Linux'],
      },
      {
        label: '2021 – 2022 · 1 Jahr',
        title: '.NET- & Python-Entwickler · ML-Engineer',
        place: 'Incess · Sofia, Bulgarien',
        imageAlts: ['Incess-Logo'],
        body: [
          'Desktop-Anwendungsentwicklung in .NET mit MySQL-Datenbankdesign und -integration, Python-Module für Web-Scraping, Systemadministrations-Automatisierung und Zwei-Faktor-Authentifizierung — dazu Datenanalyse und Bildverarbeitung.',
        ],
        highlights: ['.NET', 'MySQL', 'Automatisierung'],
      },
      {
        label: '2022 – 2024 · 2 Jahre',
        title: 'Software Engineer → Senior Software Engineer (AI/ML)',
        place: 'B EYE · Sofia, Bulgarien',
        imageAlts: ['B-EYE-Logo'],
        body: [
          'Plattform-Engineering und AI/ML-Entwicklung: Django-Backends, die interne ML-Lösungen und Datenanalysen bereitstellen, Machine Learning für die Prognose von Nachfrage-Zeitreihen und Software, die Supply Planern in der Fertigung hilft, bei Engpässen und Lieferkettenstörungen die optimale Ressourcenallokation zu finden.',
        ],
        highlights: ['Python', 'Django', 'ML in Produktion'],
      },
      {
        label: '2024 – heute',
        title: 'AI Solutions Manager & Team Lead Software Product Development',
        place: 'B EYE · Sofia, Bulgarien',
        imageAlts: ['B-EYE-Logo'],
        body: [
          'Ich leite Teams aus ML-Engineers, Entwicklern und DevOps-Spezialisten und entwerfe skalierbare KI-Lösungen von der Dateningestion bis zum Deployment — klassisches ML und Generative AI, LLMs, Vektordatenbanken und RAG-Systeme —, manage Projekte von den Anforderungen bis zur Auslieferung und mentoriere Entwickler durch Code Reviews und Workshops.',
        ],
        highlights: ['Teamführung', 'Generative AI', 'RAG', 'Architektur'],
      },
      {
        label: '2022 – 2023 · Beratung',
        title: 'AI Consultant · Supply-Chain-Optimierung',
        place: 'Edwards Lifesciences',
        imageAlts: ['Edwards-Lifesciences-Logo'],
        body: [
          'Konzeption und Aufbau einer Optimierungsplattform für Materialengpässe für Supply Planer in der Fertigung: eine Reihe von Python-Tools mit Machine-Learning-Bibliotheken für Produktions- und Lieferkettenoptimierung, die einen lokalen Qlik-Sense-Server über gRPC mit einem Python-Framework integrieren.',
          'Die Plattform analysiert Stücklistenstrukturen unter Nebenbedingungen wie Budget, Zeit und Distanz und berechnet Optimierungsstrategien für gewählte Zielgrößen — etwa die Optimierung der Lieferzeit bei Beschränkungen für ein bestimmtes Material. Supply Planer können Szenarien simulieren, Allokationsstrategien vergleichen und KPIs wie Lagerbestände, Lieferantenperformance und Lieferzeiten verfolgen.',
        ],
        highlights: ['Python', 'gRPC', 'Qlik Sense', 'Optimierung'],
      },
      {
        label: '2022 – 2023 · Beratung',
        title: 'AI Consultant · Healthcare-Datenplattform',
        place: 'AstraZeneca · MSD',
        imageAlts: ['AstraZeneca-Logo', 'MSD-Logo'],
        body: [
          'Leitung der Entwicklung einer Patientenbefragungs-Plattform zur Unterstützung von Brustkrebspatientinnen, in Partnerschaft mit einer bulgarischen Non-Profit-Organisation. Patientinnen in verschiedenen, nach Krankheitsstadium organisierten Fokusgruppen beantworten Umfragen zu ihrem körperlichen und mentalen Zustand; abhängige Fragen sind verknüpft, und Machine-Learning-Modelle erzeugen Analysen und Berichte für jede Umfragekampagne.',
          'Die Plattform wurde mit branchenüblicher Verschlüsselung und Compliance-Maßnahmen zum Schutz sensibler Gesundheitsdaten gebaut und so designed, dass sie sich in bestehende Gesundheitssysteme und EHR-Datenbanken integrieren lässt.',
        ],
        highlights: ['Teamführung', 'ML-Pipelines', 'Healthcare', 'Datenschutz'],
      },
      {
        label: '2024 · Beratung',
        title: 'AI Consultant · Produktionsoptimierung',
        place: 'Valmet',
        imageAlts: ['Valmet-Logo'],
        body: [
          'Eingebettet in ein internes Entwicklungsteam habe ich deren Software zur Produktionsoptimierung verbessert. Das Team hatte ein internes Klassifikationssystem für Rollen von Produktionslinien-Produkten und -Materialien gebaut; ich habe es mit einem Python-Backend neu gestaltet und optimiert und die verschiedenen Ebenen des Produktionslebenszyklus mit sauberen objektorientierten Abstraktionen modelliert.',
        ],
        highlights: ['Python', 'OOP-Design', 'Produktionssysteme'],
      },
      {
        label: '2025 – 2026 · Beratung',
        title: 'AI Consultant · Enterprise AI',
        place: 'Merck Group',
        imageAlts: ['Merck-Group-Logo'],
        body: [
          'Zwei Projekte im Laufe eines Jahres geliefert. Das erste war eine interne Text-to-SQL-Lösung auf Basis eines Snowflake Data Warehouse: eine leicht zu bedienende visuelle Oberfläche, in der Business-Nutzer Fragen in natürlicher Sprache stellen und Echtzeit-Antworten aus Live-Daten erhalten — mit einer Vielzahl von KI-Anbietern hinter einer gemeinsamen Schicht.',
          'Das zweite war ein eigenständiges Entwicklungsprojekt: ein System zur Erfassung, Konsolidierung und Verwaltung interner pharmazeutischer Forschungsdaten, von mir für den Stakeholder Ende zu Ende konzipiert und umgesetzt.',
        ],
        highlights: ['Text-to-SQL', 'Snowflake', 'LLMs', 'Wissensmanagement'],
      },
      {
        label: '2026 · Beratung',
        title: 'AI Consultant · Predictive Analytics',
        place: 'Novocure',
        imageAlts: ['Novocure-Logo'],
        body: [
          'Leitung des KI-Teams bei der Entwicklung eines Machine-Learning-Prognosealgorithmus für Verschreibungsverhalten. Auf Basis der verfügbaren Datenquellen haben wir Modelle — XGBoost, Random Forest und polynomiale Regression — trainiert und verglichen, um innerhalb eines Drei- bis Sechs-Monats-Horizonts vorherzusagen, ob ein bestimmter medizinischer Fachkraft oder Organisation ein bestimmtes Medizinprodukt verschreiben wird.',
        ],
        highlights: ['XGBoost', 'Forecasting', 'Teamführung'],
      },
      {
        label: '2025 – 2026 · 1 Jahr',
        title: 'Chief Technology Officer',
        place: 'FluxAnalytics',
        imageAlts: ['FluxAnalytics-Logo'],
        body: [
          'Ich habe das technische Design und die Architektur von Flux Ende zu Ende geleitet — Agent-Orchestrierung, Echtzeit-Meeting-Intelligence und die Wissensschicht — und die härtesten Engineering-Probleme im gesamten Stack gelöst. Flux ist ein Early-Stage-KI-Unternehmen, das an „Context Debt" arbeitet.',
        ],
        highlights: ['CTO', 'Agent-Orchestrierung', 'Early Stage'],
      },
      {
        label: '2026 – heute',
        title: 'Senior Artificial Intelligence Engineer',
        place: 'adesso Bulgaria',
        imageAlts: ['adesso-Logo'],
        body: [
          'Senior-Engineering-Rolle bei einem der führenden IT-Dienstleister der DACH-Region: Entwurf und Bau produktiver KI-Systeme — von klassischem Machine Learning bis zu Generative AI und LLM-basierten Lösungen — für Enterprise-Kunden aus verschiedenen Branchen.',
        ],
        highlights: ['Generative AI', 'Enterprise-KI', 'Solution-Architektur'],
      },
    ],
    certEyebrow: 'Nachweise',
    certTitle: 'Zertifikate',
    certIntro:
      'Zertifikate für Machine Learning, Cloud und Sprachen. Kurszertifikate verlinken auf ihre Verifizierungsseiten.',
    certGroupTitles: ['Machine Learning & KI', 'Cloud', 'Sprachen'],
    certLanguageLevels: ['Niveau C1', 'Niveau C1', 'Stufe 4'],
    backgroundEyebrow: 'Hintergrund',
    backgroundTitle: 'Probleme, an denen ich gearbeitet habe',
    backgroundIntro:
      'In meinen bisherigen Positionen habe ich an einer Vielzahl von Projekten in Machine Learning und Softwareentwicklung gearbeitet.',
    domains: [
      { title: 'Computer Vision', context: 'Algorithmen für autonome Fahrzeuge' },
      { title: 'Natural Language Processing', context: 'Modelle für Chatbots' },
      { title: 'Empfehlungssysteme', context: 'Für E-Commerce-Plattformen' },
      { title: 'Betrugserkennung', context: 'Systeme für Finanzinstitute' },
      { title: 'Sentiment-Analyse', context: 'Modelle für Social-Media-Plattformen' },
    ],
    commitment:
      'Als Senior Python Developer und Machine-Learning-Engineer bin ich bestrebt, hochwertige Lösungen zu liefern, die die Erwartungen meiner Kunden erfüllen und übertreffen. Ich glaube, der Schlüssel zum Erfolg ist eine Kombination aus:',
    principles: ['Technische Exzellenz', 'Zusammenarbeit', 'Kundenorientierung'],
    nextEyebrow: 'Zukunft',
    nextTitle: 'Was kommt als Nächstes',
    nextP1:
      'Mit Blick nach vorn will ich neue Horizonte im Machine Learning und in der Softwareentwicklung erkunden. Ich freue mich darauf, weiterhin zu wirkungsvollen Projekten beizutragen, die die Grenzen der Innovation verschieben und einen positiven Unterschied in der Welt machen.',
    nextP2a:
      'Schreib mir gern eine E-Mail für Zusammenarbeit, Austausch oder Anfragen – und vernetze dich mit mir auf LinkedIn, um über meine neuesten Vorhaben auf dem Laufenden zu bleiben. Meine Arbeit kannst du auch auf der',
    nextProjectsLink: 'Projektseite',
    nextP2b: 'ansehen.',
    contactMe: 'Kontakt',
    email: 'E-Mail',
    opensNewTab: '(öffnet in neuem Tab)',
  },
  cv: {
    metaTitle: 'Lebenslauf',
    metaDescription:
      'Lebenslauf von Teo Parashkevov, Machine-Learning-Engineer und Senior Python Developer, im europäischen (Europass-)Format.',
    backToAbout: 'Zurück zu Über mich',
    savePdf: 'Als PDF speichern',
    profileTitle: 'Über mich',
    workTitle: 'Berufserfahrung',
    educationTitle: 'Ausbildung',
    languagesTitle: 'Sprachkenntnisse',
    skillsTitle: 'Digitale Kompetenzen',
    softSkillsTitle: 'Soft Skills',
    domainsTitle: 'Branchenerfahrung',
    certificationsTitle: 'Zertifikate',
    languages: [
      { name: 'Bulgarisch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'C1 · Cambridge CAE' },
      { name: 'Deutsch', level: 'C1 · DSD II' },
      { name: 'Chinesisch', level: 'HSK 4' },
    ],
  },
  newsletter: {
    metaTitle: 'AI-Newsletter',
    metaDescription:
      'Ein täglich automatisch erstellter Überblick über AI-Nachrichten und Forschungspapiere. Abonniere den RSS-Feed oder lies die neueste Ausgabe hier.',
    title: 'AI- & CS-Digest',
    intro:
      'Jeden Morgen sammelt ein geplanter Agent die wichtigsten AI-Nachrichten und Forschungspapiere des Tages in einem Digest. Abonniere den Feed oder lies die neueste Ausgabe unten.',
    subscribeTitle: 'Abonnieren',
    subscribeText: 'Füge den RSS-Feed in deinen Reader ein, um jede Ausgabe zu erhalten.',
    feedLabel: 'RSS-Feed',
    latestBadge: 'Neueste Ausgabe',
    archiveTitle: 'Frühere Ausgaben',
    newsCount: '{count} Nachrichten',
    papersCount: '{count} Papiere',
    windowLabel: 'Abgedeckter Zeitraum',
    generatedLabel: 'Automatisch erstellter Digest',
    backToLatest: 'Zur neuesten Ausgabe',
    copyFeed: 'URL kopieren',
    feedCopied: 'Kopiert!',
    feedCopyFailed: 'Kopieren fehlgeschlagen',
    feedCopyStatus: 'Feed-URL in die Zwischenablage kopiert',
    feedCopyFailedStatus:
      'Kopieren fehlgeschlagen. Wähle die Feed-URL manuell aus, um sie zu kopieren.',
    newerEdition: 'Neuere Ausgabe',
    olderEdition: 'Ältere Ausgabe',
    editionsCount: '{count} Ausgaben',
    newsTotal: '{count} Nachrichten',
    papersTotal: '{count} Papiere',
  },
  contact: {
    metaTitle: 'Kontakt',
    metaDescription:
      'Kontaktiere Teo Parashkevov – für Jobangebote, Entwicklungszusammenarbeit oder Mentoring.',
    badge: 'Kontakt',
    titleA: 'Lass uns',
    titleAccent: 'zusammenarbeiten',
    subtitle:
      'Ob Stelle, Projekt oder Mentoring – am besten erreichst du mich per E-Mail. Wähl das passende Thema, und eine Nachricht ist vorbereitet.',
    emailBody: 'Hallo Teo,\r\n\r\nich melde mich bei dir, weil ...',
    purposes: [
      {
        title: 'Jobangebote',
        subject: 'Jobangebot',
        text: 'Wenn du Recruiter oder Hiring Manager bist und Interesse an meinem Profil hast, freue ich mich über eine Nachricht zu Jobangeboten.',
      },
      {
        title: 'Entwicklungszusammenarbeit',
        subject: 'Entwicklungszusammenarbeit',
        text: 'Wenn du ein leidenschaftlicher Entwickler bist und gemeinsam innovative Projekte umsetzen möchtest, melde dich gern für eine mögliche Zusammenarbeit.',
      },
      {
        title: 'Mentoring',
        subject: 'Mentoring',
        text: 'Wenn du deine Programmierkenntnisse verbessern oder in die Softwareentwicklung starten möchtest, kontaktiere mich gern für Mentoring.',
      },
    ],
    cardCta: 'E-Mail schreiben',
    qrHeading: 'Meine Kontaktdaten speichern',
    qrBadge: 'Scannen & speichern',
    qrTitle: 'Füg mich zu deinen Kontakten hinzu',
    qrText:
      'Halte deine Handykamera auf den Code, um meine Kontaktdaten zu speichern – ganz ohne Tippen.',
    qrDownload: 'vCard herunterladen',
    waysAria: 'Möglichkeiten der Zusammenarbeit',
    elsewhereTitle: 'Anderswo finden',
    elsewhereSubtitle: 'Folge mir, stöbere in meinem Code oder abonniere neue Beiträge.',
    socialDescriptions: {
      GitHub: 'Code und Open-Source-Arbeit',
      LinkedIn: 'Professionell vernetzen',
      YouTube: 'Vorträge und Tutorials',
      Email: 'Der direkte Draht',
      RSS: 'Neue Beiträge folgen',
    },
    copy: 'Kopieren',
    copied: 'Kopiert!',
    copyManually: 'Manuell kopieren',
    copyAria: 'E-Mail-Adresse {email} kopieren',
    copiedAria: '{email} kopiert',
    copiedStatus: 'E-Mail-Adresse in die Zwischenablage kopiert',
    copyFailedStatus:
      'Kopieren fehlgeschlagen. Markiere die E-Mail-Adresse, um sie manuell zu kopieren.',
    opensNewTab: '(öffnet in neuem Tab)',
  },
  projects: {
    metaTitle: 'Projekte',
    metaDescription:
      'Projekte und Arbeiten von Teo Parashkevov in Machine Learning, Optimierung, Backend-Entwicklung und mehr.',
    badge: 'Ausgewählte Arbeiten',
    title: 'Projekte',
    subtitle:
      'Eine Auswahl meiner jüngsten Arbeiten und Beiträge – von Fertigungsoptimierung und Healthcare-Analytics bis zu offenen Lernressourcen und System-Tools.',
    items: [
      {
        name: 'Fertigungsoptimierung',
        description:
          'MRP/ERP-Optimierungssoftware auf Basis von linearer Programmierung und neuronaler Netze.',
      },
      {
        name: 'Referendo',
        description:
          'Python-basierte Webplattform für den medizinischen Bereich zur Datenanalyse mit Umfragen.',
      },
      {
        name: 'Python-Lernmaterialien',
        description:
          'Verschiedene Ressourcen zum Lernen der Programmiersprache Python, inklusive Codebeispielen, Übungen und Projekten. Ob Anfänger oder erfahrener Programmierer – hier findest du Nützliches, um deine Python-Kenntnisse zu verbessern.',
      },
      {
        name: 'Telegram-Ressourcenmanagement-Bot',
        description: 'Ein Ressourcenmanagement-Bot-Dienst für Linux, geschrieben in C/C++.',
      },
    ],
    tagsAria: 'Technologien und Themen für {name}',
    moreTitle: 'Mehr auf GitHub',
    moreText:
      'Code, Experimente und Open-Source-Arbeit findest du auf meinem GitHub-Profil. Interesse an einer Zusammenarbeit oder mehr über meine Arbeit erfahren? Melde dich.',
    viewGithub: 'GitHub-Profil ansehen',
    getInTouch: 'Kontakt aufnehmen',
    opensNewTab: '(öffnet in neuem Tab)',
  },
};

export const pageUi: Record<string, PageStrings> = { en, zh, de };

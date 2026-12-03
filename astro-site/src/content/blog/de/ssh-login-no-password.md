---
title: SSH-Login ohne Passwort
description: Eine Schritt-für-Schritt-Anleitung, um den Login auf einem Remote-Rechner mit SSH-Schlüsseln statt Passwort zu automatisieren.
pubDate: 2017-03-10
updatedDate: 2017-03-10
categories:
  - linux
tags:
  - linux
  - system administration
author: Teo Parashkevov
heroImage: /assets/img/posts/ssh-login-no-password/thumbnail.png
heroAlt: 'Titelkarte mit der Aufschrift „SSH unter Linux: Verbindung ohne Passwort" vor dunkellila Hintergrund mit einem Netzwerk verbundener blauer Linien und Knoten'
math: false
---

## Einleitung

Beim Login auf einem Remote-Server über SSH müssen sich Administratoren standardmäßig mit dem Passwort eines Benutzers des Zielsystems authentifizieren. Das ist lästig, denn es kann nicht nur das Zielsystem Sicherheitsrisiken aussetzen, sondern kostet auch immer wieder Zeit.

## Das Problem

Einige der häufigsten Probleme beim SSH-Login auf einen bestimmten Remote-Rechner sind:

- Das Passwort des jeweiligen Benutzers wird vergessen
- Das Passwort ist zu lang und führt beim Eintippen zu Fehlern
- Es besteht das Sicherheitsrisiko eines Keyloggers auf dem Client-Rechner, der sich mit dem Server verbindet
- Das Eintippen des Passworts kostet Zeit. Als Systemadministrator, der sich bei jeder Anmeldung an einem Rechner ein ~16-stelliges Passwort eintippen muss, wird das sehr schnell ermüdend.

## Die Lösung

Aufgrund der Natur der SSH-Technologie, insbesondere unter GNU/Linux-Systemen, ist die Einrichtung eines passwortlosen Logins recht einfach. Ziel ist, dass der Remote-Rechner den Schlüssel des Clients lokal für die Authentifizierung hinterlegt hat und dem Rechner mit diesem Schlüssel den Zugriff ohne Passworteingabe erlaubt.

Dafür brauchst du 2 Programme: `ssh-keygen` und `ssh-copy-id`.

- Generiere den Schlüssel deines lokalen Rechners, indem du `ssh-keygen` im Terminal ausführst. Das Programm fragt nach einem Speicherort (Standard: `/home/current_user/.ssh`). Anschließend wirst du nach einer Passphrase gefragt — lass sie leer! Die Ausgabe sollte so aussehen.

<img src="/assets/img/posts/ssh-login-no-password/1.png" alt="Terminalausgabe von ssh-keygen: Generieren eines öffentlichen/privaten RSA-Schlüsselpaars, Abfrage des Dateipfads und einer leeren Passphrase, dann Speichern von id_rsa und id_rsa.pub in /home/current_user/.ssh" width="567" height="118" loading="lazy" style="margin-inline: auto;" />

```bash
[ user@hostname ]$ ssh-keygen # generate key and store locally
```

- Kopiere das generierte `id_rsa` mit `ssh-copy-id` auf den Remote-Rechner. Verwende die Option `-i`, um den `id_rsa`-Schlüssel anzugeben, und die Option `-p`, um den Port deines Remote-Rechners anzugeben.

<img src="/assets/img/posts/ssh-login-no-password/2.jpg" alt="Terminalausgabe von ssh-copy-id -i id_rsa -p mit geschwärztem Port und Benutzer: id_rsa.pub wird installiert, das Serverpasswort wird einmal abgefragt und 1 Schlüssel wurde hinzugefügt" width="720" height="138" loading="lazy" style="margin-inline: auto;" />

```bash
[ user@hostname ]$ ssh-copy-id -i id_rsa -p <port> <user>@<ssh_server>
```

- Verbinden

<img src="/assets/img/posts/ssh-login-no-password/3.jpg" alt="Terminal mit einem benutzerdefinierten Alias für den ssh-Befehl, der sich ohne Passwortabfrage direkt auf einem Debian-Server anmeldet und den Login-Banner anzeigt" width="720" height="178" loading="lazy" style="margin-inline: auto;" />

## Manuelle Konfiguration

Wenn du das Programm `ssh-copy-id` nicht hast oder Bedenken bezüglich der Sicherheit der Dateiübertragung bei seiner Ausführung hast, kannst du den generierten Schlüssel auch manuell auf dem Server hinterlegen. Das Ziel ist `/home/remote_user/.ssh/authorized_keys`. Achte darauf, dass du deinen öffentlichen Schlüssel (`id_rsa.pub`) kopierst. Hänge den Inhalt von `id_rsa.pub` an die Datei `authorized_keys` an.

---
title: Ressourcenmanagementsystem in C/C++
description: Eine Anleitung zum Bau eines Messaging-Systems für Systemressourcen mit der Telegram Bot API in C/C++ – mit Kindprozessen, die Ressourcendateien überwachen, und einem systemd-Service, der den Bot verwaltet.
pubDate: 2017-09-09
updatedDate: 2018-05-16
categories:
  - C/C++
tags:
  - resource
  - management
  - c
  - c++
heroImage: /assets/img/posts/resource-management-system-in-c/thumbnail.png
heroAlt: "Das Telegram-Logo und ein blaues Roboter-in-Zahnrad-Bot-Icon, verbunden durch eine Linie, darüber die Worte Telegram Bot"
math: false
---

## Einleitung

Die wachsende Beliebtheit alternativer Messaging-Apps wie Telegram, Signal, Tox und vieler anderer hat eine rasante Entwicklung in verschiedensten Aspekten dieser sozialen Plattformen ausgelöst. Um wettbewerbsfähig zu bleiben, wurden immer mehr Fähigkeiten hinzugefügt; die APIs haben ihre Features kontinuierlich erweitert.

Diese Entwicklung gibt Nutzern und Entwicklern eine Vielzahl von Möglichkeiten, eigene Systeme auf Basis dieser APIs zu implementieren.

In diesem Artikel beschreibe ich den Prozess, mit einer spezialisierten C/C++-Bibliothek und systemd-Services unter Linux einen einfachen Telegram-Bot-Dienst zu erstellen.

## Die TgBot-cpp-Bibliothek

Diese Bibliothek bietet Programmierern eine große Auswahl an Klassen und Funktionen, die mit der Telegram API kommunizieren. Die Bibliothek ist auf GitHub zu finden, ebenso wie die Dokumentation.

Die Bibliothek besteht aus 3 Modulen:

- General — die Klassen API und Bot, die EventBroadcaster-Klasse [hier passiert das Event-Management] und die TelegramBotException-Klasse
- Types — Basistypen wie TextMessage, AudioMessage, FileMessage, Chat, …
- Net — kümmert sich um die HTTP-Kommunikation sowie die SSL-Verschlüsselung

Diese 3 Module bilden das Fundament aller Telegram-Bots, die diese Bibliothek nutzen. Der übliche Prozess, ein Bot-Objekt zu erstellen und an einen echten Telegram-Bot zu binden, ist einfach:

- Ein Telegram-Bot-Objekt wird mit einem Token-Parameter instanziiert
- Je nach Situation und Event-Typ werden verschiedene Event-Handler an das Bot-Objekt gebunden
- Das Bot-Objekt tritt in die Hauptschleife ein, wartet auf Events und führt entsprechende Callbacks aus.

## Einen Telegram-Bot erstellen

Wie auf der offiziellen Website gezeigt, erfordert das Erstellen eines Telegram-Bots keine besonderen Programmierkenntnisse. Der Prozess ist recht einfach, und jeder mit einem aktiven Telegram-Account kann eine Reihe von Bots erstellen.

![Das BotFather-Maskottchen: ein Robotergottvater im Smoking mit Smartphone, darunter die Worte The Botfather](/assets/img/posts/resource-management-system-in-c/3.png)

Wie im Abschnitt zu BotFather beschrieben, ist der erste Schritt beim Erstellen eines Bots, einen Chat mit BotFather zu öffnen – Telegrams spezialisiertem Frontend zum Erstellen weiterer Bots. Dann sendet man den Befehl `/newbot` (Strings, die mit „/“ beginnen, sind Befehle, die von Bots ausgeführt werden) an den Chat mit BotFather. Der dritte Schritt ist, dem neu erstellten Bot einen Anzeigenamen und einen Benutzernamen zu geben. Sind alle Schritte erfolgreich abgeschlossen, zeigt BotFather allgemeine Informationen über den neuen Bot an.

Die wichtigste Information über deinen Bot ist das TOKEN. Nur über das Token kann man auf die Fähigkeiten des Bots zugreifen und spezialisierte Software für das Bot-Management programmieren. Das Token ist üblicherweise ein String in diesem Format:

```text
<bot_id>:<bot_access_key>
```

Die wichtigen Parameter (wie in der Originaldokumentation aufgelistet) für jeden Telegram-Bot:

- Der Name deines Bots wird in den Kontaktdetails und anderswo angezeigt.
- Der Username ist ein kurzer Name für Erwähnungen und t.me-Links. Usernames sind 5–32 Zeichen lang, nicht case-sensitiv und dürfen nur lateinische Zeichen, Zahlen und Unterstriche enthalten. Der Username deines Bots muss mit „bot“ enden, z. B. „tetris_bot“ oder „TetrisBot“.
- Das Token ist ein String wie `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`, der zur Autorisierung des Bots und zum Senden von Anfragen an die Bot API benötigt wird. Bewahre dein Token sicher auf – jeder, der es hat, kann deinen Bot steuern.

## Systemarchitektur

### Hauptziel

Das Hauptziel des hier vorgestellten Programms ist es, Nachrichten an einen bestimmten Chat in Telegram zu senden. Der Inhalt dieser Nachrichten soll aus Dateien in einem bestimmten Verzeichnis stammen. Das ist besonders in der Systemadministration nützlich. In meinem Fall habe ich wichtige Informationen wie CPU-Auslastung, RAM-Auslastung, CPU-Temperatur usw., die in manchen Extremsituationen in gewissem Sinne direkt von mir verwaltet werden müssen. Um bei einer bestimmten Situation sofort benachrichtigt zu werden, brauche ich etwas, das sofort handelt und mir diese Information direkt schickt. Ich habe dieses einfache Programm entworfen, um die Telegram API zu nutzen und mir Informationen direkt auf meinen Telegram-Account zu senden.

### Architektur

Die Architektur des Systems ist recht einfach. Ich teile jede Funktion dieses Systems in ein eigenes Modul. Um die benötigten Informationen (CPU, RAM usw.) vom System zu bekommen, habe ich andere Programme/Skripte geschrieben, die diese Informationen abrufen, formatieren und in Dateien auf dem Dateisystem speichern. Das ist das Information-Gathering-Modul. Das Kommunikationsmodul ist das Programm, das wir heute in diesem Artikel besprechen – der Telegram-Bot: Er prüft die Dateien auf neue Informationen und sendet sie direkt in den Chat, den ich mit diesem Bot geöffnet habe. Das System-Manager-Modul wird hier durch systemd repräsentiert. Ich habe einen einfachen Service erstellt, der für den Telegram-Bot und seine Kindprozesse verantwortlich ist. Einfach gesagt sieht das Design so aus:

Es gibt Skripte, die ausgeführt werden und Informationen über das System sammeln; sie schreiben diese Informationen in Dateien; das Telegram-Bot-Programm erstellt N Prozesse für jede zu überwachende Datei. Jeder Prozess ist nur für eine Datei verantwortlich; wird eine Datei geändert, wird über die Telegram Bot API eine Nachricht mit dem geänderten Dateiinhalt an den Empfänger gesendet. All dies wird von einem systemd-Service verwaltet.

Zur Klarstellung möchte ich konzeptionell die Inhaltsinformationen vom eigentlichen Akteur trennen, der Nachrichten über die Telegram Bot API sendet. Das für den Telegram-Bot verantwortliche Programm verwaltet keine Dateien auf dem Dateisystem – es darf nur eine bestimmte Datei lesen, nichts weiter. Das erhöht die Sicherheit des Systems insgesamt. Der Hauptgrund ist die lose Kopplung zwischen dem Modul für das Dateimanagement und dem Modul für das Senden der Nachrichten. Ein weiterer Grund, der die Sicherheit meiner Meinung nach erhöht: Selbst wenn eines Tages ein Bug in der Telegram API gefunden würde, der Zugriff auf das remote ausgeführte Programm erlaubt, hätte das Programm selbst kaum Features/Optionen, die einem Angreifer irgendeinen Vorteil gegenüber dem System verschaffen.

![Abbildung 1: Architekturdiagramm. Fünf get-info-Jobs (cpu, ram, net, temp, other) schreiben cpu.file.txt, ram.file.txt, net.file.txt, temp.file.txt und other.file.txt in ein Verzeichnis; fünf Nachrichtenprozesse im Telegram-Bot-Prozess lesen diese Dateien und senden Nachrichten an Telegram](/assets/img/posts/resource-management-system-in-c/4.jpg)

Abbildung 1 zeigt einfach, wie die Systemarchitektur aussieht. In diesem Beispiel gibt es 5 Ressourcen, die vom System verwaltet werden müssen – CPU-Auslastung, RAM-Auslastung, Netzwerkverkehr, Systemtemperatur und eine weitere Ressource. 5 Jobs des Information-Gathering-Moduls schreiben Informationen in ihre jeweiligen Dateien. Der Haupt-Telegram-Bot-Prozess erstellt 5 Kindprozesse, um jede Ressourcendatei zu verwalten. Jeder Kindprozess ist nur für eine Datei verantwortlich und prüft alle M Millisekunden seinen Dateideskriptor auf Änderungen. Wurde die Datei geändert, werden die Inhalte an das von allen Kindprozessen geteilte Telegram-Bot-Objekt gesendet und dann an einen bestimmten Chat. Wurde die Datei nicht geändert, führt der Kindprozess keinen zusätzlichen Code aus.

#### 1. Information-Gathering-Modul

Dieser Absatz ist hauptsächlich informativ und geht nicht tief auf die Implementierungsdetails solcher Module ein.

Das Modul besteht hauptsächlich aus Bash-Skripten, die in einem bestimmten Intervall ausgeführt werden. Die Ausgabe dieser Skripte wird dann mit `>>` in eine Datei geleitet, die später der Telegram-Bot-Prozess liest.

Du kannst dein eigenes Information-Gathering-Modul implementieren – etwa mit Bash-Skripten, einem kompilierten Programm, dem Überschreiben von Dateien über das Netzwerk von einer anderen Maschine usw.

#### 2. Kommunikationsmodul

Dieser Absatz beschreibt das Design des Kommunikationsmoduls, das für das Lesen der Dateiinhalte und das Senden von Nachrichten an die vorgesehene Chat-ID verantwortlich ist.

Der Haupt-Telegram-Bot-Prozess ist für die Erstellung von N Kindprozessen verantwortlich, die ständig prüfen, ob ihre jeweilige Datei geändert wurde. In Abbildung 1 ist der Hauptprozess als blaues Quadrat dargestellt; jeder Kindprozess ist eine Linie im Quadrat, die Informationen aus einer bestimmten Datei liest. Der CPU-Prozess etwa liest alle M Millisekunden `cpu.file.txt` und merkt sich den Zeitstempel der letzten Änderung.

![Abbildung 2: Dasselbe Architekturdiagramm, wobei jede Nachrichtenprozess-Box nun ihre Umgebungsvariable in Grün zeigt: CPU_ENV_VAR, RAM_ENV_VAR, NET_ENV_VAR, TEMP_ENV_VAR und OTHER_ENV_VAR](/assets/img/posts/resource-management-system-in-c/5.jpg)

Um diesen Dienst etwas zu optimieren, können wir eine eigene Umgebungsvariable pro Kindprozess einführen. Diese enthält den Wert des `last_modified_timestamp` der jeweiligen Datei [in Unix-Zeit]. So ist jeder Kindprozess autark und hängt für seine Ausführung von nichts anderem ab. Die Namen der Umgebungsvariablen sind in Abbildung 2 in jeder Kindprozess-Box in Grün gezeigt.

> [ Hinweis ] In GNU/Linux erhält ein Kindprozess beim Erstellen durch einen Prozess „Zugriff“ auf die Ressourcen des Elternprozesses, d. h. dessen Umgebungsvariablen. Das Kind teilt seine Umgebung aber nicht mit dem Elternteil.

Sobald diese Umgebungsvariable gesetzt ist, wird sie alle M Millisekunden mit dem aktuellen `last_modified_timestamp` verglichen.

![Abbildung 3: Das Architekturdiagramm mit rotem Pfad: vom cpu-get-info-Job, der cpu.file.txt schreibt, über den cpu-Nachrichtenprozess und CPU_ENV_VAR zu Telegram](/assets/img/posts/resource-management-system-in-c/6.jpg)

Abbildung 3 zeigt den Prozess des Sendens der Dateiinhalte aus `cpu.file.txt`. Nachdem der cpu-get-info-Job den neuen Inhalt in die Datei geschrieben hat, hat sich das Änderungsflag geändert. Der für die CPU-Datei zuständige Kindprozess hat M Millisekunden gewartet und kann nun den in `CPU_ENV_VAR` gespeicherten `last_modified_timestamp`-Wert mit dem aktuellen Änderungsflag der Datei vergleichen. Weil die Datei innerhalb der M-Millisekunden-„Schlaf“-Phase des Kindprozesses geändert wurde, stimmen die beiden Werte nicht überein. Daher müssen die Dateiinhalte an das von allen Kindprozessen geteilte Telegram-Bot-Objekt gesendet werden. Danach kann das Bot-Objekt die Funktion `send_message()` aufrufen und den neuen Dateiinhalt an einen bestimmten Chat [`chat_id`] senden.

Der Vorgang des Sendens geänderter Dateiinhalte mit Hilfe des Telegram-Bot-Objekts ist bei allen Kindprozessen gleich.

#### 3. System-Manager-Modul

Dieser Absatz beschreibt das Design des System-Manager-Moduls, das für die Erstellung und Beendigung der Telegram-Bot-Dienste hier verantwortlich ist.

Das System-Manager-Modul kann beliebige Telegram-Bot-Dienste erstellen und verwalten. Es besteht aus einer Reihe von Telegram-Bot-Services – systemd-Service-Dateien im Verzeichnis `/etc/systemd/system/`. Jeder Service hat seinen Hauptprozess [`ExecStart=`] auf die bereits kompilierte Telegram-Bot-Executable gesetzt. Die Executable nimmt 2 Argumente: das Konfigurationsverzeichnis mit den zu überwachenden Ressourcendateien und die Prozess-Verbosity.

Das Beenden des Services und all seiner Kindprozesse wird ebenfalls über systemd verwaltet. Weil der Elternprozess N Kindprozesse erstellt und dann mit [`return 0`] endet, verbleiben diese N Kindprozesse in der CGroup des Services. Um den Service zu stoppen, müssen diese Kindprozesse gestoppt/terminiert werden.

> [ Hinweis ] Wenn du mit der systemd-Unit-Datei-Syntax nicht vertraut bist oder eine Auffrischung brauchst, wie einfache Services erstellt werden, empfehle ich meinen Artikel [Systemd] simple service examples.

## (Code) Kommunikationsmodul

Das Code-Repository für dieses Projekt liegt hier [GitHub]. Du darfst es frei verwenden und anpassen [✌️🏼]. Wenn du Fehler findest oder Vorschläge hast, lass es mich gern hier oder auf anderen Plattformen wissen.

Das Kommunikationsmodul ist in 3 Dateien aufgeteilt: `main.cpp`, `config.h` und `config.cpp`. Wie du aus C/C++ kennst, enthält `main.cpp` die main-Funktion; `config.h` ist die Header-Datei und `config.cpp` die Implementierung des Config-Headers. Ich habe mich für diese einfache Struktur entschieden, um das Programm auf wenige Dateien zu beschränken und gleichzeitig eine klare logische Trennung zu haben.

Die grundlegende Programmlogik enthält folgende Funktionen:

- eine Funktion zur Erstellung von Umgebungsvariablen innerhalb eines Prozesses;
- eine Funktion für …

### Der Header config.h

Diese Header-Datei enthält Include-Direktiven für die benötigten Bibliotheken, Definitionen für Länge und Größe verschiedener Buffer und Variablen sowie Funktionsdeklarationen.

- `ENV_CHAR_VARIABLE_LENGTH` — Länge des Umgebungsvariablen-Namens pro Kindprozess [Standard: 16 Bytes]
- `SIZE_ENV_CHAR_VARIABLE` — Größe der Umgebungsvariable pro Kindprozess [Standard: 16 Bytes]
- `SIZE_FILE_NAME` — Größe des Buffers für Dateinamen vom Dateisystem [Standard: 256 Zeichen, d. h. 256 Bytes]
- `CONTENT_BUFFER_SIZE` — Größe des Buffers für den Dateiinhalt jedes Kindprozesses [Standard: 4 MB]

In `config.h` gibt es außerdem eine Struktur namens `directory_files` mit zwei Variablen: `_p`, ein Zeiger auf reservierten Speicher mit den Dateinamen eines bestimmten Verzeichnisses, und `_count`, die Anzahl der Dateien in diesem Verzeichnis. Diese Struktur ist der Rückgabetyp der Funktion `list_files_in_directory()`.

![Code-Screenshot von config.h: Include-Direktiven für stdio.h, csignal, cstdio, cstdlib, exception, dirent.h und tgbot/tgbot.h, die #define-Makros für Buffergrößen, die Struktur directory_files und die Funktionsdeklarationen](/assets/img/posts/resource-management-system-in-c/7.jpg)

Die Funktionsdeklarationen umfassen:

- `create_environment_variable()` — erstellt eine Umgebungsvariable mit Namen `_name` und Wert `_val` im aufrufenden Prozess.
- `send_message_to_chat()` — sendet eine Nachricht an `_chat_id`, nachdem `env_var_name` mit seinem vorherigen Wert verglichen wurde; das ist der Name der Umgebungsvariable, die den `last_modified_timestamp` speichert. `_flag` ist ein Verbosity-Flag. `_file_path` ist der Pfad zur Datei, deren Inhalt gelesen wird. `TgBot::Bot * b` ist ein Zeiger auf das gemeinsame Telegram-Bot-Objekt aus der TgBot-cpp-Bibliothek, das alle Kindprozesse teilen.
- `list_files_in_directory()` — indiziert Dateien im Verzeichnis `_dir_path` und gibt eine `directory_files`-Struktur zurück.
- `get_file_last_modified_time()` — gibt den `last_modified_timestamp` einer Datei mit Pfad `_file_path` zurück [Standardformat: Unix-Zeit].
- `get_file_name()` — gibt den Dateinamen ohne die `.xxx`-Erweiterung zurück.
- `get_folder_name()` — gibt den konvertierten long-long-Integer-Wert eines numerischen Ordnernamens zurück, d. h. wenn ein Ordnername die `chat_id` ist, wird er von einem Zeichen-Array in eine long-long-Ganzzahl konvertiert.

### Die Implementierung config.cpp

Die Datei `config.cpp` enthält die Implementierungen der in `config.h` deklarierten Funktionen.

- `int create_environment_variable(char * _name, char * _val)` — Diese Funktion nimmt die Parameter `_name` und `_val` und erstellt mit `setenv()` eine Umgebungsvariable im aktuellen Prozess. Wir fügen `fflush(stdout)` hinzu, weil der Journal-Prozess, der unter systemd die Logs der Services führt, die Ausgabe von `printf()` nicht erhält, wenn sie nicht geflusht wird, wenn ein Kindprozess diese Funktion innerhalb eines systemd-Services ausführt. **[ Wichtig ]** Wird nicht geflusht, kann dieser Buffer (stdout) stark wachsen und viel Speicher verbrauchen.

![Code-Screenshot von create_environment_variable(): ruft setenv(_name, _val, 1) auf, gibt aus, ob die Variable erfolgreich gesetzt wurde, flusht stdout und gibt das Ergebnis von setenv zurück](/assets/img/posts/resource-management-system-in-c/8.jpg)

- `void send_message_to_chat(unsigned long long int _chat_id, char * env_var_name, TgBot::Bot *b, char * _file_path, int _flag)` — Diese Funktion ist im Grunde eine große endlose while-Schleife. Sie wird aufgerufen, sobald ein neuer Kindprozess erfolgreich erstellt wurde – jeder Kindprozess bleibt so in seiner eigenen Endlosschleife.

Zuerst versucht die Funktion, die Umgebungsvariable `env_var_name` und ihren Wert zu lesen. Schlägt das fehl, wird die Schleife abgebrochen und es gibt nichts mehr zu tun – der Programmierer muss das Problem untersuchen.

Sobald die Umgebungsvariable mit dem `last_modified_timestamp` gelesen ist, führt die Funktion `get_last_modified_time()` auf der Datei mit Pfad `_file_path` aus. Dieser Wert wird im String `_last_modified_char` gespeichert. Anschließend werden der Umgebungsvariablen-Wert und der aktuelle Zeitstempel verglichen. Unterscheiden sie sich, wurde die Datei während der Schlafphase geändert und eine Nachricht muss an `chat_id` gesendet werden; sind sie gleich, passiert nichts.

Zweitens müssen die Dateiinhalte gelesen werden. Wir reservieren `CONTENT_BUFFER_SIZE` Speicher für den Inhalt. Beim Durchlaufen der Datei speichert ein temporäres Zeichen das aktuelle Zeichen im Content-Buffer. Am Ende der Datei (EOF) hängen wir `0x00` an, um das Buffer-Ende zu markieren. Danach kann die Datei geschlossen werden.

![Code-Screenshot des ersten Teils von send_message_to_chat(): eine endlose while-Schleife, die die Umgebungsvariable mit getenv liest, den letzten Änderungszeitpunkt der Datei holt, beide mit strcmp vergleicht, dann einen Content-Buffer allokiert und die Datei zeichenweise mit fgetc bis EOF liest, bevor sie geschlossen wird](/assets/img/posts/resource-management-system-in-c/9.jpg)

Drittens: Nachdem die Informationen aus der Datei in den Content-Buffer kopiert wurden, müssen sie an eine Message-Variable vom Typ string angehängt werden. Diese Variable wird später vom Telegram-Bot-Objekt an die Funktion `sendMessage()` übergeben. Das Senden muss wegen der Fehlervermeidung in einen `try..catch..`-Block eingeschlossen sein. Wenn etwa die Maschine, die diesen Dienst ausführt, aus irgendeinem Grund nicht mit dem Internet verbunden ist und die Telegram API nicht erreichen kann, führt das Senden zu einem Fehler. Wir fangen in diesem Block zwei Fehlertypen: 1) einen Systemfehler und 2) einen `TgException`-Fehler.

Zum Schluss räumen wir den gesamten allokierten Speicher der Buffer auf, flushen alle `printf`-Ausgaben nach stdout und schlafen 5 Sekunden. Das ist die letzte Anweisung, bevor die Schleife von vorn beginnt.

> [ Hinweis ] Ist `_flag` auf 1 gesetzt, werden die print-Anweisungen ausgeführt; bei 0 nicht. Eine einfache Implementierung von Verbosity-Management.

![Code-Screenshot des zweiten Teils von send_message_to_chat(): Content-Buffer an die Nachricht anhängen, mit b->getApi().sendMessage in einem try-Block senden, der boost::system::system_error und TgException fängt, die Umgebungsvariable mit setenv zurücksetzen, Buffer freigeben, stdout flushen und 5 Sekunden schlafen](/assets/img/posts/resource-management-system-in-c/10.jpg)

- `directory_files * list_files_in_directory(char * _dir_path)` — Diese Funktion nimmt einen Parameter, `_dir_path`, und allokiert Speicher für die Namen der Dateien in diesem Verzeichnis. Danach zeigt der Zeiger `_p` der Struktur `directory_files` auf diesen Speicherblock, und die Anzahl der Dateien im Verzeichnis wird in der Variable `_count` derselben Struktur gespeichert. Da wir `SIZE_FILE_NAME` vordefiniert haben, allokieren wir so viel Speicher für den Namen der ersten Datei. Die Pfade „.“ und „..“ wollen wir ausschließen – daher die Bedingung in der while-Schleife. Bei jeder Iteration wird eine neue Datei aus dem Verzeichnis gelesen und mit den ausgeschlossenen Pfaden verglichen. Trifft sie nicht zu, vergrößern wir mit realloc den aktuellen Speicherblock um Platz für einen weiteren Dateinamen und erhöhen die Zahl der gelisteten Dateien. Schließlich gibt die Funktion einen Zeiger auf eine Struktur zurück, die einen Zeiger auf den Anfang des erweiterten Speicherblocks mit Dateinamen und die Variable `_count` mit der Anzahl der gelisteten Dateien enthält.

> [ Hinweis ] Das Inkrement für die Dateinamen ist hier `SIZE_FILE_NAME`, nicht 1. Daher die Zeile `_current_file = _return_val + ( n * SIZE_FILE_NAME )`. Für jeden neuen Dateinamen im vorab allokierten Speicher müssen `SIZE_FILE_NAME` Bytes vorgesehen werden – egal, ob der Name lang genug ist, den ganzen Platz zu füllen.

![Code-Screenshot von list_files_in_directory(): öffnet das Verzeichnis mit opendir, iteriert mit readdir und überspringt "." und "..", kopiert jeden Namen mit strcpy, vergrößert den Buffer mit realloc um SIZE_FILE_NAME pro Datei und gibt eine directory_files-Struktur mit Buffer-Zeiger und Dateianzahl zurück](/assets/img/posts/resource-management-system-in-c/11.jpg)

- `long long int get_file_last_modified_time(char *_file_path)` — Diese Funktion ermittelt den letzten Änderungszeitpunkt einer Datei mit der `stat`-Struktur und der Funktion `stat()`. Bei Erfolg wird das Ergebnis in Unix-Zeit zurückgegeben, sonst -1.

![Code-Screenshot von get_file_last_modified_time(): ruft stat auf den Dateipfad auf und gibt bei Erfolg st_mtim.tv_sec zurück, sonst -1](/assets/img/posts/resource-management-system-in-c/12.jpg)

- `char * get_file_name(char * _file_name_w_extension)` — Der Parameter dieser Funktion ist der Dateiname mit Erweiterung. Er durchläuft eine for-Schleife ab dem ersten Zeichen, bis der Zeiger das Zeichen ‘.’ erreicht. Dann wird an den neu erstellten `file_name_no_extension` ein String-Ende-Zeichen `"\0"` angehängt, das das Ende des Dateinamens markiert. Dieser neue Dateiname wird von der Funktion zurückgegeben.

![Code-Screenshot von get_file_name(): allokiert SIZE_FILE_NAME Bytes und kopiert Zeichen aus dem Eingabenamen, bis ein '.' erreicht wird, wo ein '\0'-Terminator geschrieben wird, und gibt den neuen String zurück](/assets/img/posts/resource-management-system-in-c/13.jpg)

- `unsigned long long int get_folder_name(char * _path, int _size)` — Diese Funktion hat zwei Parameter: `_path`, der Pfad zum Ordner, und `_size`, die Länge des Pfad-Strings. Beispiel: `/home/user/.config/telegram_bot/123456789/` wäre `_path` mit der Länge 42. Die Funktion beginnt am Ende des Strings und überspringt die letzten 2 Zeichen. Dann läuft sie den String rückwärts durch, bis ein „/“-Zeichen gefunden wird – dann ist der Verzeichnisname vollständig durchlaufen. Bei jeder Iteration wird vom aktuellen Zeichenwert 48 [die ASCII-Nummer des Zeichens ‘0’] abgezogen, was den zugehörigen Integerwert ergibt; außerdem wird die Basis mit 10 multipliziert und zur Summe addiert – man erhält also die Einer-, Zehner-, Hunderterstelle … und summiert alles.

![Code-Screenshot von get_folder_name(): eine do-while-Schleife läuft vom Ende des Pfads rückwärts, subtrahiert 48 von jedem Ziffernzeichen, multipliziert mit steigenden Zehnerpotenzen und addiert zum Ergebnis, bis ein '/' (ASCII 47) erreicht wird](/assets/img/posts/resource-management-system-in-c/14.jpg)

### Das Programm main.cpp

Die Datei `main.cpp` enthält die Ausführungsfolge der entworfenen Architektur. Die Folge der Funktionsaufrufe gliedert sich in mehrere Teile.

Zuerst übergeben wir 2 Argumente an das Hauptprogramm: den Pfad zum Verzeichnis mit den Dateien, die von jedem Kindprozess überwacht werden, und einen Verbosity-Parameter. Das als erstes Argument übergebene Verzeichnis muss nach der gewünschten Chat-ID benannt sein, an die der Telegram-Bot Nachrichten senden soll. `/home/user/.config/telegram_bot/123456789/` ist ein gültiger Pfad, `/home/user/.config/telegram_bot/chatBot100/` hingegen NICHT.

Zweitens: Stelle vor dem Kompilieren sicher, dass die Token-Variable auf das Token deines Telegram-Bots gesetzt ist – sonst gibt es keine Kommunikation mit der Telegram API.

Danach wandelt das Programm den Chat-ID-Ordnernamen in eine long-long-Ganzzahl um und speichert sie in der Variable `_chat_id`. Dann werden die Dateien in diesem Verzeichnis in der `directory_files`-Struktur `_files` gelistet.

Anschließend durchläuft das Programm in einer for-Schleife die Dateien des Verzeichnisses. Jeder Dateiname wird durch die Funktion geschickt, die den String auf einen reinen Dateinamen ohne Erweiterung reduziert. Dann holen wir das `last_modified_timestamp`-Flag der aktuellen Datei und erstellen damit eine Umgebungsvariable.

Zum Schluss wird für den aktuellen Dateinamen ein neuer Prozess geforkt und die eben erstellte Umgebungsvariable zugewiesen. Ab diesem Punkt tritt der Kindprozess in die while-Schleife innerhalb von `send_message_to_chat()` ein, während der Elternprozess weiter durch die Dateien läuft und Kindprozesse erzeugt.

> [ Hinweis ] Beim Durchlaufen der Dateien in der `directory_files`-Struktur ist das Inkrement nicht 1, sondern das vordefinierte `SIZE_FILE_NAME`.

![Code-Screenshot von main(): liest Konfigurationsverzeichnis und Verbosity-Flag aus argv, erstellt den Bot mit dem Token, ermittelt die Chat-ID aus dem Ordnernamen, listet die Verzeichnisdateien und baut für jede Datei den Pfad, entfernt die Erweiterung, speichert die letzte Änderungszeit in einer Umgebungsvariablen und forkt einen Kindprozess, der send_message_to_chat() aufruft](/assets/img/posts/resource-management-system-in-c/15.jpg)

> [ Hinweis ] Um das Programm korrekt zu kompilieren, müssen die Bibliotheken TgBot, Boost System, SSL, Cryptography und Threading installiert und dem Compiler bekannt sein.

```bash
g++ main.cpp config.h config.cpp -o telegram_bot --std=c++11 -I/usr/local/include -lTgBot -lboost_system -lssl -lcrypto -lpthread
```

## (Code) System-Manager-Modul

Im System-Manager-Modul erstellen wir einen einfachen systemd-Service, der unsere kompilierte Telegram-Bot-Executable ausführt. Die Executable hat, wie besprochen, 2 Parameter: das Verzeichnis mit den Ressourcendateien und ein Verbosity-Flag.

> [ Hinweis ] Achte darauf, `KillMode=` auf `process` zu setzen. Das wird im regulären Prozessmanagement nicht empfohlen, ist hier aber die einfachste Lösung, um den Dienst mit einem Befehl zu stoppen.
>
> Bei process wird nur der Hauptprozess selbst gekillt (nicht empfohlen!)
>
> Weitere Informationen findest du unter diesem Link.

![systemd-Unit-Datei für den Telegram-Bot-Service: Description=Telegram bot service, KillMode=process, Type=simple, ExecStart führt die telegram_bot-Executable mit dem nach einer geschwärzten Chat-ID benannten Konfigurationsverzeichnis und Verbosity 1 aus, WantedBy=multi-user.target](/assets/img/posts/resource-management-system-in-c/16.jpg)

Um den Dienst und alle seine CGroup-Prozesse zu stoppen/killen, verwende `systemctl kill <telegram-bot.service>`

## Endergebnis

Das Endergebnis ist im Bild unten zu sehen. Ich zeige, wie der Telegram-Bot-systemd-Service gestartet wird – und demonstriere die Reaktionszeit des Telegram-Bot-Systems, wenn eine bestimmte Datei geändert wird.

Wir können festhalten: Dieses Ressourcenmanagementsystem ist ziemlich zuverlässig und robust.

![Bildschirmaufnahme: Der Telegram-Bot-systemd-Service wird in einem Terminal gestartet, in einem anderen Terminal wird eine überwachte Datei geändert, und der neue Dateiinhalt kommt als Nachricht im Telegram-Bot-Chat auf einem Telefon an](/assets/img/posts/resource-management-system-in-c/2.gif)

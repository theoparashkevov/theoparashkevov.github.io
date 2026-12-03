---
title: Datenstrukturen – Verteilte Hashtabellen
description: Eine Erklärung der Konzepte und Eigenschaften verteilter Hashtabellen (DHTs), ihrer Vor- und Nachteile, sowie ein Schritt-für-Schritt-Beispiel zum Aufbau, Verändern und Abfragen einer einfachen DHT.
pubDate: 2018-04-27
updatedDate: 2018-04-27
categories: []
tags: [data structures, hash, table]
heroImage: /assets/img/posts/distributed-hash-tables/thumbnail.png
heroAlt: 'Titelbild für „Datenstrukturen – Verteilte Hashtabellen": Datenelemente werden durch eine Hash-Funktion geschickt, erzeugen Schlüssel und werden auf die Peers in einem Netzwerk verteilt'
math: true
---

## Einleitung

Mit dem Aufstieg der Kryptowährungen in den letzten Jahren hat das Thema „Dezentralisierung" im Allgemeinen erheblich an Popularität gewonnen. Je mehr technikbegeisterte Menschen den Begriff in ihren Wortschatz aufnehmen, desto größer ist die Wahrscheinlichkeit, dass sie über die zugrunde liegenden Konzepte dieser Technologie falsch informiert werden. Diese Themen sollte man mit Sorgfalt behandeln – sie lassen sich nicht in einem ~10-minütigen Video erklären; der Konsument solcher Informationen muss also eine beträchtliche Portion Entschlossenheit und logische Strenge mitbringen.

In diesem Artikel versuche ich, das Konzept der verteilten Hashtabelle (Distributed Hash Table, DHT) zu erklären und die Vor- und Nachteile solcher Strukturen in Softwaresystemen vorzustellen.

## Das Konzept einer DHT

[Wikipedia](https://en.wikipedia.org/wiki/Distributed_hash_table): Eine verteilte Hashtabelle (DHT) ist ein verteiltes System, das einen Lookup-Dienst ähnlich einer Hashtabelle bereitstellt: Schlüssel-Wert-Paare werden in einer DHT gespeichert, und jeder teilnehmende Knoten kann den Wert zu einem gegebenen Schlüssel effizient abrufen. Der Hauptvorteil einer DHT ist, dass Knoten mit minimalem Aufwand für die Neuverteilung von Schlüsseln hinzugefügt oder entfernt werden können. Die Verantwortung für die Abbildung von Schlüsseln auf Werte ist so auf die Knoten verteilt, dass eine Änderung der Teilnehmermenge nur minimale Störungen verursacht. Dadurch kann eine DHT auf extrem große Knotenzahlen skalieren und ständige Knoten-Beitritte, -Abgänge und -Ausfälle verkraften.

Eine verteilte Hashtabelle ist ein dezentraler Datenspeicher, der Daten anhand von Schlüssel-Wert-Paaren nachschlägt. Jeder Knoten in einer DHT ist für eine Menge von Schlüsseln und deren zugeordnete Werte/Ressourcen verantwortlich. Ein Schlüssel kann der Hash-Wert einer bestimmten Variable oder der gehashte Inhalt einer bestimmten Datei auf dem System sein. Der Schlüssel ist außerdem eine eindeutige Kennung für den zugeordneten Datenwert, der jede Form von Daten [Datei, Variable usw.] annehmen kann und durch Anwenden einer Hash-Funktion auf den Wert entsteht. Ein Knoten kann – abhängig von der Architektur des Knotennetzwerks – für einen oder viele Schlüssel verantwortlich sein.

## Eigenschaften von DHTs

- **Autonomie und Dezentralisierung** — die Knoten bilden gemeinsam das System, ohne zentrale Koordination.
- **Fehlertoleranz** — das System sollte (in gewissem Sinne) zuverlässig bleiben, auch wenn Knoten ständig beitreten, austreten und ausfallen.
- **Skalierbarkeit** — das System sollte auch mit Tausenden oder Millionen von Knoten effizient funktionieren.

## Vorteile von DHTs

- **Resilienz gegenüber Änderungen der aktiven Knotenzahl** — das Netzwerk ist sehr widerstandsfähig gegen austretende/beitretende Knoten oder andere große Veränderungen; Schwankungen in der Zahl aktiver Knoten werden sehr gut verkraftet.
- **Automatische Datenverteilung** — Daten werden gemäß bestimmter Konfigurationsoptionen automatisch verteilt. Wie die Daten letztlich organisiert werden, hängt von der im Design gewählten Strategie ab.
- **Resilienz gegen Datenverlust** — Daten werden über Knoten repliziert, sodass ein dauerhafter Verlust eines bestimmten Datensatzes schwierig, aber nicht unmöglich ist.
- **Dezentralisierung** — es gibt keine zentrale Instanz, die für Datenmanagement und Anfragebearbeitung verantwortlich ist.

## Nachteile von DHTs

- **Möglicher Datenverlust** — die Wahrscheinlichkeit von Datenverlust besteht, da eine DHT keine absoluten Garantien für Konsistenz und Integrität der Daten bietet.
- **Dezentralisierung** — es gibt keine Autorität im Netzwerk, die Anfragen bearbeiten und priorisieren könnte, was zu Netzwerküberlastung führen kann.
- **Geschwindigkeit einer Anfrage** — die Geschwindigkeit einer Anfrage hängt von der konkreten architektonischen Implementierung der DHT ab; sie kann von $O(n)$ bis $O(\log N)$ reichen.

### Vorteile von DHTs:

1. **Resilienz gegenüber Änderungen der aktiven Knotenzahl**
2. **Automatische Datenverteilung**
3. **Resilienz gegen Datenverlust**
4. **Dezentralisierung**

### Nachteile von DHTs:

1. **Möglicher Datenverlust**
2. **Dezentralisierung**
3. **Geschwindigkeit einer Anfrage**

## Beispiel

### Das Netzwerk erstellen; Knoten-IDs vergeben

In diesem Beispiel erstellen wir eine DHT mit 8 Knoten. Diese 8 Knoten werden so verbunden, dass das Netzwerk konzeptionell einen „Kreis" bildet, beginnend beim ersten Knoten. Jeder Knoten erhält eine ID aus dem folgenden ID-Array {10, 20, 30, 40, 50, 60, 70, 80}. Der erste Knoten hat die ID 10, der zweite die ID 20 und so weiter. (Abb. 1)

![Abb. 1: Eine Tabelle mit dem ersten bis achten Knoten und den IDs 10 bis 80, daneben ein Ring mit den acht Knoten in Reihenfolge auf einem Kreis](/assets/img/posts/distributed-hash-tables/1.jpg)

Jeder Knoten hat einen Nachfolger (den Knoten, der im Netzwerk unmittelbar nach dem aktuellen Knoten verbunden ist, also der nächste Knoten) und einen Vorgänger (den Knoten, der unmittelbar vor dem aktuellen Knoten verbunden ist, also der vorherige Knoten). (Abb. 2)

![Abb. 2: Eine Tabelle mit jeder Knoten-ID von 10 bis 80 samt Nachfolger und Vorgänger, z. B. hat Knoten 10 den Nachfolger 20 und den Vorgänger 80](/assets/img/posts/distributed-hash-tables/2.jpg)

### Ressourcenzuweisung anhand der Knoten-ID

Nehmen wir an, der Hauptzweck der DHT in diesem Beispiel ist die Speicherung der Inhalte einer bestimmten Menge von Dateien. Der konkrete Inhalt jeder Datei ist für das Beispiel unwichtig – ich möchte aber Dateiinhalte verwenden, damit das Beispiel näher an ein reales Problem rückt.

Angenommen, wir haben 8 Dateien mit sehr wichtigen Informationen: file1, file2, … In einer normalen Hashtabelle würden wir entweder den absoluten Pfad zur Datei hashen, den relativen Pfad oder sogar den gesamten Dateiinhalt. Unabhängig von der Wahl ist die Ausgabe des Hashs der „Schlüssel" im Schlüssel-Wert-Paar unserer Hashtabelle. In diesem Beispiel ergibt das Hashen unserer Dateien der Einfachheit halber das folgende Schlüssel-Array {15, 25, 35, 45, 55, 65, 75, 85}. (Abb. 3)

![Abb. 3: Die Dateien file1 bis file8 werden durch eine Hash-Funktion geschickt und erzeugen die Schlüssel 15, 25, 35, 45, 55, 65, 75 und 85](/assets/img/posts/distributed-hash-tables/3.jpg)

Jetzt, da das Schlüssel-Wert-Paar vorliegt, muss ein „Ressourcenverteilungs"-Schema gewählt werden. In diesem Beispiel halte ich es einfach und wähle folgende Regel:

„Eine Ressource mit Schlüssel N wird von dem Knoten mit ID M verwaltet, wobei M < N und M die größte ID in der Menge ist"

[ Hinweis ] Gibt es eine Ressource mit N=25 und drei Knoten mit den IDs 10, 20 und 30, wird diese Ressource vom Knoten mit ID M = 20 verwaltet – nicht von 30, weil 30 > 25, und nicht von 10, weil 20 existiert und größer als 10 ist.

Das Erstellen dieser einfachen DHT ist in Abb. 4 zu sehen.

![Abb. 4: Eine Tabelle, die die Knoten-IDs 10 bis 80 den Schlüsseln 15 bis 85 zuordnet, daneben der Ring, in dem jeder Knoten den um 5 größeren Schlüssel speichert](/assets/img/posts/distributed-hash-tables/4.jpg)

### Einen Knoten aus dem Netzwerk entfernen

Um einen Knoten aus dem Netzwerk zu entfernen, muss zuerst entschieden werden, wo seine Schlüssel nach der Entfernung gespeichert werden. Wollen wir den Knoten mit ID 80 entfernen, müssen wir seinen aktuell gespeicherten Schlüssel (85) einem anderen Knoten zuweisen. In diesem Beispiel folgen wir einer einfachen Regel: Beim Entfernen eines Knotens werden alle seine gespeicherten Schlüssel seinem Nachfolger zugewiesen.

[ Hinweis ] Diese Regel wurde für das Beispiel willkürlich gewählt; es gibt viele andere Möglichkeiten, die Schlüssel zu entfernender Knoten zu verwalten.

![Abb. 5: Die Knoten-Schlüssel-Tabelle und der Ring mit Knoten 80, der Schlüssel 85 speichert und zur Entfernung rot markiert ist](/assets/img/posts/distributed-hash-tables/5.jpg)

Beim Entfernen von Knoten 80 wird Knoten 10 daher zusätzlich der Schlüssel 85 zugewiesen; nach der Entfernung von Knoten 80 speichert Knoten 10 also die Schlüssel 15 und 85. (Abb. 5)(Abb. 6)

![Abb. 6: Der Sieben-Knoten-Ring und die Tabelle nach dem Entfernen von Knoten 80; Knoten 10 speichert nun die Schlüssel 15 und 85](/assets/img/posts/distributed-hash-tables/6.jpg)

### Einen Knoten zum Netzwerk hinzufügen

Wenn ein neuer Knoten dem DHT-Netzwerk beitreten will, erhält er – abhängig von seiner Position relativ zu Nachfolger/Vorgänger – einen anderen Schlüssel. In diesem Beispiel bringen wir den Knoten mit ID 80 zurück ins DHT-Netzwerk. Die Bedingung, die wir verwenden: Wurde beim Austritt der Schlüssel eines Knotens seinem Nachfolger zugewiesen, dann erhält der wieder beitretende Knoten relativ zu seiner neuen Position einen neuen Schlüssel von seinem Vorgänger.

[ Hinweis ] Hier wende ich nicht die Regel „Eine Ressource mit Schlüssel N wird von dem Knoten mit ID M verwaltet, wobei M < N und M die größte ID in der Menge ist" an. Würden wir sie anwenden, gäbe es für einen Knoten mit ID 80 nur eine einzige korrekte Position.

Nach der oben genannten Regel ergeben sich 7 mögliche Positionen (grün markiert) für Knoten 80. Man erkennt: Je nach Position des einzufügenden Knotens variiert der zugewiesene Schlüssel. Geht Knoten 80 zwischen die Knoten 70 und 10, erhält er den Schlüssel 75 und ist für ihn verantwortlich; geht Knoten 80 zwischen die Knoten 10 und 20, erhält er entweder Schlüssel 15 oder 85. (Abb. 7)

![Abb. 7: Der Sieben-Knoten-Ring mit den sieben grün markierten Einfügepositionen für Knoten 80 und einer Tabelle der Schlüssel, die Knoten 80 je nach Nachfolger erhielte: 75, 85 oder 15, 25, 35, 45, 55 und 65](/assets/img/posts/distributed-hash-tables/7.jpg)

### Das Netzwerk nach einer bestimmten Ressource abfragen – O(n)

Bei der Abfrage eines bestimmten Schlüssels im Netzwerk ist „Konnektivität" der Parameter mit dem größten Gewicht. Konnektivität bedeutet hier die Anzahl direkter Verbindungen eines Knotens zu anderen Knoten, also wie viele Nachfolger/Vorgänger ein gegebener Knoten hat.

[ Hinweis ] In manchen Fällen ist die Anzahl der Vorgänger nicht sehr bedeutsam, weil der Begriff Vorgänger nur theoretisch zur Vereinfachung des Konzepts dieser Datenstruktur verwendet wird. In der Realität kann eine verteilte Hashtabelle mit nichts mehr als einer (zirkulären) verknüpften Liste aus Knotenobjekten implementiert werden, die Felder für ID, Schlüssel und einen Nachfolger-Zeiger enthalten. Einfach gesagt: Der Vorgänger ist als die Anzahl der Knoten definiert, deren Nachfolger-Zeiger auf einen bestimmten Knoten zeigt. In unserem Beispiel zeigt auf jeden Knoten genau ein Knoten – es gibt also nur einen Vorgänger (nur Knoten 10 zeigt auf Knoten 20, nur Knoten 20 zeigt auf Knoten 30 …). Das ist wenig praktisch, weil die Richtung, in die sich eine Anfrage ausbreitet, immer gleich wäre – die Komplexität dieser Art von Algorithmus bliebe also konstant.

Die Ausführung einer Anfrage im Netzwerk hätte in diesem Beispiel die Komplexität $O(n)$. Der Grund ist folgender:

Nehmen wir an, Knoten 10 möchte den Wert für Schlüssel 85 erhalten. Zuerst muss er herausfinden, wo diese Ressource gespeichert ist, also bei Knoten 80. Zunächst stellt Knoten 10 seinem Nachfolger die theoretische Frage: „Hast du Schlüssel 85?" Hat sein Nachfolger – hier Knoten 20 – den Schlüssel 85 nicht, stellt er dieselbe Frage an seinen eigenen Nachfolger und so weiter, bis Knoten 80 gefragt wird. Dieser Prozess zeigt die Vorwärtsausbreitung der Anfrage, in Abb. 8 als rote Pfeile dargestellt.

Sobald Knoten 80 die Anfrage erhält und bestätigt, dass er Schlüssel 85 verwaltet, sendet er die Antwort an seinen Aufrufer zurück. Die Anfrage breitet sich also rückwärts zum ursprünglichen Knoten aus – Knoten 10.

Weil wir das gesamte Netzwerk in beide Richtungen linear durchlaufen, hat diese DHT-Implementierung die Komplexität $O(n)$.

![Abb. 8: Eine Anfrage nach Schlüssel 85 wandert von Knoten 10 über jeden Nachfolger zu Knoten 80 (rote Pfeile, Schritte 1 bis 7); die Antwort kehrt auf demselben Weg zu Knoten 10 zurück (grüne Pfeile, Schritte 8 bis 14)](/assets/img/posts/distributed-hash-tables/8.jpg)

### Das Netzwerk nach einer bestimmten Ressource abfragen – O(logN)

Im vorherigen Abschnitt haben wir gesehen, dass das Abfragen eines Netzwerks mit linearer Architektur eine erhebliche Komplexität hat – $O(n)$. Um diese zu reduzieren, können wir zusätzliche Verbindungen/Abkürzungen zu anderen Knoten hinzufügen. Im Grunde erhält ein Knoten einen zusätzlichen Zeiger namens Shortcut, der auf einen deutlich entfernteren Knoten zeigt. In unserem Beispiel hat jeder Knoten einen Shortcut zum (i+3)-ten Knoten (Knoten 10 zeigt auf Knoten 40, Knoten 20 auf Knoten 50 usw.). Die Shortcut-Implementierung dieser Architektur zeigt Abbildung 9; die gelben Linien stellen Shortcuts dar.

![Abb. 9: Der Acht-Knoten-Ring mit gelben Shortcut-Linien, die jeden Knoten mit dem drei Positionen vorausliegenden Knoten verbinden und ein Sternmuster bilden](/assets/img/posts/distributed-hash-tables/9.jpg)

Die Ausführung einer Anfrage im Netzwerk hätte in diesem Beispiel die Komplexität $O(\log N)$. Der Grund ist folgender:

Nehmen wir erneut an, Knoten 10 möchte den Wert für Schlüssel 85 erhalten. Zuerst muss er lokalisieren, wo diese Ressource gespeichert ist, also bei Knoten 80. Je nach konkreter Implementierung des Algorithmus (Chord) breitet sich die Anfrage nun unterschiedlich aus.

In diesem Beispiel vereinfachen wir: Der anfragende Knoten leitet die Anfrage genau dann über seinen Shortcut weiter, wenn sein Nachfolger keine direkte Verbindung zum Knoten mit dem gesuchten Schlüssel hat.

Das heißt: Wäre Knoten 20 direkt mit Knoten 80 verbunden, erhielte Knoten 10 seine Information über Knoten 20. Hat Knoten 20 keine direkte Verbindung zu Knoten 80, schickt Knoten 10 die Anfrage über seinen Shortcut, Knoten 40.

Der Anfrageprozess in diesem Beispiel sähe so aus: Knoten 10 sendet die initiale Anfrage „Hast du Schlüssel 85?" an Knoten 20. Knoten 20 fragt seinen Nachfolger, Knoten 30; Knoten 30 hat Schlüssel 85 nicht und antwortet das Knoten 20; Knoten 20 teilt Knoten 10 mit, dass keiner seiner Nachfolger für Schlüssel 85 verantwortlich ist; Knoten 10 sendet die Anfrage an seinen Shortcut, Knoten 40; derselbe Prozess wiederholt sich bei Knoten 40, bis die Anfrage schließlich bei Knoten 70 ankommt, der direkt mit Knoten 80 verbunden ist, dem Verwalter von Schlüssel 85. Dieser Prozess ist in Abbildung 10 mit roten Pfeilen dargestellt. Nachdem der für Schlüssel 85 verantwortliche Knoten gefunden ist, reist die Antwort auf demselben Weg zurück zu Knoten 10 – in Abbildung 10 mit grünen Pfeilen dargestellt.

![Abb. 10: Der Ring mit Shortcuts: Die Anfrage nach Schlüssel 85 springt von Knoten 10 zu 40 zu 70 zu 80 (rote Pfeile, Schritte 1 bis 3); die Antwort kehrt über 70 und 40 zu Knoten 10 zurück (grüne Pfeile, Schritte 4 bis 6)](/assets/img/posts/distributed-hash-tables/10.jpg)

Weil wir das Netzwerk nicht mehr in beide Richtungen linear durchlaufen, hat diese DHT-Implementierung die Komplexität $O(\log N)$. Eine ausführliche Erklärung dieser Implementierung findest du im [Chord-Algorithmus](<https://en.wikipedia.org/wiki/Chord_(peer-to-peer)>).

## Software, die DHTs nutzt

### Ethereum

Ethereum ist eine dezentrale Open-Source-Blockchain mit Smart-Contract-Funktionalität. Ether ist die native Kryptowährung der Plattform und liegt bei der Marktkapitalisierung von Kryptowährungen nur hinter Bitcoin. Das Node-Discovery-Protokoll im Netzwerk-Stack der Ethereum-Blockchain basiert auf einer leicht modifizierten Implementierung von Kademlia (DHT).

### I2P

Das Invisible Internet Project (I2P) ist eine anonyme Netzwerkschicht für zensurresistente Peer-to-Peer-Kommunikation. Anonyme Verbindungen entstehen durch Verschlüsselung des Nutzer-Traffics, der durch ein von Freiwilligen betriebenes Netzwerk aus rund 55.000 Computern weltweit gesendet wird. Angesichts der hohen Zahl möglicher Pfade, die der Traffic nehmen kann, ist es unwahrscheinlich, dass ein Dritter eine vollständige Verbindung beobachtet. Die Software, die diese Schicht implementiert, heißt „I2P-Router"; ein Computer, der I2P ausführt, heißt „I2P-Knoten". I2P ist frei und Open Source und unter mehreren Lizenzen veröffentlicht.

### Das Tox-Protokoll

Tox (Protokoll) ist ein auf DHT basierendes Peer-to-Peer-Protokoll für Instant Messaging und Videoanrufe mit Ende-zu-Ende-Verschlüsselung. Das erklärte Ziel des Projekts ist sichere, aber leicht zugängliche Kommunikation für alle.

### Oracle Coherence

Oracle Coherence ist ein Java-basierter verteilter Cache und In-Memory-Data-Grid für Systeme, die hohe Verfügbarkeit, hohe Skalierbarkeit und geringe Latenz erfordern – insbesondere dort, wo klassische relationale Datenbankmanagementsysteme unzureichenden Durchsatz oder unzureichende Performance bieten.

### Freenet

Freenet ist eine Peer-to-Peer-Plattform für zensurresistente, anonyme Kommunikation. Sie nutzt einen dezentralen verteilten Datenspeicher zum Aufbewahren und Ausliefern von Informationen und bietet eine Suite freier Software zum Veröffentlichen und Kommunizieren im Web – ohne Angst vor Zensur.

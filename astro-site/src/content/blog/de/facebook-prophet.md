---
title: 'Paper-Review: Die Facebook-Prophet-Bibliothek'
description: Ein Review von „Forecasting at Scale" von Sean J. Taylor und Benjamin Letham (Facebook) – mit den Komponenten Trend, Saisonalität und Feiertage des Prophet-Modells, Analyst-in-the-Loop-Modeling und automatischer Prognose-Evaluation.
pubDate: 2022-03-14
updatedDate: 2023-01-11
categories:
  - ai
tags: [facebook, prophet, forecasting, timeseries, ar, ma, arima]
heroImage: /assets/img/posts/facebook-prophet/thumbnail.png
heroAlt: Titelkarte mit dem Schriftzug „Analysis of Timeseries forecasting with Facebook Prophet", den Logos von Facebook, Prophet und Meta sowie den Papierautoren Sean J. Taylor und Benjamin Letham
math: true
---

## Einleitung

Die Autoren beginnen mit der Einführung des Problems: Forecasting ist eine Data-Science-Aufgabe, die für viele Aktivitäten innerhalb einer Organisation zentral ist. Als Beispiele nennen sie Ressourcenmanagement und Ressourcenallokation. Außerdem nennen die Autoren die zwei Haupttechniken der Prognoseerstellung: automatisches statistisches Forecasting, das ohne tiefgehendes Verständnis der zugrunde liegenden Mathematik schwer zu justieren ist, und die Technik der Analysten, die sich auf die objektive Sicht eines Fachprofis zu einem gegebenen Problem stützen.

Das Paper kannst du als PDF von [hier](/assets/img/posts/facebook-prophet/paper.pdf) herunterladen.

Das Ergebnis: Die Nachfrage nach hochwertigen Prognosen übersteigt oft bei Weitem das Tempo, in dem sie erstellt werden.

Die Autoren führen eine dritte, eigenständige Art des Forecastings ein – ihrer Ansicht nach die realistischste. Diese dritte Art umfasst eine große Zahl an Prognosen, die erstellt werden und daher effiziente, automatische Mittel zu ihrer Bewertung und zum Vergleich erfordern. Der Hauptgrund: Angesichts der Fülle an Prognosen pro Zeiteinheit ist es entscheidend, Maschinenleistung auf ihre Bewertung zu konzentrieren, statt menschliche Ressourcen dafür einzusetzen.

## Merkmale von Business-Zeitreihen

Dieses Kapitel führt in die breite Palette von Business-Forecasting-Problemen ein und gibt dann konkret die Facebook-Zeitreihe für Facebook-Events als Beispiel. Anschließend wird das Konzept der Saisonalität eingeführt – wöchentlich, monatlich, jährlich. Saisonalität wird kurz als „zyklisch über einen gegebenen Zeitraum" beschrieben. Solche saisonalen Effekte entstehen natürlicherweise und sind in Zeitreihen menschlichen Handelns zu erwarten. Die Autoren betonen außerdem, dass reale Datensätze oft Ausreißer enthalten. Die folgende Abbildung zeigt, dass eine Zeitreihe mit einer vollautomatischen Methode zwar vernünftig, aber sehr schwer umzusetzen ist. In der Abbildung verwenden die Autoren 4 verschiedene Methoden zur Zeitreihenschätzung

![Anzahl der Events auf Facebook von 2013 bis 2016 mit Prognosen von vier automatisierten Methoden (auto.arima, ets, snaive und tbats), jeweils an drei Punkten der Historie erstellt und nach Wochentagen aufgeschlüsselt](/assets/img/posts/facebook-prophet/1.png)

und die Prognosen wurden an 3 Punkten der Historie erstellt, jeweils nur mit dem Teil der Zeitreihe bis zu diesem Zeitpunkt, um eine Prognose zu diesem Datum zu simulieren. Ihr Fazit: Die statistischen Methoden (wie ARIMA) erzeugten keine Prognosen, die den Merkmalen dieser Zeitreihen entsprechen.

Die Autoren zeigen weiter die Unfähigkeit standardmäßiger statistischer Modelle – hier ARIMA –, langfristige Saisonalität korrekt darzustellen. Das Hauptargument, warum dies ein großer Nachteil ist: Das Tunen der Hyperparameter dieser statistischen Modelle erfordert ein tiefes Verständnis der Mathematik hinter dem jeweiligen Modell. Wenn eine Prognose schlecht ist, möchten wir die Parameter der Methode auf das vorliegende Problem abstimmen können – doch das setzt ein gründliches Verständnis der zugrunde liegenden Zeitreihenmodelle voraus.

## Das Prophet-Prognosemodell

Der Hauptfokus dieses Modells liegt darauf, die typischen Merkmale von Business-Zeitreihen zu adressieren. Wichtig: Das Prophet-Prognosemodell ist so designed, dass es intuitive Parameter hat, die sich **ohne Kenntnis der Details** des zugrunde liegenden Modells anpassen lassen.

Das Prophet-Prognosemodell verwendet ein zerlegbares Zeitreihenmodell mit drei Hauptkomponenten: Trend, Saisonalität und Feiertage.

$$
y(t) = g(t) + s(t) + h(t) + \epsilon_t
$$

Dabei ist $g(t)$ die Trendfunktion, $s(t)$ die Saisonalitätsfunktion, $h(t)$ die Feiertagsfunktion und $\epsilon_t$ ein Fehlerterm. Die Trendfunktion modelliert nicht-periodische Änderungen des Zeitreihenwerts. Die Saisonalitätsfunktion modelliert periodische Änderungen – täglich, wöchentlich, monatlich, jährlich usw. Die Feiertagsfunktion repräsentiert die Effekte von Feiertagen, die in einem definierten Zeitraum potenziell unregelmäßig auftreten.

> Die Autoren nehmen an, dass der Fehlerterm normalverteilt ist.

Später vergleichen die Autoren dieses Modell mit dem Generalized Additive Model (GAM), einer Klasse von Regressionsmodellen mit potenziell nicht-linearen Glättern auf den Regressoren.

Die Autoren argumentieren, dass Saisonalität eine additive, sich mit der Zeit akkumulierende Komponente ist, und wählen daher denselben Ansatz wie Exponential Smoothing. Sie präzisieren außerdem, dass multiplikative Saisonalität – bei der der Saisonaleffekt ein Faktor ist, der mit dem Trendmodell multipliziert wird – durch eine Log-Transformation erreicht werden kann.

Anschließend nennen die Autoren die Vorteile von GAM: leicht zu zerlegen, bei Bedarf um neue Komponenten erweiterbar und schnell zu fitten – entweder mit „Backfitting" oder L-BFGS. Dem stellen sie ihre eigene Problemsicht gegenüber: Sie sehen Zeitreihen-Forecasting als Kurvenanpassungsaufgabe, die sich grundsätzlich von Zeitreihenmodellen unterscheidet, die die zeitliche Abhängigkeitsstruktur der Daten explizit berücksichtigen.

> Die Autoren geben an, dass sie bewusst auf einige Vorteile von GAM verzichten.

Dieser Trade-off bringt laut den Autoren folgende Vorteile:

- **Flexibilität**. Saisonalität mit mehreren Perioden lässt sich leicht abbilden, und der Analyst kann unterschiedliche Annahmen über Trends treffen.
- **Messungen müssen nicht regelmäßig verteilt sein**. Keine Interpolation fehlender Werte nötig.
- **Schnelles Fitten**.
- **Leicht interpretierbare Parameter**, die der Analyst ändern kann, um Annahmen in die Prognose einfließen zu lassen.

### Das Trendmodell g(t)

Die Autoren haben zwei Trendmodelle implementiert, die bestimmte Facebook-bezogene Anwendungen abdecken: **das nicht-lineare Sättigungswachstumsmodell** und **das stückweise lineare Modell**.

#### Nicht-lineares Sättigungswachstumsmodell

Die Hauptfrage, die dieses Modell beantworten kann: Wie ist die Population bisher gewachsen und wie wird sie voraussichtlich weiterwachsen? Die Autoren vergleichen das Wachstum von Facebook (gemessen an der Nutzerzahl) mit dem Populationswachstum in natürlichen Ökosystemen, wo nicht-lineares Wachstum eine Sättigungskapazität hat. Dieses Wachstum wird **üblicherweise** (aber nicht ausschließlich) mit einem logistischen Wachstumsmodell modelliert.

> Die Autoren nehmen für das Sättigungswachstumsmodell logistisches Wachstum an.

$$
g(t) = \frac{C}{1 + e^{-k(t - m)}}
$$

Dabei ist $C$ die Tragfähigkeit (carrying capacity), $k$ die Wachstumsrate und $m$ der Offset-Parameter.

Zwei wichtige Aspekte werden in dieser Gleichung **nicht** erfasst:

1. Die Tragfähigkeit $C$ ist **keine** Konstante

   a. Das gegebene Beispiel: Wenn die Zahl der Menschen mit Internetzugang steigt, steigt auch die Obergrenze dieser Wachstumsfunktion. Daher ist $C$ eine Funktion der Zeit $t \rightarrow C(t)$.

2. Die Wachstumsrate $k$ ist **keine** Konstante

   a. Das gegebene Beispiel: Die Änderungs-/Wachstumsrate kann je nach neuen Produktveröffentlichungen usw. variieren. Das Modell muss also eine variable Rate abbilden können, um historische Daten zu fitten. Gelöst wird dies durch Changepoints im Wachstumsmodell – explizit definierte Punkte, an denen sich die Wachstumsrate ändern darf.

Das stückweise logistische Modell wird dann zu:

$$
g(t) = \frac{C(t)}{1 + e^{-\left(k + \mathbf{a}(t)^{T}\boldsymbol{\delta}\right)\left(t - \left(m + \mathbf{a}(t)^{T}\boldsymbol{\gamma}\right)\right)}}
$$

wobei $\boldsymbol{\delta}$ die Ratenanpassung an den Changepoints ist und $\boldsymbol{\gamma}$ die Anpassung des Offsets (zur Stetigkeit).

Ein wichtiger Parametersatz dieses Modells ist die Tragfähigkeit zu verschiedenen Zeitpunkten. Die Autoren stellen fest: **„Analysten haben oft Einblick in Marktgrößen und können diese entsprechend setzen."**

#### Linearer Trend mit Changepoints

Für Prognoseprobleme ohne sättigendes Wachstum bietet eine stückweise konstante Wachstumsrate eine gute Lösung und gilt oft als nützliches Modell.

$$
g(t) = \left(k + \mathbf{a}(t)^{T}\boldsymbol{\delta}\right)t + \left(m + \mathbf{a}(t)^{T}\boldsymbol{\gamma}\right)
$$

#### Automatische Changepoint-Auswahl

Es gibt zwei Möglichkeiten, Changepoints zu setzen:

1. Direkt durch den Analysten an bestimmten Daten
2. Automatisch

Die automatische Auswahl gelingt durch einen sparsamen Prior auf die Ratenanpassung $\boldsymbol{\delta}$.

Dieser sparsame Prior hat die Form $\delta_j \sim \text{Laplace}(0, \tau)$; standardmäßig liegt die Changepoint-Anzahl bei einem pro Monat über mehrere Jahre Historie. Die Autoren stellen fest: **Der Parameter $\tau$ steuert direkt die Flexibilität des Modells bei der Änderung seiner Rate. Wichtig: Ein sparsamer Prior auf die Ratenanpassungen $\boldsymbol{\delta}$ hat keinen Einfluss auf die primäre Wachstumsrate $k$ – geht $\tau$ gegen 0, reduziert sich der Fit auf standardmäßiges (nicht stückweises) logistisches oder lineares Wachstum**.

#### Unsicherheit der Trendprognose

Wenn das Modell über die Historie hinaus extrapoliert wird, hat der Trend eine konstante Rate. Die Autoren schätzen die Unsicherheit des Prognosetrends, indem sie das generative Modell nach vorn fortsetzen: Zukünftige Changepoints werden so zufällig gezogen, dass ihre durchschnittliche Häufigkeit der in der History-DataFrame entspricht.

Die Autoren nehmen an, dass die Prognose dieselbe durchschnittliche Häufigkeit und Größe von Ratenänderungen wie die Historie aufweist. „Wir messen die Unsicherheit des Prognosetrends also unter der Annahme, dass die Zukunft dieselbe durchschnittliche Häufigkeit und Größe von Ratenänderungen zeigen wird wie die Historie."

### Saisonalität

Die Autoren nehmen an, dass Business-Zeitreihen wegen der dahinterstehenden menschlichen Verhaltensweisen oft Mehrperioden-Saisonalität aufweisen. Das führt sie zur Fourier-Reihe zur Modellierung dieser Saisonalitäten, da Fourier-Reihen eine Vielzahl von Funktionen zuverlässig approximieren. Das Saisonalitätsproblem wird damit zu einem einfachen Funktionsapproximationsproblem.

Die Autoren nehmen an, dass der Saisonalitäts-Prior einer Normalverteilung folgt – $\boldsymbol{\beta} \sim \text{Normal}(0, \sigma^2)$.

$$
s(t) = \sum_{n=1}^{N} \left( a_n \cos\left(\frac{2\pi n t}{P}\right) + b_n \sin\left(\frac{2\pi n t}{P}\right) \right)
$$

### Feiertage und Events

Feiertage und Events verursachen große, einigermaßen vorhersagbare Ausschläge in vielen Business-Zeitreihen und folgen oft keinem periodischen Muster – ihre Effekte lassen sich also nicht gut mit einem glatten Zyklus modellieren. Prophet erlaubt es dem Analysten, eine eigene Liste vergangener und zukünftiger Events anzugeben, identifiziert über den eindeutigen Namen des Events oder Feiertags. Diese Liste lässt sich leicht ins Modell aufnehmen, indem angenommen wird, dass die Feiertagseffekte unabhängig sind. Wie bei der Saisonalität hat auch der Feiertagsprior eine Normalverteilung – $\boldsymbol{\kappa} \sim \text{Normal}(0, \nu^2)$. Die Autoren schlagen außerdem vor, dass ein Fenstereffekt in dieser Situation vorteilhaft sein könnte – wegen des menschlichen Verhaltens vor und nach Feiertagen und anderen Events.

### Modell-Fitting

Prophet fittet die Modelldaten, indem es zunächst die Saisonalitäts- und Feiertagsfeatures jeder Beobachtung zu einer Matrix und die Changepoint-Indikatoren zu einer anderen Matrix zusammenfasst. So lässt sich das gesamte Modell in wenigen Codezeilen ausdrücken:

```c
model {
  // Priors
  k ~ normal(0, 5);
  m ~ normal(0, 5);
  epsilon ~ normal(0, 0.5);
  delta ~ double_exponential(0, tau);
  beta ~ normal(0, sigma);
  // Logistic likelihood
  y ~ normal(C ./ (1 + exp(-(k + A * delta) .* (t - (m + A * gamma)))) +
             X * beta, epsilon);
  // Linear likelihood
  y ~ normal((k + A * delta) .* t + (m + A * gamma) + X * beta, sigma);
}
```

Prophet nutzt STAN L-BFGS, um den Maximum-a-Posteriori-Schätzer zu finden; es kann aber auch eine vollständige posterior Inferenz durchführen, um die Unsicherheit der Modellparameter in die Prognoseunsicherheit einzubeziehen.

Die Autoren vergleichen die Ergebnisse auf den Originaldaten des Papers mit denen anderer Modelle und folgern: Die Prophet-Prognose erfasst sowohl die wöchentliche als auch die jährliche Saisonalität und reagiert – anders als das Basismodell – nicht über auf den Feiertagseinbruch im ersten Jahr.

### Analyst-in-the-Loop-Modeling

Die Autoren stellen fest, dass Analysten, die Prognosen erstellen, oft umfangreiches Domänenwissen über die zu prognostizierende Größe haben, aber begrenzte Statistikkenntnisse. In der Prophet-Modellspezifikation gibt es mehrere Stellen, an denen Analysten das Modell anpassen können, um ihre Expertise und externes Wissen einzubringen – ganz ohne Verständnis der zugrunde liegenden Statistik:

- Kapazitäten
- Changepoints
- Feiertage und Saisonalität
- Glättungsparameter

Die Autoren empfehlen: Wird der Modell-Fit über historischen Daten geplottet, erkennt man schnell, ob die automatische Changepoint-Auswahl welche übersehen hat. Der Parameter $\tau$ ist ein einzelner Regler für mehr oder weniger Trendklexibilität, und $\sigma$ ein Regler für die Stärke der Saisonalitätskomponente.

Die Autoren stellen fest: Linearer Trend, logistisches Wachstum, die Zeitskala der Saisonalität und Ausreißerzeiträume, die Anpassungen erfordern, lassen sich ohne Statistikexpertise bearbeiten – wichtige Wege für Analysten, ihre Einsichten und ihr Domänenwissen einzubringen.

Nachdem sie dargelegt haben, dass die Forecasting-Literatur üblicherweise zwischen statistischen Prognosen (auf historischen Daten gefittete Modelle) und judgmentalen Prognosen (von menschlichen Experten nach eigenem Prozess erstellt) unterscheidet, stellen die Autoren ihr Analyst-in-the-Loop-Modeling als alternativen Ansatz vor: Er versucht, die Vorteile statistischer und judgmentaler Prognosen zu verbinden, indem er den Einsatz der Analysten auf die Verbesserung des Modells konzentriert, statt Prognosen direkt durch einen unklaren Prozess zu erzeugen.

> Zum Zeitpunkt dieses (Paper-)Schreibens haben wir nur anekdotische empirische Evidenz für mögliche Genauigkeitsverbesserungen, aber wir freuen uns auf künftige Forschung, die bewerten kann, welche Verbesserungen Analysten in einem modellgestützten Setting erzielen können.

## Automatische Evaluation von Prognosen

In diesem Abschnitt skizzieren die Autoren ein Verfahren zur Automatisierung der Prognose-Performance-Evaluation: verschiedene Methoden vergleichen und Prognosen identifizieren, bei denen manuelle Intervention angebracht sein könnte. Der Abschnitt ist unabhängig von der verwendeten Forecasting-Methode und enthält Best Practices, die sie beim Ausliefern produktiver Business-Prognosen in einer Vielzahl von Anwendungen etabliert haben.

### Einsatz von Basislinien-Prognosen

Bei der Evaluation jeder Prognoseprozedur ist der Vergleich mit einer Reihe von Basislinien wichtig. Die Autoren bevorzugen einfache Prognosen, die starke Annahmen über den zugrunde liegenden Prozess treffen, in der Praxis aber vernünftige Ergebnisse liefern. Sie haben es als nützlich erwiesen, einfache Modelle (letzter Wert und Stichprobenmittel) ebenso zu vergleichen wie die automatisierten Prognoseverfahren.

### Prognosegenauigkeit modellieren

Prognosen werden über einen bestimmten Prognosehorizont erstellt, bezeichnet mit $H$. Dieser Horizont repräsentiert die Anzahl der Tage in der Zukunft, die den Analysten bei der Prognose interessieren. Für jede Prognose mit täglichen Beobachtungen erzeugen wir also bis zu $H$ Schätzungen zukünftiger Zustände, jede mit einem gewissen Fehler. Um Methoden zu vergleichen und Performance zu verfolgen, brauchen wir ein Prognoseziel. Das kann jede Metrik sein: MSE, RMSE, MAPE minimieren usw.

Um diese Genauigkeit und ihre Abhängigkeit von $h$ zu schätzen, ist es üblich, ein parametrisches Modell für den Fehlerterm anzugeben und seine Parameter aus Daten zu schätzen. Die Autoren geben ein Beispiel mit einem AR(1)-Modell als konkretes parametrisches Modell. Dann könnte man Erwartungen mit beliebigen Distanzfunktionen durch Simulation oder über einen analytischen Ausdruck für den Erwartungswert der Fehlersumme bilden. Leider, so die Autoren, liefern diese Ansätze nur dann korrekte Fehlerschätzungen, wenn das richtige Modell für den Prozess spezifiziert wurde – eine Bedingung, die in der Praxis kaum erfüllt ist.

Ein **nicht-parametrischer** Ansatz zur Schätzung erwarteter Fehler, der modellübergreifend anwendbar ist, kann vorgezogen werden. Das Verfahren ähnelt der Anwendung von Cross-Validation zur Schätzung des Out-of-Sample-Fehlers bei Modellen auf i.i.d.-Daten. Gegeben eine Menge historischer Prognosen fitten wir ein Modell des erwarteten Fehlers für verschiedene Prognosehorizonte $h$:

$$
\xi(h) = \mathbb{E}\left[\phi(T, h)\right]
$$

Die Autoren sagen, dieses Modell sollte flexibel sein, darf aber einfache Annahmen treffen. Erstens sollte die Funktion in $h$ lokal glatt sein, weil Fehler an aufeinanderfolgenden Tagen relativ ähnlich sein dürften. Zweitens kann man annehmen, dass die Funktion in $h$ schwach steigend ist – was jedoch nicht für alle Prognosemodelle gelten muss. In der Praxis verwenden sie lokale Regression oder Isotonische Regression als flexible nicht-parametrische Modelle der Fehlerkurven.

Um historische Prognosefehler zum Fitten dieses Modells zu erzeugen, nutzen sie ein Verfahren namens Simulated Historical Forecasts.

### Simulated Historical Forecasts (SHF)

Prophet verwendet Simulated Historical Forecasts (SHFs), indem es $K$ Prognosen an verschiedenen Cutoff-Punkten der Historie erzeugt – so gewählt, dass die Horizonte innerhalb der Historie liegen und der Gesamtfehler bewertet werden kann. Der Hauptvorteil weniger simulierter Zeitpunkte (die Rolling-Origin-Evaluation erzeugt eine Prognose pro Datum) ist, dass er Rechenleistung spart und gleichzeitig weniger korrelierte Genauigkeitsmessungen liefert.

SHFs simulieren die Fehler, die wir gemacht hätten, wenn wir diese Prognosemethode an diesen vergangenen Zeitpunkten angewendet hätten.

Bei der Verwendung der SHF-Methodik zur Evaluation und zum Vergleich von Prognoseansätzen sind zwei Hauptprobleme zu beachten.

Erstens: Je mehr simulierte Prognosen wir erstellen, desto stärker korrelieren ihre Fehlerschätzungen. Korrelierte Schätzungen führen zwar nicht zu Verzerrungen bei der Genauigkeitsschätzung, liefern aber weniger nützliche Information und verlangsamen die Evaluation.

Zweitens: Prognosemethoden können mit mehr Daten besser oder schlechter abschneiden. Eine längere Historie kann zu schlechteren Prognosen führen, wenn das Modell falsch spezifiziert ist und wir die Vergangenheit überanpassen – etwa bei Verwendung des Stichprobenmittels zur Prognose einer Zeitreihe mit Trend.

Selbst für eine einzelne Zeitreihe erfordern SHFs viele Prognosen; im großen Maßstab wollen wir möglicherweise viele verschiedene Metriken auf vielen Aggregationsebenen prognostizieren. SHFs lassen sich unabhängig auf getrennten Maschinen berechnen, sofern diese in denselben Datenspeicher schreiben können. Prophet speichert die Prognosen und zugehörigen Fehler je nach Verwendungszweck in Hive oder MySQL.

### Große Prognosefehler identifizieren

Wenn es zu viele Prognosen gibt, als dass Analysten jede manuell prüfen könnten, ist es wichtig, potenziell problematische Prognosen automatisch identifizieren zu können. Die automatische Identifikation schlechter Prognosen erlaubt es Analysten, ihre begrenzte Zeit bestmöglich zu nutzen und ihre Expertise zur Korrektur einzusetzen. SHFs lassen sich auf mehrere Arten nutzen, um wahrscheinliche Probleme zu erkennen.

Hat die Prognose große Fehler relativ zu den Basislinien, ist das Modell möglicherweise falsch spezifiziert. Analysten können Trendmodell oder Saisonalität anpassen.

Große Fehler aller Methoden an einem bestimmten Datum deuten auf Ausreißer hin. Analysten können diese identifizieren und entfernen.

Steigt der SHF-Fehler einer Methode von einem Cutoff zum nächsten stark an, könnte sich der Datengenerierungsprozess geändert haben. Das Hinzufügen von Changepoints oder die getrennte Modellierung verschiedener Phasen kann das Problem beheben.

Es gibt Pathologien, die sich nicht leicht korrigieren lassen, aber die meisten Probleme, denen die Autoren begegnet sind, lassen sich durch das Setzen von Changepoints und das Entfernen von Ausreißern beheben. Diese Probleme sind leicht zu erkennen und zu korrigieren, sobald die Prognose zur Prüfung markiert und visualisiert wurde.

## Fazit

Ein zentrales Thema von Forecasting at Scale ist, dass Analysten mit unterschiedlichsten Hintergründen mehr Prognosen erstellen müssen, als sie manuell schaffen.

Die erste Komponente des Prognosesystems ist das neue Modell, das die Autoren über viele Iterationen des Forecastings verschiedenster Daten bei Facebook entwickelt haben. Sie nutzen ein einfaches, modulares Regressionsmodell, das mit Standardparametern oft gut funktioniert und Analysten erlaubt, die für ihr Prognoseproblem relevanten Komponenten auszuwählen und bei Bedarf leicht anzupassen.

Die zweite Komponente ist ein System zum Messen und Verfolgen der Prognosegenauigkeit, das Prognosen zur manuellen Prüfung markiert, um Analysten bei schrittweisen Verbesserungen zu helfen. Diese Komponente ist entscheidend: Sie erlaubt es, zu erkennen, wann das Modell angepasst werden muss – oder wann ein völlig anderes Modell angebracht wäre.

Einfache, anpassbare Modelle und skalierbares Performance-Monitoring zusammen ermöglichen es einer großen Zahl von Analysten, eine große Zahl und Vielzahl von Zeitreihen zu prognostizieren – das, was die Autoren Forecasting at Scale nennen.

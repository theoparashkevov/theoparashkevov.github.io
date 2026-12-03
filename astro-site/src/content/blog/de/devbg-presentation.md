---
title: Vortrag bei DevBG
description: "Mein DevBG-Vortrag über die Vielseitigkeit von Python: Syntax und Features wie Context Manager und Decorator, objektorientierte Programmierung und Pythons Rolle im Machine Learning."
pubDate: 2023-09-19
updatedDate: 2023-09-19
categories:
  - python
  - ai
tags:
  - devbg
  - presentation
  - python
  - ai
  - ml
heroImage: /assets/img/posts/devbg-presentation/thumbnail.png
heroAlt: "DevBG-Titelfolie mit dem Titel „Exploring Python's Versatility: Syntax, Object-Oriented Programming, and Machine Learning Applications“ von Teo Parashkevov, mit seinem Porträt vor blauem Hintergrund"
math: false
---

## Einleitung

Dies ist ein Vortrag über die Vielseitigkeit von Python: Wir sezieren die Feinheiten der Syntax, tauchen in die objektorientierte Programmierung (OOP) ein und schließen mit Anwendungen im Machine Learning ab. Ich habe dieses Thema am 19. September 2023 online auf DevBG präsentiert, der größten IT-Jobbörse Bulgariens.

Die Präsentation kannst du als PDF von [hier](/assets/img/posts/devbg-presentation/presentation.pdf) herunterladen.

## Warum Python?

Python, eine allgegenwärtige Sprache in der Programmierwelt, überzeugt mit einer Reihe von Vorteilen gegenüber anderen Sprachen. Das robuste Ökosystem zusammen mit der intuitiven Syntax schafft ein Umfeld für reibungslose Entwicklung. Eines von Pythons herausragenden Merkmalen ist sein geschicktes Ressourcenmanagement, das die Effizienz bei der Speicherverwaltung erhöht und einen glatteren Workflow sicherstellt. Und obwohl Geschwindigkeit als potenzielles Manko wahrgenommen werden mag, zeigt Python im Vergleich mit seinen Pendants beachtliche Performance – und beweist so seine Relevanz in den unterschiedlichsten Domänen.

Pythons Reiz geht über reine Funktionalität hinaus; seine Stärken liegen in der Zugänglichkeit und einem Paradigma aus Einfachheit, Lesbarkeit und schneller Entwicklung. Anders als Sprachen mit esoterischer Syntax verzichtet Pythons Eleganz auf seltsame Klammern und nutzt allein Einrückung zur logischen Trennung. Diese Einfachheit, deutlich sichtbar bei der Dateiverarbeitung, steht in krassem Kontrast zur Wortfülle von C: Python braucht vier Zeilen, um eine Datei zu öffnen, C achtundzwanzig. Zugegeben, Letzteres gewährt mehr Kontrolle über Ressourcen – doch Pythons prägnante Syntax beschleunigt die Entwicklung, ohne Klarheit zu opfern.

Dynamische Typisierung und die inhärenten High-Level-Abstraktionen heben Python noch weiter. Gängige Operationen sind in intuitive Konstrukte gefasst, was Codeerstellung und Verständnis beschleunigt. Darüber hinaus sorgt Pythons plattformübergreifende Kompatibilität für Portabilität des Codes – eine wesentliche Eigenschaft in der heutigen vielfältigen Technologielandschaft.

Das expansive Python-Ökosystem, ein Markenzeichen seiner Stärke, umfasst Machine Learning, wissenschaftliche Frameworks, Webentwicklung und mehr. Seine Vielseitigkeit erstreckt sich weit und treibt Innovation in unzähligen Bereichen voran.

Ein Vergleich legt Pythons interpretierte Natur gegen C' kompilierte Architektur offen. Das Aufsummieren von 450 Millionen Zahlen in einer Schleife illustriert diese Divergenz eindrücklich: Das kompilierte C erledigt die Aufgabe rund 40-mal schneller als Python – doch Pythons interpretierte Natur steht für Flexibilität und schnelles Prototyping und verdeutlicht den Trade-off zwischen Performance und Entwicklungsgeschwindigkeit.

```python
import sys
NUMBER = int(sys.argv[1])
s = 0
for i in range(NUMBER):
    s += 1
```

![Terminalausgabe von „time python comparison_p.py 450000000" mit einer realen Laufzeit von etwa 37,04 Sekunden](/assets/img/posts/devbg-presentation/1.png)

```c
#include <stdio.h>
#include <stdlib.h>
int main(int argc, char **argv) {
    int NUMBER, i, s;
    NUMBER = atoi(argv[1]);
    for (s = i = 0; i < NUMBER; ++i) {
        s += 1;
    }
    return 0;
}
```

![Terminal kompiliert comparison_c.c mit gcc und führt „time ./c_exec 450000000" aus, mit einer realen Laufzeit von etwa 0,95 Sekunden](/assets/img/posts/devbg-presentation/2.png)

## Syntax und Features

Pythons Syntax ist ein Gewebe aus Eleganz und Funktionalität, geschmückt mit mächtigen Features wie Context Managern und Decorators.

### Context Manager

Im Kern von Pythons Ressourcenmanagement stehen die Context Manager. Diese Konstrukte, meist mit der „with"-Anweisung verwendet, kapseln das Anfordern und Freigeben von Ressourcen innerhalb eines bestimmten Scopes. Ihr Hauptvorteil: Sie stellen sicher, dass Ressourcen aufgeräumt und korrekt behandelt werden – selbst bei Exceptions oder Fehlern. Bei Dateioperationen etwa schließt ein Context Manager wie die „open"-Funktion die Datei automatisch beim Verlassen des Kontexts. Das mindert das Risiko von Ressourcenlecks und erhöht die Zuverlässigkeit des Codes, sodass Entwickler sich auf die Logik statt auf kompliziertes Ressourcenmanagement konzentrieren können.

### Decorators

Decorators sind ein ebenso überzeugendes Feature und erhöhen die Flexibilität und Erweiterbarkeit von Funktionen und Methoden. Diese Konstrukte ermöglichen es, das Verhalten von Funktionen zu verändern, ohne ihre ursprüngliche Struktur anzupassen. Durch das Einwickeln von Funktionen in andere Funktionen lassen sich Funktionalitäten wie Logging, Authentifizierung oder Caching hinzufügen. Das fördert Wiederverwendbarkeit und vereinfacht die Umsetzung von Querschnittsthemen. Decorators sind ein Beleg für Pythons Unterstützung von Higher-Order-Funktionen und Metaprogrammierung und begünstigen sauberere, modularere Codebasen.

![Python-Code für simple_decorator_4_1, einen parametrisierten Decorator, dessen Wrapper die Decorator- und Funktionsargumente ausgibt, die umschlossene Funktion aufruft und deren Ergebnis zurückgibt](/assets/img/posts/devbg-presentation/3.jpeg)

![Python-Code für simple_decorator_4_2, einen zweiten parametrisierten Decorator mit derselben Struktur, der seine eigenen Argumente ausgibt, bevor er die umschlossene Funktion aufruft](/assets/img/posts/devbg-presentation/4.jpeg)

![Python-Code, der @simple_decorator_4_2 und @simple_decorator_4_1, jeweils mit zwei String-Argumenten, auf simple_add_function_4 stapelt, die a + b zurückgibt](/assets/img/posts/devbg-presentation/5.jpeg)

![Python-Funktion example_4, die simple_add_function_4 mit 10 und 20 aufruft – zuerst mit positionalen, dann mit Keyword-Argumenten – und die Ergebnisse ausgibt](/assets/img/posts/devbg-presentation/6.jpeg)

![Konsolenausgabe von Beispiel 4: Der äußere Decorator 4_2 läuft vor dem inneren 4_1, mit den positionalen und Keyword-Argumenten, die jeder Wrapper erhält, und einem Endergebnis von 30 in beiden Fällen](/assets/img/posts/devbg-presentation/7.png)

## Objektorientierte Programmierung

Im Bereich der objektorientierten Programmierung mit Python bildet das komplexe Zusammenspiel von Klassen, Kapselung, Polymorphie und Vererbung das Fundament für robustes Softwaredesign.

### Klassen und Abstraktionen

Python unterstützt normale und abstrakte Klassen und bietet so eine vielseitige Leinwand für die Strukturierung von Code. Diese Klassen dienen als Baupläne für Objekte und kapseln Attribute und Verhalten. Interfaces, in Python zwar nicht strikt erzwungen, ermöglichen es, Verträge zu definieren, an die Klassen sich halten können – das fördert Modularität und schafft eine konsistente Struktur in größeren Codebasen.

### Kapselung, Polymorphie und Vererbung

Kapselung, ein Grundpfeiler der OOP, schützt Daten innerhalb von Klassen, wahrt deren Integrität und reduziert Komplexität. Polymorphie, ermöglicht durch Pythons dynamische Typisierung, erlaubt Objekten, je nach Kontext unterschiedliche Verhaltensweisen zu zeigen – für flexible und erweiterbare Codes. Und Pythons Unterstützung für Mehrfachvererbung, wenn auch umstritten, bietet einen Mechanismus, um Funktionalitäten aus verschiedenen Klassen zu kombinieren: ein mächtiges, aber nuanciertes Werkzeug, das umsichtigen Einsatz verlangt.

### Dataclasses

Die Einführung der Dataclasses war ein großer Schritt zur Vereinfachung strukturierter Daten. Diese Klassen, mit Python 3.7 eingeführt, straffen das Definieren von Klassen, die primär Daten halten sollen. Mit minimalem Boilerplate erhöhen Dataclasses Lesbarkeit und Wartbarkeit – genau das, was Entwickler heute von prägnanten, ausdrucksstarken Konstrukten erwarten.

## Machine Learning

Pythons durchdringender Einfluss im Machine Learning belegt seine Anpassungsfähigkeit und Skalierbarkeit über Domänen hinweg.

### Keras und TensorFlow

Die Kombination aus Keras und TensorFlow verkörpert die Spitze des Deep Learning. Keras, bekannt für seine nutzerfreundliche Oberfläche, dient als High-Level-API für neuronale Netze, während TensorFlow mit seinem robusten Ökosystem und seiner Recheneffizienz das komplexe Maschinerie tiefer neuronaler Netze trägt. Zusammen demokratisieren sie die Erstellung komplexer Modelle und beschleunigen die Innovationsgeschwindigkeit in der Künstlichen Intelligenz.

### Scikit-learn

Scikit-learn, eine grundlegende Bibliothek in Python, demokratisiert Machine Learning mit einer Fülle von Algorithmen und Werkzeugen. Seine Einfachheit macht komplexe ML-Aufgaben einem breiteren Publikum zugänglich. Von Klassifikation und Regression über Clustering bis zur Dimensionsreduktion: Scikit-learns umfassende Suite stärkt Forschende und Praktiker in den verschiedensten Bereichen.

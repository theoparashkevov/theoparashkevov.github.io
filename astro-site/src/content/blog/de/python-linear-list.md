---
title: Datenstrukturen – Lineare Listen in Python
description: Eine Einführung in lineare Listen in Python – sequenzielle Listen (Arrays) im Vergleich mit verknüpften Listen, Herleitung der durchschnittlichen Kosten von Insert- und Delete-Operationen sowie Implementierung von Listen-Einfügung, -Löschung und Polynomaddition.
pubDate: 2018-04-18
updatedDate: 2018-05-20
categories:
  - python
tags:
  - data structures
  - python
author: Teo Parashkevov
heroImage: /assets/img/posts/linear-list-python/thumbnail.png
heroAlt: 'Titelkarte mit dem Schriftzug „Data Structures Linear List" vor dunklem Tastatur-Hintergrund, mit einer Kette von Listenknoten, beschriftet mit DATA und durch rote Pfeile verbunden'
math: true
---

```python
from random import randint
import sys
import numpy as np
import time 
import pandas as pd
```

## Definition

Eine lineare Liste kann als Datenstruktur definiert werden, die Elemente sequenziell speichert, wobei jedes Element mit seinem Vorgänger und Nachfolger verknüpft ist. Die Elemente einer linearen Liste werden geordnet zugegriffen, typischerweise vom ersten bis zum letzten Element, und bilden eine lineare Beziehung. Diese Listenart erlaubt effizientes Einfügen und Löschen am Anfang oder Ende der Liste, aber weniger effiziente Operationen beim Zugriff auf oder Ändern von Elementen in der Mitte.

## Verwendung

Die Verwendung linearer Listen als Datenstruktur umfasst aufgrund ihrer sequenziellen Organisation verschiedenste Anwendungen. Bemerkenswerte Verwendungen sind:

1. **Datenspeicherung und -abruf**: Lineare Listen bieten einen unkomplizierten Weg, Daten geordnet zu speichern und abzurufen – etwa eine Liste von Studentendatensätzen oder Verkaufstransaktionen.
2. **Queue-Implementierung**: Eine lineare Liste kann als Queue genutzt werden, bei der Elemente am Ende hinzugefügt und am Anfang entfernt werden. Das ist besonders nützlich bei First-In-First-Out-Verarbeitung (FIFO), etwa bei Job-Scheduling oder Message-Queuing.
3. **Stack-Implementierung**: Eine lineare Liste kann auch als Stack dienen, bei dem Elemente am selben Ende hinzugefügt und entfernt werden. Stacks werden häufig in Algorithmen, der Auswertung von Ausdrücken und der Ausführung rekursiver Funktionen verwendet.
4. **Dynamische Speicherallokation**: Lineare Listen, insbesondere verknüpfte Listen, bieten einen effektiven Weg, zur Laufzeit Speicher für Elemente dynamisch zuzuweisen. Das ermöglicht effizientes Speichermanagement, besonders wenn die Elementzahl unbekannt ist oder häufig wechselt.
5. **Iterative Verarbeitung**: Lineare Listen ermöglichen die iterative Verarbeitung von Daten, da sie sequenziell von einem Element zum nächsten durchlaufen werden können. Das macht sie ideal für Algorithmen mit sequenziellem Zugriff wie Suchen, Sortieren und Filtern.

Diese Verwendungen unterstreichen die Vielseitigkeit und Praxistauglichkeit linearer Listen als Datenstruktur – ein fundamentaler Baustein vieler Softwaresysteme und Anwendungen.

## Sequenzielle Liste (Array/List in Python)

### Definition

Eine sequenzielle Liste ist eine Datenstruktur, die ein Array als Speichermedium nutzt. Sie zeichnet sich durch einen zusammenhängenden Speicherblock aus, in dem Elemente sequenziell gespeichert werden. Jedes Element kann direkt über einen Index angesprochen werden, was effizienten wahlfreien Zugriff ermöglicht.

In einer sequenziellen Liste ist die Array-Größe meist bei der Erstellung festgelegt – die Elementzahl kann die allozierte Kapazität nicht überschreiten. Muss die Liste mehr Elemente aufnehmen, kann eine Vergrößerung des zugrunde liegenden Arrays nötig werden, was eine teure Operation sein kann.

Die sequenzielle Liste bietet effiziente Zugriffs-, Einfüge- und Löschoperationen an beiden Enden, aber das Ändern oder Umordnen von Elementen in der Mitte kann das Verschieben vieler Elemente erfordern und ist damit weniger effizient.

Insgesamt ist die sequenzielle Liste eine wichtige Datenstruktur mit vorhersehbarem Speicherverbrauch und schnellen Zugriffszeiten – geeignet für Szenarien mit häufigem wahlfreiem Zugriff und relativ stabiler Elementzahl.

### ACN (Average Comparing Number)

$$
\begin{aligned}
    ACN = \sum_{i=1}^n p_{i}c_{i}
\end{aligned}
$$

wobei $p_{i}$ die Wahrscheinlichkeit und $c_{i}$ die Kosten sind.

### AMN (Average Moving Number)

Beim **Einfügen**:

$$
\begin{aligned}
    AMN_{insert} &= \frac{1}{n+1} \sum_{i=1}^n (n-i) \\
        &= \frac{1}{n+1} (n+\dots+1+0) \\
        &= \frac{1}{n+1} \frac{n(n+1)}{2} \\
        &= \frac{n}{2}
\end{aligned}
$$

Beim **Löschen**:

$$
\begin{aligned}
    AMN_{delete} &= \frac{1}{n} \sum_{i=1}^n (n-i) \\
        &= \frac{1}{n}((n-1)+\dots+1+0) \\
        &= \frac{1}{n}\frac{(n-1)n}{2} \\
        &= \frac{n-1}{2}
\end{aligned}
$$

### Vorteile sequenzieller Listen (Arrays):

1. **Zugriff in konstanter Zeit**: Elemente sind über ihren Index in konstanter Zeit erreichbar – effizienter Abruf.
2. **Effizienter Speicherzugriff**: Elemente liegen zusammenhängend im Speicher, was effizientes Durchlaufen und Cache-Nutzung ermöglicht.
3. **Einfache Implementierung**: Die Struktur ist unkompliziert und leicht zu verstehen und umzusetzen.
4. **Wahlfreier Zugriff**: Elemente können wahlfrei angesprochen werden – schneller Abruf bestimmter Elemente.

### Nachteile sequenzieller Listen (Arrays):

1. **Feste Größe**: Die Größe wird bei der Erstellung festgelegt und kann nicht dynamisch geändert werden. Das schränkt die Flexibilität ein, wenn die Elementzahl wachsen oder schrumpfen soll.
2. **Speicher-Overhead**: Es wird Speicher für eine feste Elementzahl allokiert – unabhängig von der tatsächlich gespeicherten Menge. Bei wenigen Elementen kann Speicher verschwendet werden.
3. **Teures Vergrößern**: Eine Größenänderung erfordert ein neues Array und das Kopieren der Elemente – zeit- und ressourcenintensiv.
4. **Einfügen und Löschen**: Das Einfügen oder Löschen in der Mitte erfordert das Verschieben nachfolgender Elemente – ineffizient.
5. **Homogene Speicherung**: Arrays sind homogen und können nur Elemente desselben Typs speichern. Das schränkt den Einsatz bei unterschiedlichen Datentypen ein.

### Vorteile sequenzieller Listen:

1. **Zugriff in konstanter Zeit**
2. **Effizienter Speicherzugriff**
3. **Einfache Implementierung**
4. **Wahlfreier Zugriff**

### Nachteile sequenzieller Listen:

1. **Feste Größe**
2. **Speicher-Overhead**
3. **Teures Vergrößern**
4. **Ineffizientes Einfügen und Löschen**
5. **Homogene Speicherung**

```python
class SequentialList(list):
    pass

def create_sequential_list(size):
    tmp_sq_list = SequentialList()

    for i in range(size):
        tmp_sq_list.append(randint(1, 100))

    return tmp_sq_list
```

```python
sequential_list = create_sequential_list(10)
print(sequential_list)


# Because Python List does not store elements sequentially, here you cannot see a real example of a sequential list. 
# In theory, the address of the first element is the starting point of the array - array[0] is located @ FFF123456.
# Each element is of the same type, which implies that each element is of the same size. If the size of the element is 4 Bytes,
# this means that accessing the 3rd element (i.e. index 2) will be located at:
# [Address of element 0] + [index of element]*[size of element]
# FFF123456 + 2*4 
# FFF123456 + 8   = FFF12345E



#for idx, element in enumerate(sequential_list):
#    id_current_elmnt = id(element)
#    id_next_elmnt = id(sequential_list[idx + 1]) if idx < len(sequential_list) - 1 else 0
#  
#    print(f'Value [{element}] \t Address: [{id_current_elmnt}] \t Displacement [{id_next_elmnt - id_current_elmnt}]')
```

```text
[15, 5, 71, 82, 4, 38, 83, 39, 26, 93]
```

## Verknüpfte Liste

![Einfach verknüpfte Liste aus sechs Knoten (Node 0 bis Node 5) mit den Werten 3, 16, 7, 21, 5 und 631, jeder Knoten zeigt mit einem roten Pfeil auf den nächsten](/assets/img/posts/linear-list-python/1.png)

### Definition

Eine verknüpfte Liste kann als Teilmenge einer linearen Liste definiert werden, die aus Knoten besteht, wobei jeder Knoten einen Wert und einen Zeiger auf den nächsten Knoten in der Sequenz enthält. Anders als andere lineare Listenstrukturen wie Arrays benötigt eine verknüpfte Liste keine zusammenhängende Speicherallokation. Stattdessen wird jeder Knoten dynamisch allokiert und über Zeiger verbunden – das bietet Flexibilität beim Einfügen, Löschen und Umordnen von Elementen. So lassen sich Elemente in der Mitte der Liste effizient manipulieren, allerdings auf Kosten langsameren wahlfreien Zugriffs im Vergleich zu Arrays.

![Drei verknüpfte Knoten (Werte 3, 16 und 7), abgebildet auf verstreute, nicht zusammenhängende Speicherstellen in einem Speicherblock von #000000 bis #FFFFFF, mit freiem Platz dazwischen und Zeigern, die jeden gespeicherten Knoten mit dem nächsten verbinden](/assets/img/posts/linear-list-python/2.png)

### Vorteile verknüpfter Listen:

1. **Dynamische Größe**: Verknüpfte Listen wachsen und schrumpfen dynamisch mit der Elementzahl – flexibel.
2. **Effizientes Einfügen und Löschen**: Das Einfügen oder Löschen ist effizient, da nur wenige Zeiger aktualisiert werden müssen statt Elemente zu verschieben.
3. **Speichereffizienz**: Speicher kann Stück für Stück allokiert werden, wenn Elemente hinzukommen – kein fester Block wie bei Arrays nötig.
4. **Leicht zu ändern**: Verknüpfte Listen lassen sich leicht durch Ändern der Verknüpfungen zwischen Knoten modifizieren – ideal für dynamische Datenstrukturen.
5. **Unterstützt verschiedene Datentypen**: Anders als Arrays können verknüpfte Listen Elemente verschiedener Datentypen speichern.

### Nachteile verknüpfter Listen:

1. **Langsame Zugriffszeit**: Der Zugriff auf Elemente ist langsamer als bei Arrays, da jedes Element vom Anfang an durchlaufen werden muss, um eine bestimmte Position zu erreichen.
2. **Extra Speicher-Overhead**: Zusätzlicher Speicher wird für die Verknüpfungen zwischen den Knoten benötigt – bei kleinen Datenmengen ineffizient.
3. **Nur sequenzieller Zugriff**: Verknüpfte Listen sind für sequenziellen Zugriff ausgelegt; wahlfreier Zugriff oder effizientes Suchen ist zeitaufwendig.
4. **Cache-unfreundlich**: Wegen der verstreuten Knoten im Speicher profitieren sie nicht von der Cache-Lokalität – insgesamt langsamere Performance.
5. **Komplexere Implementierung**: Die Implementierung ist komplexer als bei Arrays – mit dynamischer Speicherallokation und dem Pflegen korrekter Verknüpfungen zwischen Knoten.

Vorteile verknüpfter Listen:

1. **Dynamische Größe**
2. **Effizientes Einfügen und Löschen**
3. **Speichereffizienz**
4. **Leicht zu ändern**
5. **Unterstützt verschiedene Datentypen**

Nachteile verknüpfter Listen:

1. **Langsame Zugriffszeit**
2. **Extra Speicher-Overhead**
3. **Nur sequenzieller Zugriff**
4. **Cache-unfreundlich**
5. **Komplexere Implementierung**

### Beispiel (verknüpfte Liste)

```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next_node = None

    def __next__(self):
        return self.next_node

    def __str__(self):
        return '[' + str(self.data) + ']'

    def iterate_print_data(self):
        tmp_node = self
        while tmp_node is not None:
            if tmp_node.next_node is not None:
                print(tmp_node, end=' -> ')
            else:
                print(tmp_node)
                
            tmp_node = next(tmp_node)
            
    def iterate_print_address(self):
        tmp_node = self
        while tmp_node is not None:
            if tmp_node.next_node is not None:
                print('[' + str(id(tmp_node)) + ']', end=' -> ')
            else:
                print('[' + str(id(tmp_node)) + ']')
                
            tmp_node = next(tmp_node)

def create_linked_list(size):
    head  = Node('Head')
    tail  = Node('Tail')

    last_node = None
    for i in range(size):
        created_node = Node(randint(1, 100))
        if i == 0:
            # Set Head
            head.next_node = created_node
        else:
            last_node.next_node = created_node
        last_node = created_node
    # set Tail
    last_node.next_node = tail

    return head

def get_size_of_linked_list(head_node:Node)->int:
    size = 0
    tmp_node = head_node
    while tmp_node is not None:
        tmp_node = tmp_node.next_node
        size +=1
    return size
```

```python
# Example usage:
head_node = create_linked_list(10)
head_node.iterate_print_data()
```

```text
[Head] -> [63] -> [46] -> [15] -> [17] -> [3] -> [9] -> [81] -> [44] -> [55] -> [94] -> [Tail]
```

#### Einfügeoperation

![Einfügeoperation, Schritt 1: eine verknüpfte Liste der Knoten 0 bis 4 mit den Werten 3, 16, 7, 5 und 631 sowie ein separater neuer Knoten mit Wert 21, der als Node 3 eingefügt werden soll](/assets/img/posts/linear-list-python/3.png)

![Einfügeoperation, Schritt 2: der neue Knoten mit Wert 21 zeigt auf den Knoten mit Wert 5, während Node 2 noch auf denselben Knoten zeigt](/assets/img/posts/linear-list-python/4.png)

![Einfügeoperation, Schritt 3: der Zeiger von Node 2 auf den Knoten mit Wert 5 wird entfernt](/assets/img/posts/linear-list-python/5.png)

![Einfügeoperation, Schritt 4: Node 2 zeigt nun auf den neuen Node 3 mit Wert 21, der auf den Knoten mit Wert 5 zeigt – die Liste hat sechs Knoten](/assets/img/posts/linear-list-python/6.png)

Das Einfügen in eine verknüpfte Liste kann in drei Situationen auftreten:

Einfügen am **Anfang** (nach dem Head-Knoten): Der neue Knoten wird direkt nach dem Head-Knoten eingefügt und wird zum neuen ersten Knoten der Liste. Schritte:

- Erstelle einen neuen Knoten mit dem gewünschten Wert.
- Setze den Next-Zeiger des neuen Knotens auf den Knoten, der aktuell dem Head-Knoten folgt.
- Setze den Next-Zeiger des Head-Knotens auf den neuen Knoten.
- Passe bei Bedarf den Tail-Knoten-Zeiger an.

Einfügen an der **i-ten Position**: Der neue Knoten wird an der i-ten Position eingefügt, wobei der Head-Knoten als erste Position zählt. Schritte:

- Durchlaufe die Liste ab dem Head-Knoten bis zum (i-1)-ten Knoten.
- Erstelle einen neuen Knoten mit dem gewünschten Wert.
- Setze den Next-Zeiger des neuen Knotens auf den Knoten an der i-ten Position.
- Setze den Next-Zeiger des (i-1)-ten Knotens auf den neuen Knoten.
- Passe bei Bedarf den Tail-Knoten-Zeiger an.

Einfügen am **Ende** (vor dem Tail-Knoten): Der neue Knoten wird direkt vor dem Tail-Knoten eingefügt und wird zum neuen letzten Knoten der Liste. Schritte:

- Durchlaufe die Liste ab dem Head-Knoten bis zum aktuellen Tail-Knoten.
- Erstelle einen neuen Knoten mit dem gewünschten Wert.
- Setze den Next-Zeiger des neuen Knotens auf den aktuellen Tail-Knoten.
- Setze den Next-Zeiger des vorherigen Knotens (Vorgänger des Tail-Knotens) auf den neuen Knoten.
- Aktualisiere den Tail-Knoten-Zeiger auf den neuen Knoten.

Hinweis: Grenzfälle sind wichtig zu behandeln – etwa leere Listen oder Einfügen jenseits der aktuellen Listenlänge.

##### Am Anfang einfügen

1. Erstelle einen neuen Knoten mit dem gewünschten Wert.
2. Setze den Next-Zeiger des neuen Knotens auf den Knoten, der aktuell dem Head-Knoten folgt.
3. Setze den Next-Zeiger des Head-Knotens auf den neuen Knoten.
4. Passe bei Bedarf den Tail-Knoten-Zeiger an.

```python
# Create a random Linked List
head_node = create_linked_list(10)
print('Created Linked List')
head_node.iterate_print_data()

# Create new Node
new_node = Node(randint(1, 100))
print('The new node is ', new_node)

# Insert new_node at the beginning 
new_node.next_node = head_node.next_node
head_node.next_node = new_node

# Print Linked List
head_node.iterate_print_data()
```

```text
Created Linked List
[Head] -> [45] -> [59] -> [66] -> [33] -> [33] -> [1] -> [12] -> [79] -> [23] -> [30] -> [Tail]
The new node is  [15]
[Head] -> [15] -> [45] -> [59] -> [66] -> [33] -> [33] -> [1] -> [12] -> [79] -> [23] -> [30] -> [Tail]
```

##### An der i-ten Position einfügen

1. Durchlaufe die Liste ab dem Head-Knoten bis zum (i-1)-ten Knoten.
2. Erstelle einen neuen Knoten mit dem gewünschten Wert.
3. Setze den Next-Zeiger des neuen Knotens auf den Knoten an der i-ten Position.
4. Setze den Next-Zeiger des (i-1)-ten Knotens auf den neuen Knoten.
5. Passe bei Bedarf den Tail-Knoten-Zeiger an.

```python
# Create a random Linked List
head_node = create_linked_list(10)
print('Created Linked List')
head_node.iterate_print_data()

# Create new Node
new_node = Node(randint(1, 100))
print('The new node is ', new_node)

# Insert new_node at the i-th position
i_th_position = 5
tmp_node = head_node
for i in range(i_th_position - 1):
    tmp_node = tmp_node.next_node
    
new_node.next_node = tmp_node.next_node
tmp_node.next_node = new_node

# Print Linked List
print(f'Insert at {i_th_position}-th position')
head_node.iterate_print_data()
```

```text
Created Linked List
[Head] -> [2] -> [46] -> [60] -> [41] -> [25] -> [27] -> [14] -> [67] -> [73] -> [73] -> [Tail]
The new node is  [4]
Insert at 5-th position
[Head] -> [2] -> [46] -> [60] -> [41] -> [4] -> [25] -> [27] -> [14] -> [67] -> [73] -> [73] -> [Tail]
```

##### Am Ende einfügen

1. Durchlaufe die Liste ab dem Head-Knoten bis zum aktuellen Tail-Knoten.
2. Erstelle einen neuen Knoten mit dem gewünschten Wert.
3. Setze den Next-Zeiger des neuen Knotens auf den aktuellen Tail-Knoten.
4. Setze den Next-Zeiger des vorherigen Knotens (Vorgänger des Tail-Knotens) auf den neuen Knoten.
5. Aktualisiere den Tail-Knoten-Zeiger auf den neuen Knoten.

```python
# Create a random Linked List
head_node = create_linked_list(10)
print('Created Linked List')
head_node.iterate_print_data()

# Create new Node
new_node = Node(randint(1, 100))
print('The new node is ', new_node)

# Insert new_node at the end position
tmp_node = head_node
tmp_next_node = tmp_node.next_node
while tmp_next_node.next_node is not None:
    tmp_node = tmp_next_node
    tmp_next_node = tmp_next_node.next_node
    
new_node.next_node = tmp_node.next_node
tmp_node.next_node = new_node

# Print Linked List
print(f'Insert at the end position')
head_node.iterate_print_data()
```

```text
Created Linked List
[Head] -> [91] -> [1] -> [30] -> [10] -> [44] -> [79] -> [4] -> [79] -> [33] -> [14] -> [Tail]
The new node is  [24]
Insert at the end position
[Head] -> [91] -> [1] -> [30] -> [10] -> [44] -> [79] -> [4] -> [79] -> [33] -> [14] -> [24] -> [Tail]
```

##### Durchschnittliche Zeit

```python
def insert_new_node(head_node:Node, idx:int):
    if idx < 0:
        return None

    new_node = Node(randint(1, 100))
    # print('The new node is ', new_node)

    size_of_linked_list = get_size_of_linked_list(head_node)
    # print(f'Size of Linked List: [{size_of_linked_list}]')
    
    if idx == 0:
        # Insert new_node at the beginning
        new_node.next_node = head_node.next_node
        head_node.next_node = new_node
    elif idx < size_of_linked_list:
        # Insert new_node at the i-th position
        tmp_node = head_node
        for i in range(idx - 1):
            tmp_node = tmp_node.next_node
            
        new_node.next_node = tmp_node.next_node
        tmp_node.next_node = new_node
    else:
        # Insert new_node at the end position
        tmp_node = head_node
        tmp_next_node = tmp_node.next_node
        while tmp_next_node.next_node is not None:
            tmp_node = tmp_next_node
            tmp_next_node = tmp_next_node.next_node
            
        new_node.next_node = tmp_node.next_node
        tmp_node.next_node = new_node
```

```python
def time_insert(number_of_iterations:int = 1_000_000, position:str = 'beginning', print_output = False):
    timed_results = []
    size_of_linked_list = 1_000
    
    for i in range(0, number_of_iterations):
        print_percent = number_of_iterations / 10
        if (i % print_percent == 0) and print_output:
            print(f'[{i/10} %] ', end=' ') 
            
        # Create a linked list of random size [1, 1_000]
        head:Node = create_linked_list(randint(1,size_of_linked_list))

        if position == 'beginning':
            idx = 0
        elif position == 'middle':
            idx = randint(1, size_of_linked_list - 1)
        elif position == 'end':
            idx = size_of_linked_list + 1
        
        # Time [start]
        start_time = time.time()
        # Perform insert
        insert_new_node(head, idx)
        # Time [end]
        end_time = time.time()
    
        # Append to list
        delta_t = end_time - start_time
        timed_results.append(delta_t)

    final_avg = sum(timed_results)/len(timed_results)

    if print_output:
        print('\nFinished Timing', end='\n')
        print(final_avg)
    return final_avg
```

```python
bgn_avg_time = time_insert(number_of_iterations=1_000, position='beginning')
print('\n\n[Beginning]\n', bgn_avg_time)


middle_avg_time = time_insert(number_of_iterations=1_000, position='middle')
print('\n\n[i-th index],\n', middle_avg_time)

end_avg_time = time_insert(number_of_iterations=1_000, position='end')
print('\n\n[End]\n', end_avg_time)
```

```text
[Beginning]
 3.9842844009399414e-05


[i-th index],
 5.733442306518555e-05


[End]
 7.230186462402343e-05
```

#### Löschoperation

![Löschoperation, Schritt 1: eine verknüpfte Liste aus sechs Knoten, in der Node 3 mit Wert 21 zum Löschen markiert ist](/assets/img/posts/linear-list-python/7.png)

![Löschoperation, Schritt 2: Node 2 wird auf Node 4 umgeleitet und umgeht Node 3, der weiterhin auf Node 4 zeigt](/assets/img/posts/linear-list-python/8.png)

![Löschoperation, Schritt 3: Node 3 ist entfernt, und die Liste führt von Node 2 direkt zu Node 4](/assets/img/posts/linear-list-python/9.png)

Das Löschen in einer verknüpften Liste kann in drei Situationen auftreten:

Den **ersten** Knoten löschen: Wir aktualisieren einfach den Head-Zeiger, sodass er den ersten Knoten überspringt und ihn effektiv aus der Liste entfernt. Dann geben wir den für den ersten Knoten allokierten Speicher frei, um Speicherlecks zu vermeiden.

- Setze den Kopf der Liste auf den nächsten Knoten.
- Gib den Speicher des Knotens frei, der zuvor der erste Knoten war.

Den **i-ten** Knoten löschen: Um den i-ten Knoten zu löschen, durchlaufen wir zunächst die Liste bis zum (i-1)-ten Knoten. Dann aktualisieren wir dessen Next-Zeiger, sodass er den i-ten Knoten überspringt und direkt auf den (i+1)-ten Knoten zeigt. Zum Schluss geben wir den Speicher des i-ten Knotens frei.

- Durchlaufe die Liste, um den (i-1)-ten Knoten zu finden.
- Aktualisiere den Next-Zeiger des (i-1)-ten Knotens, sodass er den i-ten Knoten überspringt und auf den (i+1)-ten zeigt.
- Gib den Speicher des i-ten Knotens frei.

Den **letzten** Knoten löschen: Hier müssen wir die Liste bis zum vorletzten Knoten durchlaufen. Dann setzen wir dessen Next-Zeiger auf NULL und entfernen so jede Referenz auf den letzten Knoten. Zum Schluss geben wir dessen Speicher frei, um Speicherlecks zu vermeiden.

- Durchlaufe die Liste, um den vorletzten Knoten zu finden (den (n-1)-ten Knoten, wobei n die Gesamtzahl der Knoten ist).
- Setze den Next-Zeiger des vorletzten Knotens auf NULL.
- Gib den Speicher des letzten Knotens frei.

Diese Schritte und Beschreibungen illustrieren die Operationen zum Löschen eines Knotens aus einer verknüpften Liste in verschiedenen Szenarien.

##### Den ersten Knoten löschen

1. Setze den Kopf der Liste auf den nächsten Knoten.
2. Gib den Speicher des Knotens frei, der zuvor der erste Knoten war.

```python
# Create a random Linked List
head_node = create_linked_list(10)
print('Created Linked List')
head_node.iterate_print_data()

# Delete the 1st node
tmp_node = head_node.next_node
head_node.next_node = tmp_node.next_node
print(f'Deleting {tmp_node}')
del tmp_node


# Print Linked List
head_node.iterate_print_data()
```

```text
Created Linked List
[Head] -> [85] -> [13] -> [37] -> [13] -> [21] -> [83] -> [25] -> [77] -> [53] -> [55] -> [Tail]
Deleting [85]
[Head] -> [13] -> [37] -> [13] -> [21] -> [83] -> [25] -> [77] -> [53] -> [55] -> [Tail]
```

##### Den i-ten Knoten löschen

1. Durchlaufe die Liste, um den (i-1)-ten Knoten zu finden.
2. Aktualisiere den Next-Zeiger des (i-1)-ten Knotens, sodass er den i-ten Knoten überspringt und auf den (i+1)-ten zeigt.
3. Gib den Speicher des i-ten Knotens frei.

```python
# Create a random Linked List
head_node = create_linked_list(10)
print('Created Linked List')
head_node.iterate_print_data()

# Delete the i-th node
i_th_position = 5
tmp_node  = head_node.next_node
prev_node = None
for i in range(i_th_position - 1):
    prev_node = tmp_node
    tmp_node = tmp_node.next_node

prev_node.next_node = tmp_node.next_node
print(f'Deleting {tmp_node}')
del tmp_node


# Print Linked List
head_node.iterate_print_data()
```

```text
Created Linked List
[Head] -> [2] -> [92] -> [53] -> [52] -> [36] -> [10] -> [96] -> [51] -> [92] -> [3] -> [Tail]
Deleting [36]
[Head] -> [2] -> [92] -> [53] -> [52] -> [10] -> [96] -> [51] -> [92] -> [3] -> [Tail]
```

##### Den letzten Knoten löschen

1. Durchlaufe die Liste, um den vorletzten Knoten zu finden (den (n-1)-ten Knoten, wobei n die Gesamtzahl der Knoten ist).
2. Setze den Next-Zeiger des vorletzten Knotens auf NULL.
3. Gib den Speicher des letzten Knotens frei.

```python
# Create a random Linked List
head_node = create_linked_list(10)
print('Created Linked List')
head_node.iterate_print_data()

# Delete the i-th node
tmp_node  = head_node.next_node
prev_node = None
while tmp_node.next_node.next_node is not None:
    prev_node = tmp_node
    tmp_node  = tmp_node.next_node

prev_node.next_node = tmp_node.next_node
print(f'Deleting {tmp_node}')
del tmp_node


# Print Linked List
head_node.iterate_print_data()
```

```text
Created Linked List
[Head] -> [39] -> [50] -> [30] -> [9] -> [71] -> [19] -> [66] -> [46] -> [8] -> [93] -> [Tail]
Deleting [93]
[Head] -> [39] -> [50] -> [30] -> [9] -> [71] -> [19] -> [66] -> [46] -> [8] -> [Tail]
```

```python
def delete_node(head_node:Node, idx:int):
    if idx < 0:
        return None

    size_of_linked_list = get_size_of_linked_list(head_node)
    # print(f'Size of Linked List: [{size_of_linked_list}]')
    
    if idx == 0:
        # Delete node from beginning
        tmp_node = head_node.next_node
        head_node.next_node = tmp_node.next_node
        del tmp_node
    elif idx < size_of_linked_list:
        # Delete node from the i-th position
        tmp_node  = head_node.next_node
        prev_node = tmp_node
        for i in range(idx - 1):
            prev_node = tmp_node
            tmp_node  = tmp_node.next_node
        prev_node.next_node = tmp_node.next_node
        del tmp_node
    else:
        # Delete node from end
        tmp_node  = head_node.next_node
        prev_node = tmp_node
        while tmp_node.next_node.next_node is not None:
            prev_node = tmp_node
            tmp_node  = tmp_node.next_node
        prev_node.next_node = tmp_node.next_node
        del tmp_node
```

```python
def time_delete(number_of_iterations:int = 1_000_000, position:str = 'beginning', print_output = False):
    timed_results = []
    size_of_linked_list = 1_000
    
    for i in range(0, number_of_iterations):
        print_percent = number_of_iterations / 10
        if (i % print_percent == 0) and print_output: 
            print(f'[{i/10} %] ', end=' ') 
            
        # Create a linked list of random size [1, 1_000]
        head:Node = create_linked_list(randint(1,size_of_linked_list))

        if position == 'beginning':
            idx = 0
        elif position == 'middle':
            idx = randint(1, size_of_linked_list - 1 )
        elif position == 'end':
            idx = size_of_linked_list + 1
        
        # Time [start]
        start_time = time.time()
        # Perform insert
        delete_node(head, idx)
        # Time [end]
        end_time = time.time()
    
        # Append to list
        delta_t = end_time - start_time
        timed_results.append(delta_t)

    final_avg = sum(timed_results)/len(timed_results)
    if print_output:
        print('\nFinished Timing', end='\n')
        print(final_avg)
    return final_avg
```

```python

bgn_avg_time = time_delete(number_of_iterations=1_000, position='beginning')
print('\n\n[Beginning]\n', bgn_avg_time)


middle_avg_time = time_delete(number_of_iterations=1_000, position='middle')
print('\n\n[i-th index],\n', middle_avg_time)

end_avg_time = time_delete(number_of_iterations=1_000, position='end')
print('\n\n[End]\n', end_avg_time)
```

```text
[Beginning]
 3.8056135177612305e-05


[i-th index],
 6.313323974609375e-05


[End]
 7.75747299194336e-05
```

```python
insert_time_dictionary = {
    'iterations':[],
    'beginning': [],
    'middle': [],
    'end':[]
}

for iterations in range(10, 1_000_000, 10):
    if iterations % 1_000 == 0:
        print('.', end=' ')
    bgn_avg_t = time_insert(number_of_iterations=iterations, position='beginning')
    mdl_avg_t = time_insert(number_of_iterations=iterations, position='middle')
    end_avg_t = time_insert(number_of_iterations=iterations, position='end')

    insert_time_dictionary['iterations'].append(iterations)
    insert_time_dictionary['beginning'].append(bgn_avg_t)
    insert_time_dictionary['middle'].append(mdl_avg_t)
    insert_time_dictionary['end'].append(end_avg_t)

insert_operation_df = pd.DataFrame(insert_time_dictionary)
insert_operation_df.head(10)
insert_operation_df.to_csv('insert_operation_timed.csv')
```

### Anwendungen

#### Ausdrucksparser

```python
# Declare Nodes
expression_head  = Node('Head')
expression_tail  = Node('Tail')
e_node_1         = Node((2, 0))   # 2
e_node_2         = Node((5, 1))   # 5x
e_node_3         = Node((13, 2))  # 13x^2
e_node_4         = Node((97, 3))  # 97x^3
e_node_5         = Node((8, 4))   # 8x^4
e_node_6         = Node((23, 5))  # 23x^5

# Assign pointers
expression_head.next_node = e_node_1
e_node_1.next_node = e_node_2
e_node_2.next_node = e_node_3
e_node_3.next_node = e_node_4
e_node_4.next_node = e_node_5
e_node_5.next_node = e_node_6
e_node_6.next_node = expression_tail

# Print expression
expression_head.iterate_print_data()
```

```text
[Head] -> [(2, 0)] -> [(5, 1)] -> [(13, 2)] -> [(97, 3)] -> [(8, 4)] -> [(23, 5)] -> [Tail]
```

#### Ausdrucksaddition

![Addition zweier Polynome, gespeichert als verknüpfte Listen von (Koeffizient, Exponent)-Knoten: (7,2), (2,4), (6,5) plus (2,2), (6,3), (7,4) ergibt (9,2), (6,3), (9,4), (6,5); jeder Knoten repräsentiert einen Term C mal x hoch e](/assets/img/posts/linear-list-python/10.png)

```python
def expression_create_linked_list(size_of_list, size_of_coef, size_of_exp):
    if size_of_exp <= size_of_list:
        raise Exception('(size_of_exp) must be greater than (size_of_list)')
        
    expression_head  = Node('Head')
    expression_tail  = Node('Tail')

    tmp_exponent  = 1 
    last_exponent = tmp_exponent
    
    for i in range(0, size_of_list):
        _exp_upper_limit = (i+1)*int(size_of_exp/size_of_list)
        # Create coeficient and exponent 
        _coef  = randint(1, size_of_coef)
        _exp   = randint(tmp_exponent+1, _exp_upper_limit)
        _node  = Node((_coef, _exp))

        # Assign Node
        if expression_head.next_node is None:
            expression_head.next_node = _node
        else:
            tmp_node = expression_head.next_node
            while tmp_node.next_node is not None:
                tmp_node = tmp_node.next_node
            tmp_node.next_node = _node
                
        tmp_exponent  = _exp
        
    # Assign Tail
    tmp_node = expression_head.next_node
    while tmp_node.next_node is not None:
        tmp_node = tmp_node.next_node
    tmp_node.next_node = expression_tail

    return expression_head
```

```python
def expression_add_two_expressions(expression_1, expression_2):
    sum_expression_head      = Node('Head')
    sum_expression_last_node = sum_expression_head
    sum_expression_tail      = Node('Tail')

    tmp_node_exp_1 = expression_1.next_node if 'Head' in str(expression_1) else expression_1
    tmp_node_exp_2 = expression_2.next_node if 'Head' in str(expression_2) else expression_2

    while (tmp_node_exp_1 is not None) and (tmp_node_exp_2 is not None):

        if ('Tail' in str(tmp_node_exp_1)) and ('Tail' in str(tmp_node_exp_2)):
            break

        # 
        if ('Tail' in str(tmp_node_exp_1)) or (tmp_node_exp_1 is None):
            # add current expression_2
            _tmp_node = deepcopy(tmp_node_exp_2)
            _tmp_node.next_node = None
            sum_expression_last_node.next_node = _tmp_node
            sum_expression_last_node = sum_expression_last_node.next_node
            
            # move expression_2
            tmp_node_exp_2 = tmp_node_exp_2.next_node
            
            continue

        # 
        if ('Tail' in str(tmp_node_exp_2)) or (tmp_node_exp_2 is None):
            # add current expression_1
            _tmp_node = deepcopy(tmp_node_exp_1)
            _tmp_node.next_node = None
            sum_expression_last_node.next_node = _tmp_node
            sum_expression_last_node = sum_expression_last_node.next_node
            
            # move expression_1
            tmp_node_exp_1 = tmp_node_exp_1.next_node
            
            continue
        
        _coef_1 = tmp_node_exp_1.data[0]
        _exp_1  = tmp_node_exp_1.data[1]
        _coef_2 = tmp_node_exp_2.data[0]
        _exp_2  = tmp_node_exp_2.data[1]

        if _exp_1 == _exp_2:
            # print('Adding: ', tmp_node_exp_1, tmp_node_exp_2)
            # create new node
            _data = (_coef_1+_coef_2, _exp_1)
            tmp_sum_expression_node  = Node(_data)
            tmp_sum_expression_node.next_node = None

            # add to sum_expression
            sum_expression_last_node.next_node = tmp_sum_expression_node
            sum_expression_last_node = sum_expression_last_node.next_node

            # move expression_1 and expression_2
            tmp_node_exp_1 = tmp_node_exp_1.next_node
            tmp_node_exp_2 = tmp_node_exp_2.next_node

            continue
        elif _exp_1 < _exp_2:
            # print(tmp_node_exp_2, f' has an exponent of {_exp_2}, which is greater than {_exp_1}',  tmp_node_exp_1)
            
            # add current expression_1
            _tmp_node = deepcopy(tmp_node_exp_1)
            _tmp_node.next_node = None
            sum_expression_last_node.next_node = _tmp_node
            sum_expression_last_node = sum_expression_last_node.next_node
            
            # move expression_1
            tmp_node_exp_1 = tmp_node_exp_1.next_node
            
            continue
        elif _exp_1 > _exp_2:
            # print(tmp_node_exp_1, f' has an exponent of {_exp_1}, which is greater than {_exp_2}',  tmp_node_exp_2)

            # add current expression_2
            _tmp_node = deepcopy(tmp_node_exp_2)
            _tmp_node.next_node = None
            sum_expression_last_node.next_node = _tmp_node
            sum_expression_last_node = sum_expression_last_node.next_node
            
            # move expression_2
            tmp_node_exp_2 = tmp_node_exp_2.next_node         
            
            continue
        else:
            pass

    sum_expression_last_node.next_node = sum_expression_tail
    
    return sum_expression_head
```

```python
expression_head_1 = expression_create_linked_list(5, 10, 10)
expression_head_2 = expression_create_linked_list(5, 10, 10)

expression_head_1.iterate_print_data()

print()
expression_head_2.iterate_print_data()

print()
sum_of_expressions_head = expression_add_two_expressions(expression_head_1, expression_head_2)
sum_of_expressions_head.iterate_print_data()
```

```text
[Head] -> [(7, 2)] -> [(2, 4)] -> [(6, 5)] -> [(10, 8)] -> [(4, 10)] -> [Tail]

[Head] -> [(2, 2)] -> [(6, 3)] -> [(7, 4)] -> [(7, 7)] -> [(9, 10)] -> [Tail]

[Head] -> [(9, 2)] -> [(6, 3)] -> [(9, 4)] -> [(6, 5)] -> [(7, 7)] -> [(10, 8)] -> [(13, 10)] -> [Tail]
```

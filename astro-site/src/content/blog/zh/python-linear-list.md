---
title: 数据结构——Python 中的线性表
description: Python 线性表入门：对比顺序表（数组）与链表，推导插入和删除操作的平均代价，并实现链表插入、删除与多项式加法。
pubDate: 2018-04-18
updatedDate: 2018-05-20
categories:
  - python
tags:
  - data structures
  - python
author: Teo Parashkevov
heroImage: /assets/img/posts/linear-list-python/thumbnail.png
heroAlt: '标题卡片写着“Data Structures Linear List”，深色键盘背景上有由红色箭头连接的、标着 DATA 的链表节点链'
math: true
---

```python
from random import randint
import sys
import numpy as np
import time 
import pandas as pd
```

## 定义

线性表可以定义为一种以顺序方式存储元素的数据结构，其中每个元素与其前驱和后继元素相连。线性表中的元素以有序方式访问，通常从第一个元素到最后一个元素，形成线性关系。这种类型的表在表头或表尾支持高效的元素插入和删除操作，但访问或修改中间元素的效率较低。

## 用途

线性表作为一种数据结构，由于其顺序组织方式，涵盖了各种应用。线性表的一些显著用途包括：

1. **数据存储与检索**：线性表提供了一种以有序方式存储和检索数据的直接方法。例如，学生记录列表或销售交易记录都可以用线性表高效管理。
2. **队列实现**：线性表可用于实现队列数据结构——元素从尾部加入、从头部移除。这在需要先进先出（FIFO）处理的场景中特别有用，如作业调度或消息队列。
3. **栈实现**：线性表也可用于实现栈数据结构——元素从同一端加入和移除。栈常用于算法问题、表达式求值和递归函数执行。
4. **动态内存分配**：线性表（尤其是链表）提供了一种在运行时动态为元素分配内存的有效方式。这允许高效管理内存资源，特别是当元素数量未知或频繁变化时。
5. **迭代处理**：线性表支持数据的迭代处理，因为它们可以从一个元素顺序遍历到另一个元素。这使它们非常适合需要顺序访问的算法，如搜索、排序和过滤操作。

这些用途凸显了线性表作为数据结构的通用性和实用性，使其成为许多软件系统和应用的基本构建块。

## 顺序表（Python 中的数组/列表）

### 定义

顺序表是一种使用数组作为存储手段的数据结构。其特征是内存中一块连续的区域，元素按顺序存储在其中。顺序表中的每个元素都可以通过索引直接访问，从而实现高效的随机访问。

在顺序表中，数组大小通常在创建时固定，这意味着表中的元素数量不能超过分配的容量。如果表需要容纳更多元素，可能需要调整底层数组的大小，这可能是一个昂贵的操作。

顺序表在表的两端提供高效的访问、插入和删除操作，但修改或重排中间元素可能涉及移动大量元素，效率较低。

总体而言，顺序表是一种重要的数据结构，提供可预测的内存使用和快速的访问时间，适用于需要频繁随机访问且元素数量相对稳定（不常变化）的场景。

### ACN（平均比较次数）

$$
\begin{aligned}
    ACN = \sum_{i=1}^n p_{i}c_{i}
\end{aligned}
$$

其中 $p_{i}$ 是概率，$c_{i}$ 是代价。

### AMN（平均移动次数）

**插入**时：

$$
\begin{aligned}
    AMN_{insert} &= \frac{1}{n+1} \sum_{i=1}^n (n-i) \\
        &= \frac{1}{n+1} (n+\dots+1+0) \\
        &= \frac{1}{n+1} \frac{n(n+1)}{2} \\
        &= \frac{n}{2}
\end{aligned}
$$

**删除**时：

$$
\begin{aligned}
    AMN_{delete} &= \frac{1}{n} \sum_{i=1}^n (n-i) \\
        &= \frac{1}{n}((n-1)+\dots+1+0) \\
        &= \frac{1}{n}\frac{(n-1)n}{2} \\
        &= \frac{n-1}{2}
\end{aligned}
$$

### 顺序表（数组）的优点：

1. **常数时间访问**：元素可以通过索引在常数时间内访问，检索高效。
2. **高效的内存访问**：顺序表在内存中连续存储元素，便于高效遍历和缓存利用。
3. **实现简单**：顺序表结构直接，易于理解和实现。
4. **随机访问**：元素可以随机访问，快速检索特定元素。

### 顺序表（数组）的缺点：

1. **固定大小**：数组在创建时确定固定大小，无法动态改变。当元素数量需要增长或缩减时，这会限制灵活性。
2. **内存开销**：顺序表为固定数量的元素分配内存，无论实际存储多少元素。因此，如果数组只有少量元素，可能有内存浪费。
3. **扩容代价高**：如果需要改变大小，调整数组需要创建新数组并复制元素，耗时且耗费资源。
4. **插入和删除**：在数组中间插入或删除元素需要移动后续元素，操作低效。
5. **同构存储**：数组是同构的，只能存储相同类型的元素。这限制了它在需要不同数据类型的场景中的使用。

### 顺序表的优点：

1. **常数时间访问**
2. **高效的内存访问**
3. **实现简单**
4. **随机访问**

### 顺序表的缺点：

1. **固定大小**
2. **内存开销**
3. **扩容代价高**
4. **插入和删除低效**
5. **同构存储**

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

## 链表

![六个节点的单链表（Node 0 到 Node 5），保存值 3、16、7、21、5 和 631，每个节点用红色箭头指向下一个节点](/assets/img/posts/linear-list-python/1.png)

### 定义

链表可以定义为线性表的一个子类，由节点组成，每个节点保存一个值和一个指向下一个节点的指针。与数组等其他线性表结构不同，链表不需要连续的内存分配。链表中的每个节点都是动态分配的，并通过指针连接，从而在元素的插入、删除和重排操作中提供灵活性。这使得高效操作链表中间的元素成为可能，代价是与数组相比随机访问更慢。

![三个链表节点（值 3、16 和 7）映射到内存块（范围 #000000 到 #FFFFFF）中分散、不连续的位置，节点之间有空闲空间，指针将每个已存节点链接到下一个](/assets/img/posts/linear-list-python/2.png)

### 链表的优点：

1. **动态大小**：链表可以根据元素数量动态增长和收缩，提供灵活性。
2. **高效的插入和删除**：链表中插入或删除元素很高效，因为只需更新少数指针，而不需要移动元素。
3. **内存效率**：链表可以在添加元素时逐块分配内存，而不像数组那样需要固定大小的块，从而高效利用内存。
4. **易于修改**：链表可以通过改变节点间的链接轻松修改，适合动态数据结构。
5. **支持不同数据类型**：与数组不同，链表可以存储不同类型的元素，更加灵活。

### 链表的缺点：

1. **访问时间慢**：与数组相比，访问链表中元素更慢，因为必须从头开始遍历才能到达特定位置。
2. **额外的内存开销**：链表需要额外内存来存储连接节点的链接，处理少量数据时可能低效。
3. **只能顺序访问**：链表为顺序访问而设计，随机访问或高效查找很耗时。
4. **缓存不友好**：由于链表节点在内存中分散，无法受益于缓存局部性，整体性能较慢。
5. **实现更复杂**：与数组相比，链表的实现更复杂，涉及动态内存分配和维护节点间的正确链接。

链表的优点：

1. **动态大小**
2. **高效的插入和删除**
3. **内存效率**
4. **易于修改**
5. **支持不同数据类型**

链表的缺点：

1. **访问时间慢**
2. **额外的内存开销**
3. **只能顺序访问**
4. **缓存不友好**
5. **实现更复杂**

### 示例（链表）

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

#### 插入操作

![插入操作第 1 步：节点 0 到 4、值为 3、16、7、5、631 的链表，以及一个单独的、值为 21 的新节点，准备作为 Node 3 插入](/assets/img/posts/linear-list-python/3.png)

![插入操作第 2 步：值为 21 的新节点指向值为 5 的节点，而 Node 2 仍指向同一个节点](/assets/img/posts/linear-list-python/4.png)

![插入操作第 3 步：从 Node 2 指向值为 5 的节点的指针被移除](/assets/img/posts/linear-list-python/5.png)

![插入操作第 4 步：Node 2 现在指向新的 Node 3（值 21），后者指向值为 5 的节点，链表变为六个节点](/assets/img/posts/linear-list-python/6.png)

链表中的插入操作可能发生在三种情形：

在**开头**插入（头节点之后）：新节点插入到头节点之后，成为链表新的第一个节点。步骤：

- 用所需的值创建一个新节点。
- 将新节点的 next 指针指向当前位于头节点之后的节点。
- 将头节点的 next 指针指向新节点。
- 必要时调整尾节点指针。

在**第 i 个位置**插入：新节点插入到链表的第 i 个位置（头节点算作第一个位置）。步骤：

- 从头节点开始遍历链表，到达第 (i-1) 个节点。
- 用所需的值创建一个新节点。
- 将新节点的 next 指针指向当前位于第 i 个位置的节点。
- 将第 (i-1) 个节点的 next 指针指向新节点。
- 必要时调整尾节点指针。

在**末尾**插入（尾节点之前）：新节点插入到尾节点之前，成为链表新的最后一个节点。步骤：

- 从头节点开始遍历链表，直到到达当前尾节点。
- 用所需的值创建一个新节点。
- 将新节点的 next 指针指向当前尾节点。
- 将前一个节点（尾节点的前驱）的 next 指针指向新节点。
- 更新尾节点指针，使其指向新节点。

注意：处理边界情况很重要，例如空表或插入位置超出链表当前长度。

##### 在开头插入

1. 用所需的值创建一个新节点。
2. 将新节点的 next 指针指向当前位于头节点之后的节点。
3. 将头节点的 next 指针指向新节点。
4. 必要时调整尾节点指针。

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

##### 在第 i 个位置插入

1. 从头节点开始遍历链表，到达第 (i-1) 个节点。
2. 用所需的值创建一个新节点。
3. 将新节点的 next 指针指向当前位于第 i 个位置的节点。
4. 将第 (i-1) 个节点的 next 指针指向新节点。
5. 必要时调整尾节点指针。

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

##### 在末尾插入

1. 从头节点开始遍历链表，直到到达当前尾节点。
2. 用所需的值创建一个新节点。
3. 将新节点的 next 指针指向当前尾节点。
4. 将前一个节点（尾节点的前驱）的 next 指针指向新节点。
5. 更新尾节点指针，使其指向新节点。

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

##### 平均时间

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

#### 删除操作

![删除操作第 1 步：一个六节点链表，其中值为 21 的 Node 3 被标记为待删除](/assets/img/posts/linear-list-python/7.png)

![删除操作第 2 步：Node 2 被重新指向 Node 4，绕过 Node 3，而 Node 3 仍指向 Node 4](/assets/img/posts/linear-list-python/8.png)

![删除操作第 3 步：Node 3 被移除，链表从 Node 2 直接连到 Node 4](/assets/img/posts/linear-list-python/9.png)

链表中的删除操作可能发生在三种情形：

删除**第一个**节点：只需更新头指针跳过第一个节点，将其从链表中移除。然后释放为第一个节点分配的内存，防止内存泄漏。

- 将链表的头指向下一节点。
- 释放最初为第一个节点的内存。

删除**第 i 个**节点：先遍历链表到达第 (i-1) 个节点，然后更新其 next 指针跳过第 i 个节点、直接指向第 (i+1) 个节点，从而绕过要删除的节点。最后释放为第 i 个节点分配的内存。

- 遍历链表找到第 (i-1) 个节点。
- 更新第 (i-1) 个节点的 next 指针，跳过第 i 个节点并指向第 (i+1) 个节点。
- 释放第 i 个节点的内存。

删除**最后一个**节点：需要遍历链表直到倒数第二个节点，然后将其 next 指针置为 NULL，移除对最后一个节点的引用。最后释放为最后一个节点分配的内存，防止内存泄漏。

- 遍历链表找到倒数第二个节点（即第 (n-1) 个节点，n 为节点总数）。
- 将倒数第二个节点的 next 指针置为 NULL。
- 释放最后一个节点的内存。

这些步骤和说明展示了在不同场景下从链表中删除节点所涉及的操作。

##### 删除第一个节点

1. 将链表的头指向下一节点。
2. 释放最初为第一个节点的内存。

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

##### 删除第 i 个节点

1. 遍历链表找到第 (i-1) 个节点。
2. 更新第 (i-1) 个节点的 next 指针，跳过第 i 个节点并指向第 (i+1) 个节点。
3. 释放第 i 个节点的内存。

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

##### 删除最后一个节点

1. 遍历链表找到倒数第二个节点（即第 (n-1) 个节点，n 为节点总数）。
2. 将倒数第二个节点的 next 指针置为 NULL。
3. 释放最后一个节点的内存。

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

### 应用

#### 表达式解析器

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

#### 表达式加法

![两个以 (系数, 指数) 节点链表存储的多项式相加：(7,2)、(2,4)、(6,5) 加上 (2,2)、(6,3)、(7,4) 得到 (9,2)、(6,3)、(9,4)、(6,5)；每个节点表示 C 乘以 x 的 e 次方的一项](/assets/img/posts/linear-list-python/10.png)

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

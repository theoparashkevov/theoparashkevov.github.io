---
title: DevBG 演讲
description: "我在 DevBG 上关于 Python 多才多艺的演讲：语法与上下文管理器、装饰器等特性，面向对象编程，以及 Python 在机器学习中的作用。"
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
heroAlt: "DevBG 标题页，写着“Exploring Python's Versatility: Syntax, Object-Oriented Programming, and Machine Learning Applications”，演讲者 Teo Parashkevov，蓝色背景上附其肖像"
math: false
---

## 引言

这是一场全面探索 Python 多才多艺的演讲：剖析其语法细节，深入面向对象编程（OOP），最后落脚于它在机器学习领域的应用。2023 年 9 月 19 日，我在保加利亚最大的 IT 招聘平台 DevBG 上在线分享了这个主题。

您可以从[这里](/assets/img/posts/devbg-presentation/presentation.pdf)下载 PDF 版演讲稿。

## 为什么是 Python？

Python 是编程领域无处不在的语言，它相对于其他语言的诸多优势令我们着迷。其强大的生态系统与直观的语法相结合，营造了顺畅开发的良好环境。Python 的特色之一在于其出色的资源管理能力，提升了内存分配的处理效率，确保了更流畅的工作流。此外，尽管速度可能被视为潜在短板，但 Python 与同类语言相比展现出了可圈可点的性能，证明了它在各个领域的价值。

Python 的魅力不止于功能；它的价值在于易用性，体现了简单、可读、快速开发的范式。与背负晦涩语法的语言不同，Python 的优雅之处在于摒弃了奇怪的花括号，仅依靠缩进来划分逻辑。这种简洁性在文件处理上体现得淋漓尽致，与 C 的冗长形成鲜明对比：Python 打开一个文件只需四行，而 C 需要二十八行。诚然，后者提供了对资源的更强控制，但 Python 简洁的语法在不牺牲清晰度的前提下加快了开发速度。

Python 固有的动态类型和高层抽象更让它锦上添花。常见操作被封装在直观的构造中，加快了代码的编写与理解。此外，Python 的跨平台兼容性带来了代码的可移植性，这在当今多元化的技术环境中是至关重要的特质。

庞大的 Python 生态系统是其能力的标志，涵盖机器学习、科学计算框架、Web 开发等等。它的多才多艺惠及方方面面，推动着无数领域的创新。

一项对比分析揭示了 Python 的解释型本质与 C 的编译型架构之间的差异。对 4.5 亿个数字循环求和就鲜明地展示了这种分歧：编译型的 C 执行这项任务比 Python 快约 40 倍，但 Python 的解释型本质体现了灵活性与快速原型的便捷，凸显了性能与开发敏捷性之间的权衡。

```python
import sys
NUMBER = int(sys.argv[1])
s = 0
for i in range(NUMBER):
    s += 1
```

![终端输出 "time python comparison_p.py 450000000"，显示实际运行时间约为 37.04 秒](/assets/img/posts/devbg-presentation/1.png)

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

![终端用 gcc 编译 comparison_c.c 并运行 "time ./c_exec 450000000"，显示实际运行时间约为 0.95 秒](/assets/img/posts/devbg-presentation/2.png)

## 语法与特性

Python 的语法是优雅与功能的织锦，点缀着上下文管理器和装饰器等强大特性。

### 上下文管理器

Python 资源管理的核心在于上下文管理器。这些构造通常与 "with" 语句搭配使用，在特定作用域内封装资源的获取与释放。它们的主要优势在于：即使在发生异常或错误的情况下，也能确保资源清理和妥善处理。例如，在处理文件操作时，像 "open" 函数这样的上下文管理器会在退出上下文时自动关闭文件。这降低了资源泄漏的风险，增强了代码的可靠性，让开发者专注于逻辑而非繁琐的资源管理。

### 装饰器

装饰器是另一个同样引人注目的特性，它增强了函数或方法的灵活性与可扩展性。这些构造让开发者能够在不改变函数原有结构的情况下修改其行为。通过在函数外层包裹其他函数，装饰器可以添加日志、认证或缓存等功能。这促进了代码复用，并简化了横切关注点的实现。装饰器印证了 Python 对高阶函数和元编程的支持，有助于构建更整洁、更模块化的代码库。

![simple_decorator_4_1 的 Python 代码：一个带参数的装饰器，其包装函数打印装饰器参数与函数参数，调用被包装函数并返回其结果](/assets/img/posts/devbg-presentation/3.jpeg)

![simple_decorator_4_2 的 Python 代码：第二个带参数的装饰器，结构相同，在调用被包装函数前打印自己的参数](/assets/img/posts/devbg-presentation/4.jpeg)

![Python 代码：在返回 a + b 的 simple_add_function_4 上叠加 @simple_decorator_4_2 与 @simple_decorator_4_1，各带两个字符串参数](/assets/img/posts/devbg-presentation/5.jpeg)

![Python 函数 example_4 的代码：先用位置参数、再用关键字参数调用 simple_add_function_4(10, 20)，并打印结果](/assets/img/posts/devbg-presentation/6.jpeg)

![示例 4 的控制台输出：外层 4_2 装饰器先于内层 4_1 装饰器运行，显示各包装函数收到的位置参数与关键字参数，两种情况下最终结果均为 30](/assets/img/posts/devbg-presentation/7.png)

## 面向对象编程

在 Python 的面向对象编程世界中，类、封装、多态与继承的精妙相互作用奠定了健壮软件设计的基础。

### 类与抽象

Python 同时支持普通类和抽象类，为组织代码提供了灵活的画布。这些类是对象的蓝图，封装了属性与行为。尽管在 Python 中接口并非强制，但它让开发者能够定义类可以遵循的契约，从而促进模块化，并在大型代码库中建立一致的结构。

### 封装、多态与继承

封装是 OOP 的基石，它将数据保护在类内部，维护数据完整性并降低复杂度。多态借助 Python 的动态类型，让对象能根据上下文展现不同的行为，增强了代码的灵活性与可扩展性。此外，Python 对多重继承的支持（虽有争议）提供了组合不同类功能的机制——这是一个强大但微妙的工具，需要审慎使用。

### Dataclasses

dataclasses 的出现是简化结构化数据创建的一次重大飞跃。这些类在 Python 3.7 中引入，精简了主要用于存放数据的类的定义过程。只需极少的样板代码，dataclasses 就能提升可读性与可维护性，满足了现代开发者对简洁而富有表现力的构造的需求。

## 机器学习

Python 在机器学习领域的深远影响，印证了它跨领域的适应性与可扩展性。

### Keras 与 TensorFlow

Keras 与 TensorFlow 的结合代表了深度学习的前沿。Keras 以用户友好的接口著称，充当高层神经网络 API；而 TensorFlow 凭借其强大的生态系统和计算效率，支撑着深度神经网络的复杂机制。二者共同降低了构建复杂模型的门槛，加速了人工智能的创新步伐。

### Scikit-learn

Scikit-learn 是 Python 的基础库，它通过提供丰富的算法与工具让机器学习走向大众。其简单易用的特点，让复杂的机器学习任务触手可及。从分类、回归到聚类、降维，Scikit-learn 全面的工具套件为各领域的研究者和实践者赋能。

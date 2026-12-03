---
title: 用 C/C++ 实现资源管理系统
description: 使用 Telegram Bot API 在 C/C++ 中创建系统资源信息消息系统的指南——子进程监视资源文件，systemd 服务管理机器人。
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
heroAlt: "Telegram 标志与一个蓝色齿轮中的机器人图标由一条线相连，下方写着 Telegram Bot"
math: false
---

## 引言

Telegram、Signal、Tox 等替代消息应用日益流行，推动了这类社交平台在多方面的快速发展。为了保持市场竞争力，平台不断增加新能力，API 的功能也在逐步扩展。

这种发展为用户和开发者提供了广阔的机会，可以在这些 API 之上实现自己的系统。

在本文中，我将描述使用专门的 C/C++ 库和 Linux 上的 systemd 服务创建一个简单 Telegram 机器人服务的过程。

## TgBot-cpp 库

这个库为程序员提供了丰富多样的类和函数，用于与 Telegram API 通信。该库可以在 GitHub 上找到，文档也一并提供。

该库由 3 个模块组成：

- General —— API 类、Bot 类、EventBroadcaster 类 [事件管理在此完成] 以及 TelegramBotException 类
- Types —— 基本类型，如 TextMessage、AudioMessage、FileMessage、Chat……
- Net —— 负责 HTTP 通信以及 SSL 加密

这 3 个模块奠定了所有使用该库的 Telegram 机器人的基础。创建机器人对象并将其绑定到真实 Telegram 机器人的过程很简单：

- 用一个 token 参数实例化一个 Telegram Bot 对象
- 根据情况和事件类型，将各种事件处理器绑定到机器人对象上
- 机器人对象进入主循环，等待事件并执行相应的回调。

## 创建 Telegram 机器人

如官网所示，创建 Telegram 机器人不需要任何特殊编程技能。过程非常简单，任何拥有 Telegram 账号的人都可以创建若干机器人。

![BotFather 吉祥物：一个穿燕尾服、拿智能手机的机器人教父，下方写着 The Botfather](/assets/img/posts/resource-management-system-in-c/3.png)

如 BotFather 部分所述，创建机器人的第一步是与 BotFather 打开对话——它是 Telegram 专门用于创建其他机器人的前端。然后向对话发送命令 `/newbot`（以“/”开头的字符串表示要由机器人执行的命令）。第三步是为新创建的机器人提供显示名称和用户名。以上步骤全部成功完成后，BotFather 会显示新机器人的基本信息。

关于你的机器人，最重要的信息是 TOKEN。只有通过 token 才能访问机器人的能力并为机器人管理编写专门的软件。token 通常是如下格式的字符串：

```text
<bot_id>:<bot_access_key>
```

任何 Telegram 机器人的重要参数（按官方文档所列）如下：

- 机器人的名称显示在联系人详情等处。
- Username 是一个短名称，用于 @提及和 t.me 链接。用户名长度为 5–32 个字符，不区分大小写，但只能包含拉丁字母、数字和下划线。机器人的用户名必须以 "bot" 结尾，例如 'tetris_bot' 或 'TetrisBot'。
- token 是一个形如 `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw` 的字符串，用于授权机器人并向 Bot API 发送请求。请妥善保管你的 token，任何拿到它的人都可以控制你的机器人。

## 系统架构

### 主要目标

我将展示的程序的主要目标是：向 Telegram 中的特定聊天发送消息。这些消息的内容将从特定目录中的文件获取。这在系统管理中尤其有用。就我的情况而言，像 CPU 使用率、内存使用率、CPU 温度等重要信息，在某些极端情况下需要由我亲自（在某种意义上）直接处置。为了在某情况发生时立即得到通知，我需要一个能立即行动、把信息直接发给我的东西。我设计了这个简单的程序，利用 Telegram API 把信息直接发到我的 Telegram 账号。

### 架构

系统架构非常简单。我把系统的每个功能划分到特定模块。为了从系统获取所需信息（CPU、内存等），我编写了其他程序/脚本来抓取这些信息、格式化并存储到文件系统的文件中——这是信息收集模块。通信模块是本文要讨论的程序——Telegram 机器人：它检查文件中的新信息，并将新信息直接发送到我和这个机器人开启的聊天中。系统管理模块由 systemd 承担。我创建了一个简单的服务，负责管理 Telegram 机器人及其子进程。简而言之，系统的设计大致如下：

有一些脚本被执行，收集系统信息；它们把信息写入文件；Telegram 机器人程序会为每个需要监视的文件创建 N 个进程，每个进程只负责一个文件；如果文件被修改，就通过 Telegram Bot API 用修改后的文件内容向接收者发送消息。所有这些由一个 systemd 服务管理。

为了说清楚，我想在概念上把内容信息与真正通过 Telegram Bot API 发送消息的执行者分开。负责 Telegram 机器人的程序不会处理或管理文件系统上的任何文件，它只被允许读取特定文件，仅此而已。这提升了系统整体的安全性。主要原因是：负责文件管理的模块与负责发送消息的模块之间耦合度很低。另一个我认为能提升安全性的原因是：即便某一天在 Telegram API 中发现了某个漏洞，让攻击者得以访问远程执行的程序，该程序本身也没有多少功能/选项能让攻击者获得对系统的任何优势。

![图 1：架构图。五个信息采集任务（cpu、ram、net、temp、other）写入文件系统中的 cpu.file.txt、ram.file.txt、net.file.txt、temp.file.txt、other.file.txt；Telegram Bot 进程内的五个消息进程读取这些文件并向 Telegram 发送消息](/assets/img/posts/resource-management-system-in-c/4.jpg)

图 1 简单展示了系统架构的样子。本例中有 5 种资源需要系统管理——CPU 使用率、内存使用率、网络流量、系统温度和其他某种资源。信息收集模块的 5 个任务分别向文件系统上各自的文件写入信息。主 Telegram Bot 进程创建 5 个子进程来管理每个资源文件。每个子进程只负责一个文件，每 M 毫秒检查一次其文件描述符是否被修改。如果文件被修改，内容会被发送到所有子进程共享的 Telegram Bot 对象，再发送到特定聊天。如果文件未被修改，子进程不执行任何额外代码。

#### 1. 信息收集模块

本段主要是介绍性的，因此不深入探讨如何实现这类模块的细节。

该模块主要由以固定间隔执行的 bash 脚本组成。这些脚本的输出随后通过 `>>` 管道写入文件，之后由 Telegram Bot 进程读取。

你可以用 bash 脚本、编译程序、由另一台机器通过网络覆盖文件等方式，实现自己的信息收集模块。

#### 2. 通信模块

本段描述通信模块的设计，它负责读取文件内容并向指定的聊天 ID 发送消息。

主 Telegram Bot 进程负责创建 N 个子进程，它们持续检查各自负责的文件是否被修改。在图 1 中，主 Telegram Bot 进程用蓝色方块表示，每个子进程是方块内的一条线，从文件系统上的特定文件获取信息。例如，CPU 进程每 M 毫秒读取一次 `cpu.file.txt`，并记录最后修改时间戳。

![图 2：同样的架构图，每个消息进程框中以绿色显示其环境变量：CPU_ENV_VAR、RAM_ENV_VAR、NET_ENV_VAR、TEMP_ENV_VAR 和 OTHER_ENV_VAR](/assets/img/posts/resource-management-system-in-c/5.jpg)

为了优化这个服务，我们可以为每个子进程实现一个专属的环境变量。该环境变量保存相应文件的 `last_modified_timestamp` 值 [Unix 时间]。这样，每个子进程都是自给自足的，执行不依赖任何其他东西。环境变量名在图 2 各子进程框中以绿色标出。

> [ 注意 ] 在 GNU/Linux 中，进程创建子进程时，子进程会“获得”父进程资源的访问权，即环境变量。但子进程不会与父进程共享自己的环境。

环境变量设置后，每 M 毫秒与实时的 `last_modified_timestamp` 比较一次。

![图 3：架构图中以红色路径高亮显示：cpu 信息采集任务写入 cpu.file.txt，经 cpu 消息进程和 CPU_ENV_VAR，流向 Telegram](/assets/img/posts/resource-management-system-in-c/6.jpg)

图 3 展示了从 `cpu.file.txt` 发送文件内容的过程。cpu 信息采集任务把新内容写入文件后，修改标志发生变化。此时，负责 cpu 文件的子进程已等待了 M 毫秒，于是去比较存储在 `CPU_ENV_VAR` 中的 `last_modified_timestamp` 值与文件当前的修改标志。由于文件在子进程 M 毫秒的“睡眠”期内被修改，两个修改值不一致，因此文件内容必须发送到所有子进程共享的 Telegram Bot 对象。之后 Telegram Bot 对象可以调用 `send_message()` 函数，把新的文件内容发送到特定聊天 [`chat_id`]。

借助 Telegram Bot 对象发送修改后文件内容的过程，在所有子进程中都是一样的。

#### 3. 系统管理模块

本段描述系统管理模块的设计，它负责创建和终止这里的任何 Telegram Bot 服务。

系统管理模块能够创建并管理任何给定的 Telegram Bot 服务。该模块由若干 telegram bot 服务组成——即位于 `/etc/systemd/system/` 目录下的 systemd 服务文件。每个服务的主进程 [`ExecStart=`] 设置为已编译好的 Telegram Bot 可执行文件。该可执行文件接受 2 个参数：第一个参数是存储待监视资源文件的配置目录；第二个参数是进程详细程度（verbosity）。

服务的终止及其所有后续子进程也通过 systemd 管理。由于主父进程会创建 N 个子进程然后退出 [`return 0`]，这 N 个子进程就留在了服务的 CGroup 中。要停止服务，需要停止/终止这些子进程。

> [ 注意 ] 如果你不熟悉 systemd unit 文件语法，或需要回顾一下简单服务是如何创建的，建议阅读我的文章 [Systemd] simple service examples。

## （代码）通信模块

本项目的代码仓库在这里 [GitHub]。你可以自由使用和修改它 [✌️🏼]。如发现任何错误或建议，请通过此处或其他平台联系我。

通信模块分为 3 个文件：`main.cpp`、`config.h` 和 `config.cpp`。熟悉 C/C++ 的你知道，`main.cpp` 包含 main 函数；`config.h` 是头文件，`config.cpp` 是 config 头文件的实现。我采用这种简单结构，是为了让程序集中在少量文件中，同时保持清晰的逻辑划分。

基本程序逻辑包含以下函数：

- 一个负责在给定进程内创建环境变量的函数；
- 一个负责……的函数

### config.h 头文件

这个头文件包含所需库的 include 指令、各种缓冲区和变量的长度与大小定义，以及函数声明。

- `ENV_CHAR_VARIABLE_LENGTH` —— 定义每个子进程环境变量名的长度 [默认：16 字节]
- `SIZE_ENV_CHAR_VARIABLE` —— 定义每个子进程环境变量的大小 [默认：16 字节]
- `SIZE_FILE_NAME` —— 定义从文件系统读取文件名的缓冲区大小 [默认 256 字符，即 256 字节]
- `CONTENT_BUFFER_SIZE` —— 存储每个子进程文件内容的缓冲区大小 [默认 4 MB]

`config.h` 中还有一个名为 `directory_files` 的结构体，包含两个变量：`_p` 是指向已分配空间的指针，存放特定目录的文件名；`_count` 返回该目录中的文件数量。该结构体用作函数 `list_files_in_directory()` 的返回类型。

![config.h 代码截图：stdio.h、csignal、cstdio、cstdlib、exception、dirent.h 和 tgbot/tgbot.h 的 include 指令，缓冲区大小 #define 宏，directory_files 结构体和函数声明](/assets/img/posts/resource-management-system-in-c/7.jpg)

函数声明包括以下函数：

- `create_environment_variable()` —— 在调用进程内创建名为 `_name`、值为 `_val` 的环境变量。
- `send_message_to_chat()` —— 在将 `env_var_name` 与其先前的值比较后，向 `_chat_id` 发送消息；这是存储 `last_modified_timestamp` 的环境变量的名称。`_flag` 是详细程度标志。`_file_path` 是读取内容的文件路径。`TgBot::Bot * b` 是指向所有子进程共享的 TgBot-cpp 库 Telegram Bot 公共对象的指针。
- `list_files_in_directory()` —— 索引 `_dir_path` 目录内的文件并返回 `directory_files` 结构体。
- `get_file_last_modified_time()` —— 返回路径为 `_file_path` 的文件的 `last_modified_timestamp` [默认格式：Unix 时间]。
- `get_file_name()` —— 返回不带 `.xxx` 扩展名/格式的文件名。
- `get_folder_name()` —— 返回数字文件夹名转换后的 long long 整数值，即当文件夹名是 `chat_id` 时，将其从字符数组转换为 long long 整数。

### config.cpp 实现

`config.cpp` 文件包含 `config.h` 头文件中函数定义的实现。

- `int create_environment_variable(char * _name, char * _val)` —— 该函数接受 `_name` 和 `_val` 两个参数，使用 `setenv()` 函数在当前进程中创建环境变量。我们加上 `fflush(stdout)`，因为当子进程在 systemd 服务中执行此函数时，systemd 中记录各服务日志的 journal 程序除非刷新，否则拿不到 `printf()` 的输出。**[ 重要 ]** 如果不刷新，这个缓冲区（stdout）可能增长很大，消耗大量内存资源。

![create_environment_variable() 代码截图：调用 setenv(_name, _val, 1)，打印变量设置成功或失败，刷新 stdout 并返回 setenv 的结果](/assets/img/posts/resource-management-system-in-c/8.jpg)

- `void send_message_to_chat(unsigned long long int _chat_id, char * env_var_name, TgBot::Bot *b, char * _file_path, int _flag)` —— 该函数基本上就是一个大的无限 while 循环。每成功创建一个新子进程就调用一次，使每个子进程保持在自己的无限循环中。

首先，该函数尝试获取环境变量 `env_var_name` 及其值。如果不成功，循环中断，没有别的事可做，程序员必须调查这个问题。

拿到存有 `last_modified_timestamp` 的环境变量后，函数对路径为 `_file_path` 的文件执行 `get_last_modified_time()`，并把该值存入字符串 `_last_modified_char`。随后比较环境变量值与当前最后修改时间戳。如果不同，说明文件在睡眠期内被修改，必须向 `chat_id` 发送消息；如果相同，则什么也不做。

其次，需要获取文件内容。我们为文件内容分配 `CONTENT_BUFFER_SIZE` 大小的空间。然后在遍历文件内容时，用一个临时字符把当前字符存入内容缓冲区。到达文件末尾（EOF）后，追加 `0x00` 表示内容缓冲区结束。完成这一过程后即可关闭文件。

![send_message_to_chat() 第一部分的代码截图：一个无限 while 循环，用 getenv 读取环境变量，获取文件最后修改时间戳，用 strcmp 比较两者，然后分配内容缓冲区并用 fgetc 逐字符读取文件直到 EOF，最后关闭文件](/assets/img/posts/resource-management-system-in-c/9.jpg)

第三，把文件信息复制到内容缓冲区后，必须把它追加到一个 string 类型的消息变量中。该消息变量随后由 Telegram Bot 对象传给 `sendMessage()` 函数。出于错误预防，使用 Telegram Bot 对象发送消息必须包在 `try..catch..` 块中。例如，如果运行该服务的机器因某种原因未连接互联网、无法联系 Telegram API，发送消息就会产生错误。我们在这个块中捕获两类错误：1) 系统错误；2) `TgException` 错误。

最后，清理为缓冲区分配的所有空间，把所有 `printf` 语句刷新到 stdout，然后休眠 5 秒。这是再次从头运行循环之前执行的最后一条语句。

> [ 注意 ] 当 `_flag` 设为 1 时，print 语句会执行；设为 0 时不执行。这是详细程度管理的简单实现。

![send_message_to_chat() 第二部分的代码截图：把内容缓冲区追加到消息，在捕获 boost::system::system_error 和 TgException 的 try 块中用 b->getApi().sendMessage 发送，用 setenv 重置环境变量，释放缓冲区，刷新 stdout 并休眠 5 秒](/assets/img/posts/resource-management-system-in-c/10.jpg)

- `directory_files * list_files_in_directory(char * _dir_path)` —— 该函数接受一个参数 `_dir_path`，分配一块内存来存储该目录中列出的文件名。随后，结构体 `directory_files` 的指针 `_p` 指向这块已分配的内存，目录中的文件数量则存入同一结构体的 `_count` 变量。这里我们已预定义了 `SIZE_FILE_NAME`，因此为目录中列出的第一个文件名分配这么多内存。我们希望排除 “.” 和 “..” 路径，这就是 while 循环中有条件语句的原因。循环的每次迭代列出目录中的一个新文件，并与被排除的路径比较。若不匹配，我们就 realloc，即扩展当前已分配的文件名内存块，为多一个文件名腾出位置，同时递增当前列出的文件数。最后，函数返回一个指向结构体的指针，该结构体持有一个指向已扩展文件名内存块开头的指针，以及保存已列出文件数量的 `_count` 变量。

> [ 注意 ] 这里文件名的步进是 `SIZE_FILE_NAME` 而不是 1。这就是存在 `_current_file = _return_val + ( n * SIZE_FILE_NAME )` 这一行的原因。基本上，每存储一个新文件名到预分配内存空间，都必须占用 `SIZE_FILE_NAME` 字节，无论文件名是否长到填满整个 `SIZE_FILE_NAME` 空间。

![list_files_in_directory() 代码截图：用 opendir 打开目录，用 readdir 遍历并跳过 "." 和 ".."，用 strcpy 复制每个名称，用 realloc 按每个文件 SIZE_FILE_NAME 增长缓冲区，返回含缓冲区指针和文件计数的 directory_files 结构体](/assets/img/posts/resource-management-system-in-c/11.jpg)

- `long long int get_file_last_modified_time(char *_file_path)` —— 该函数使用 `stat` 结构体和 `stat()` 函数获取特定文件的最后修改时间戳。成功时以 Unix 时间返回结果，否则返回 -1。

![get_file_last_modified_time() 代码截图：对文件路径调用 stat，成功时返回 st_mtim.tv_sec，否则返回 -1](/assets/img/posts/resource-management-system-in-c/12.jpg)

- `char * get_file_name(char * _file_name_w_extension)` —— 该函数的参数是带扩展名的文件名。参数进入一个 for 循环，从文件名的第一个字符开始遍历整个名称，直到指针到达 ‘.’ 字符。然后在新创建的 `file_name_no_extension` 后追加字符串结束符 `"\0"`，表示循环终止、文件名结束。函数随后返回这个新文件名。

![get_file_name() 代码截图：分配 SIZE_FILE_NAME 字节，从输入名称复制字符直到遇到 '.' 字符，在那里写入 '\0' 终止符并返回新字符串](/assets/img/posts/resource-management-system-in-c/13.jpg)

- `unsigned long long int get_folder_name(char * _path, int _size)` —— 该函数有两个参数：`_path` 表示文件夹路径，`_size` 表示路径字符串长度。例如 `/home/user/.config/telegram_bot/123456789/` 是 `_path` 参数，其长度为 42。函数从字符串末尾开始，跳过最后 2 个字符，然后向前遍历字符串，直到遇到 “/” 字符，表示目录名已遍历完。每次迭代把当前字符的值减去 48 [字符 ‘0’ 的 ASCII 码]，得到对应的整数值；同时把基数乘以 10 并累加到结果中，即依次得到个位、十位、百位……的数字并将它们全部相加。

![get_folder_name() 代码截图：一个 do-while 循环从路径末尾向前遍历，把每个数字字符减去 48，乘以递增的 10 的幂并加到结果上，直到遇到 '/'（ASCII 47）](/assets/img/posts/resource-management-system-in-c/14.jpg)

### main.cpp 程序

`main.cpp` 文件包含所设计架构的执行序列。函数执行序列分为几个部分。

首先，我们给主程序传 2 个参数：每个子进程将要监视的文件所在目录的路径，以及详细程度参数。作为第 1 个参数传入的目录必须以 Telegram Bot 将发送消息的目标聊天 ID 命名。例如 `/home/user/.config/telegram_bot/123456789/` 是有效路径，而 `/home/user/.config/telegram_bot/chatBot100/` 不是有效路径。

其次，编译程序前，请确保 token 变量已设置为你的 Telegram Bot 的 token，否则将无法与 Telegram API 通信。

之后，程序继续执行：把聊天 ID 文件夹名转换为 long long 整数并存入 `_chat_id` 变量。然后该特定目录下的文件被列进 `_files` `directory_files` 结构体。

接着，程序进入 for 循环，遍历目录中的文件数量。我们把每个文件名传给那个把字符串裁剪为纯文件名（不带扩展名）的函数。然后获取当前文件的 `last_modified_timestamp` 标志，并用该值创建环境变量。

最后，为当前文件名 fork 一个新进程并赋予刚创建的环境变量。从这一点起，子进程进入 `send_message_to_chat()` 函数内的 while 循环，父进程则继续遍历文件并派生子进程。

> [ 注意 ] 遍历 `directory_files` 结构体中的文件时，步进不是 1，而是预定义的 `SIZE_FILE_NAME`。

![main() 代码截图：从 argv 读取配置目录路径和详细程度标志，用 token 创建 Bot，从文件夹名获取聊天 ID，列出目录文件，然后为每个文件构建路径、去掉扩展名、把最后修改时间存入环境变量，并 fork 一个调用 send_message_to_chat() 的子进程](/assets/img/posts/resource-management-system-in-c/15.jpg)

> [ 注意 ] 要正确编译程序，系统上需要安装 TgBot、Boost system、SSL、Cryptography 和 Threading 库，并把库文件路径指给编译器。

```bash
g++ main.cpp config.h config.cpp -o telegram_bot --std=c++11 -I/usr/local/include -lTgBot -lboost_system -lssl -lcrypto -lpthread
```

## （代码）系统管理模块

在系统管理模块中，我们创建一个简单的 systemd 服务来执行已编译好的 Telegram Bot 可执行文件。如前所述，该可执行文件有 2 个参数：存储资源文件的目录和详细程度标志。

> [ 注意 ] 请确保 `KillMode=` 设为 `process`。这在常规进程管理中并不推荐，但在这里是用一条命令停止服务的最简单方案。
>
> 若设为 process，则只杀死主进程本身（不推荐！）
>
> 更多信息请访问此链接。

![Telegram bot 服务的 systemd unit 文件：Description=Telegram bot service，KillMode=process，Type=simple，ExecStart 以以隐藏的聊天 ID 命名的配置目录和详细程度 1 运行 telegram_bot 可执行文件，WantedBy=multi-user.target](/assets/img/posts/resource-management-system-in-c/16.jpg)

要停止/杀死服务及其所有 CGroup 进程，使用 `systemctl kill <telegram-bot.service>`

## 最终效果

最终成果见下图。这里展示如何启动 Telegram Bot 的 systemd 服务，同时也演示了当特定文件被修改时 Telegram Bot 系统的响应时间。

可以得出结论：这个资源管理系统相当可靠和健壮。

![录屏：在终端中启动 Telegram bot 的 systemd 服务，在另一个终端修改受监视的文件，新的文件内容作为消息出现在手机上的 Telegram 机器人聊天中](/assets/img/posts/resource-management-system-in-c/2.gif)

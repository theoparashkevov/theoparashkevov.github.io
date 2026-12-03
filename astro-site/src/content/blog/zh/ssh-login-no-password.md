---
title: 免密码 SSH 登录
description: 分步教程：使用 SSH 密钥代替密码，实现远程机器登录过程的自动化。
pubDate: 2017-03-10
updatedDate: 2017-03-10
categories:
  - linux
tags:
  - linux
  - system administration
author: Teo Parashkevov
heroImage: /assets/img/posts/ssh-login-no-password/thumbnail.png
heroAlt: '标题卡片，上面写着“Linux 上的 SSH：免密码连接”，深紫色背景上有由蓝色线条和节点组成的网络图案'
math: false
---

## 引言

默认情况下，使用 SSH 登录远程服务器时，管理员需要使用目标系统某个用户的密码进行身份验证。这很麻烦，因为它不仅可能给目标系统带来安全风险，还会累积浪费大量时间。

## 问题

使用 SSH 登录特定远程机器时，最常见的一些问题包括：

- 忘记某个用户的密码
- 密码太长，输入时容易出错
- 连接服务器的客户端机器上存在键盘记录器这一安全隐患
- 输入密码需要时间。如果你是系统管理员，每次登录某台机器都要输入一个约 16 个字符的密码，这会变成一项非常繁琐的工作。

## 解决方案

由于 SSH 技术的特性，尤其是在 GNU/Linux 系统下，配置免密码登录相当容易。目标是让远程机器在本地保存客户端的认证密钥，并允许持有该特定密钥的机器在无需输入密码的情况下访问该机器。

要完成此配置，你需要两个程序：`ssh-keygen` 和 `ssh-copy-id`。

- 在终端中运行 `ssh-keygen` 命令，生成你本地机器的密钥。它会询问存储位置（默认：`/home/current_user/.ssh`）。然后会要求你输入密码短语（passphrase），请留空！输出应如下所示。

<img src="/assets/img/posts/ssh-login-no-password/1.png" alt="ssh-keygen 的终端输出：生成 RSA 公钥/私钥对，提示输入文件位置和空密码短语，然后将 id_rsa 和 id_rsa.pub 保存到 /home/current_user/.ssh" width="567" height="118" loading="lazy" style="margin-inline: auto;" />

```bash
[ user@hostname ]$ ssh-keygen # generate key and store locally
```

- 使用 `ssh-copy-id` 将生成的 `id_rsa` 复制到远程机器。使用 `-i` 选项指定 `id_rsa` 密钥，使用 `-p` 选项指定远程机器的端口。

<img src="/assets/img/posts/ssh-login-no-password/2.jpg" alt="ssh-copy-id -i id_rsa -p 的终端输出（端口和用户已隐去）：它安装 id_rsa.pub，要求输入一次服务器密码，并报告已添加 1 个密钥" width="720" height="138" loading="lazy" style="margin-inline: auto;" />

```bash
[ user@hostname ]$ ssh-copy-id -i id_rsa -p <port> <user>@<ssh_server>
```

- 连接

<img src="/assets/img/posts/ssh-login-no-password/3.jpg" alt="终端中显示一个 ssh 命令的自定义别名，无需密码提示即可直接登录 Debian 服务器并打印登录横幅" width="720" height="178" loading="lazy" style="margin-inline: auto;" />

## 手动配置

如果你没有 `ssh-copy-id` 程序，或者担心其在执行过程中文件传输的安全性，你可以手动将生成的密钥添加到服务器机器上。目标文件是 `/home/remote_user/.ssh/authorized_keys`。请确保复制的是你的公钥（`id_rsa.pub`）。将 `id_rsa.pub` 的内容追加到 `authorized_keys` 文件中。

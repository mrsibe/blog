---
title: tmux
---

## 是什么以及原理

**tmux（Terminal Multiplexer）是一款终端复用工具**，可以让我们在一个终端窗口中同时运行多个 Shell，随时切换、分屏和恢复会话。

最常用的情况：租了GPU跑任务，用 tmux 防止 ssh 断线任务中止；或者电脑上启动一个tmux，外出的时候用手机ssh远程开发；再或者单纯想多开 shell，也可以用 tmux（不过现在Windows Terminal、iTerm2都支持多窗口了）。

tmux 采用 Client-Server 架构。只要 Server 持续不断地运行，Client 就可以随时detach、attach。

使用 tmux 必须了解三个核心概念：

- **Session**：会话，管理一组工作环境。
- **Window**：窗口，一个 Session 可以包含多个 Window。
- **Pane**：面板，一个 Window 可以划分成多个 Pane。

## 使用方法

tmux 的快捷键一般需要先按下 `prefix`，松开后再按对应的按键。默认的`prefix`是`ctrl + b`，巨难用，大家一般会去配置里改成`ctrl + a`。

### session

```
# 创建指定名称的会话
tmux new -s work

# 查看所有会话
tmux ls

# 进入指定会话
tmux attach -t work

# 退出当前会话
tmux detach

# 杀掉指定会话
tmux kill-session -t work
```

### window

| 快捷键          | 功能               |
| --------------- | ------------------ |
| `prefix + c`    | 创建新窗口         |
| `prefix + n`    | 切换到下一个窗口   |
| `prefix + p`    | 切换到上一个窗口   |
| `prefix + 数字` | 切换到指定编号窗口 |
| `prefix + ,`    | 重命名当前窗口     |
| `prefix + &`    | 关闭当前窗口       |

### pane

| 快捷键            | 功能                  |
| ----------------- | --------------------- |
| `prefix + %`      | 左右分屏              |
| `prefix + "`      | 上下分屏              |
| `prefix + 方向键` | 切换面板              |
| `prefix + x`      | 关闭当前面板          |
| `prefix + z`      | 最大化 / 恢复当前面板 |
| `prefix + o`      | 切换到下一个面板      |
| `prefix + 空格`   | 切换面板布局          |

### 其他常用快捷键

| 快捷键       | 功能                 |
| ------------ | -------------------- |
| `prefix + d` | Detach，退出当前会话 |
| `prefix + ?` | 查看所有快捷键       |
| `prefix + [` | 进入复制 / 滚动模式  |
| `prefix + :` | 进入命令模式         |
| `prefix + t` | 显示时钟             |

## 美化方法

强烈推荐[Oh my tmux](https://github.com/gpakosz/.tmux)。主要是对tmux一些变态快捷键进行了合理的更改，对界面做了美化。

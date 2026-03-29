---
title: "[Arch小贴士]在这里记录一些自己使用的小技巧"
date: 2023-07-26 10:56
source: https://www.cnblogs.com/9man/p/17581883
category: Linux
---
哈喽！Arch  

目录

*   [0x00 设置开机自启动软件](#0x00-设置开机自启动软件)
    *   [首先](#首先)
    *   [最后](#最后)
*   [0x01 ASLR开关](#0x01-aslr开关)

## 0x00 设置开机自启动软件

### 首先

首先进入目录/usr/share/applications，找到你要的那个软件的.desktop文件，复制到~/.config/autostart 目录下。  
然后vim这个文件，在底下添加

```
Hidden=false
NoDisplay=false
X-GNOME-Autostart-enabled=true
Comment[en_US]=Start (填上你前面name=后面的参数) on login
Comment=Start (填上你前面name=后面的参数) on login
```

比如我这个就是：

```python
[Desktop Entry]
Type=Application
Version=0.20.23
Name=*** for Windows
Comment=A Windows/macOS/Linux GUI based on *** and Electron
Exec=/opt/***-for-windows-bin/cfw
Icon=***.png
Terminal=false
Keywords=***
Categories=Network;Utility;
Hidden=false
NoDisplay=false
X-GNOME-Autostart-enabled=true
Comment[en_US]=Start *** for Windows on login
Comment=Start *** for Windows on login

```

### 最后

保存退出，重启看看吧！应该是最方便的办法了！

## 0x01 ASLR开关

sudo sh -c "echo 0 > /proc/sys/kernel/randomize\_va\_space"关闭ASLR  
把0换成2就是开启
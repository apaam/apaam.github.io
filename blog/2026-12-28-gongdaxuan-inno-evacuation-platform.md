---
slug: gongdaxuan-inno-evacuation-platform
title: 龚达宣大创项目结题：地下空间疏散仿真平台原型开源
authors: [lzhshou]
tags: [news, student-project]
date: 2026-12-28
---

龚达宣主持的 2026 年校级大创项目“地下大空间灾变应急疏散数字仿真模拟实验平台原型探索”完成结题。项目源码同步公开在课题组 GitHub。

<!-- truncate -->

这个项目要回答的问题很具体：地铁换乘站、地下商业街有多层通道，当积水或烟雾阻断一条通道时，人们会在哪里改道、在哪里聚集？

结题交付的平台原型采用多进程架构：Java 终端控制台统一管理进程，Unity 负责三维场景实时渲染，仿真求解由 Python 脚本组织并通过 protobuf 交换数据，C 共享内存句柄承担渲染与仿真之间的数据传输。平台还提供了 MCP 接口（CrowdMcp），AI 智能体可以通过工具调用启停仿真、执行命令、读取日志，把仿真流程接入智能工作流。

平台源码与示例算例见 GitHub：[apaam/inno-2026-gongdaxuan-underground-evacuation](https://github.com/apaam/inno-2026-gongdaxuan-underground-evacuation)。项目详情见[大创项目页](/docs/teaching/innovation/innovation-2026-underground-evacuation)。

祝贺达宣顺利结题！

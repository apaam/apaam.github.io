---
slug: gongdaxuan-inno-evacuation-platform
title: Gong Daxuan's Undergraduate Project Completed — Evacuation Simulation Prototype Open-Sourced
authors: [lzhshou]
tags: [news, student-project]
date: 2026-12-28
---

The university-level innovation project led by Daxuan Gong, a prototype digital simulation platform for emergency evacuation in underground large spaces, has been completed. The source code is now public on the group's GitHub.

<!-- truncate -->

The question behind the project is concrete: when smoke or flooding blocks a passage in a multi-level underground station or shopping center, where do people change direction, and where do they gather?

The delivered platform prototype uses a multi-process architecture: a Java terminal console manages the processes, Unity renders the 3D scene in real time, simulation logic is organized as Python scripts exchanging data through protobuf, and a C shared-memory handler carries data between renderer and simulator. The platform also exposes an MCP interface (CrowdMcp), so AI agents can start and stop simulations, execute commands and read logs through tool calls.

Source code and example cases: [apaam/inno-2026-gongdaxuan-underground-evacuation](https://github.com/apaam/inno-2026-gongdaxuan-underground-evacuation). More on the [project page](/docs/teaching/innovation/innovation-2026-underground-evacuation).

Congratulations to Daxuan on completing the project!

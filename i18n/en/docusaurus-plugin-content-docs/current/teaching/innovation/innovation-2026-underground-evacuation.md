---
---

# Digital Simulation Platform for Emergency Evacuation in Underground Large Spaces

## Project Overview

- **Level**: University Innovation and Entrepreneurship Training Program
- **Principal Investigator**: Gong Daxuan (24345015)
- **Advisor**: Lai Zhengshou
- **Duration**: Jan 2026 - Dec 2026 (completed)

## Background and Significance

Underground stations and shopping centers often have passages on several levels. If smoke or flooding blocks a passage, where do people change direction or gather? This project models route choices in 3D and compares evacuation times and bottlenecks across layouts.

![3D simulation of emergency evacuation in underground space disasters](/img/innovation/2026-underground-evacuation.webp)

## The Platform

The simulation platform delivered at project completion uses a multi-process architecture that decouples rendering, solving and control, so each part runs and evolves independently:

- **CrowdConsole (Java)**: a terminal console that manages the simulator and renderer processes, driven interactively with Python commands — start the renderer, start the solver, connect them, and step through a case.
- **CrowdRenderer (Unity)**: game-engine-based real-time 3D rendering of underground passages, hazard effects and crowd motion.
- **Simulator scripts (Python)**: simulation logic organized as Python scripts, with a sim.py template and nine example cases; data crosses process boundaries as protobuf messages.
- **Inter-process communication (C)**: CrowdShmHandler exchanges mesh and state data between renderer and simulator through shared memory, keeping overhead low.
- **Agent interface CrowdMcp (TypeScript)**: an MCP server wrapping console operations, so AI agents can start and stop simulations, execute commands and read logs through tool calls, plugging the platform into agent workflows.

## Technical Approach

- **Architecture**: loosely coupled multi-process design (console / renderer / solver)
- **Rendering**: Unity real-time rendering
- **Solving**: Python-script-driven with protobuf data exchange
- **Communication**: C shared-memory handler
- **External interface**: MCP (Model Context Protocol)

## Innovation Points

1. **Loosely coupled multi-process architecture**: console, renderer and solver are independent, making it easy to swap in new behavioral models or add hazard scenarios
2. **Agent interface**: console operations exposed through the MCP protocol, so AI agents can drive the simulation pipeline programmatically
3. **Script-based solving**: simulation logic expressed as versioned, reusable Python scripts

## Outcomes

- A prototype evacuation simulation platform with source code on GitHub: [apaam/inno-2026-gongdaxuan-underground-evacuation](https://github.com/apaam/inno-2026-gongdaxuan-underground-evacuation)
- A reusable solver template and nine example cases
- A foundation that can host realistic evacuation behavior models and additional hazard types in future work

---

*University Innovation and Entrepreneurship Training Program project, 2026; completed December 2026*

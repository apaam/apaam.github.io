---
description: 分析颗粒形状、接触与孔隙水流影响土体变形和工程结构稳定性的机理，建立从微观颗粒接触到宏观工程响应的模拟方法。
---

# 研究概述

## 研究方向

- [![](/img/research/preview/machine-learning.webp) **颗粒材料智能表征与数据驱动建模**](machine-learning)
  深度学习图像重建、虚拟颗粒生成、数据驱动本构
- [![](/img/research/preview/algorithms.webp) **异形颗粒离散元方法与智能计算**](algorithms)
  SDF统一接触理论、全流程数字化技术、机器学习加速
- [![](/img/research/preview/multiphase.webp) **多尺度流固耦合与多相流模拟**](multiphase)
  混合解析CFD-DEM框架、相变-破碎耦合、多相流失稳机理
- [![](/img/research/preview/random-field.webp) **随机场建模与岩土工程可靠度**](random-field)
  智能勘察优化、旋转各向异性、能量演化失稳判据

我们用随机场描述不同位置的土体性质，并评估勘察数据有限时工程预测的不确定性。

## 软件平台

课题组基于 NetDEM 研发了颗粒计算平台 [**Phynexis**](https://apaam.github.io/phynexis-webpage/)。并行仿真框架 **parsim** 将一次仿真组织成场景图，由算子驱动各个求解器并传递数据。

| 计算方法 | 模块与用途 |
| --- | --- |
| 离散元 | **NetDEM** 计算球体与异形颗粒的接触，支持 GJK 算法与符号距离场。 |
| 流固耦合 | **FVMDEM** 耦合流体与颗粒运动，支持多相流与三相流计算。 |
| 有限元 | **netfem** 模拟固体的变形。 |
| 机器学习 | **NetSDF** 和 **NetSPF** 表征颗粒形状，神经网络也可用于估计接触力。 |

日常算例可以用 Python 接口编写。通过 OpenMP 和 MPI 混合并行，同一套工作流程可以从笔记本扩展到高性能集群。

## 数字孪生方法

我们研究如何利用现场观测校准模型参数，并用后续观测检验预测结果，评估模型对基础设施性能变化的解释能力。

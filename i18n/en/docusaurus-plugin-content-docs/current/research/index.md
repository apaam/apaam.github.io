---
---

# Research Overview

Our research in **computational geomechanics** asks how grain shape, contact forces and pore-scale flow influence the behavior of soil. We reconstruct grains from images, calculate contact forces with the discrete element method and couple particle motion with fluid flow.

To apply these models to infrastructure, we also study site variability. We use random fields to describe spatial variations in soil properties and assess how limited site data affect the uncertainty of engineering predictions.

## Research Directions

- [![](/img/research/preview/machine-learning.webp) **Intelligent Characterization and Data-Driven Modeling**](machine-learning)
  Deep learning image reconstruction, virtual particle generation, data-driven constitutive modeling
- [![](/img/research/preview/algorithms.webp) **Irregular Particle DEM Methods and Intelligent Computing**](algorithms)
  SDF-based contact theory, full-process digitization, machine learning acceleration
- [![](/img/research/preview/multiphase.webp) **Multiscale Fluid-Structure Coupling and Multiphase Flow Simulation**](multiphase)
  Hybrid resolved-unresolved CFD-DEM framework, phase change-fracture coupling, multiphase flow instability
- [![](/img/research/preview/random-field.webp) **Random Field Modeling and Geotechnical Reliability**](random-field)
  Intelligent investigation optimization, rotated anisotropy, energy evolution failure criterion

## Software Platform

Our group develops [**Phynexis**](https://apaam.github.io/phynexis-webpage/), a particle simulation platform built on NetDEM. The **parsim** framework organizes a simulation as a scene graph. Operators run the solvers and exchange data between them.

| Method | What the modules do |
| --- | --- |
| Discrete elements | **NetDEM** calculates contacts between spheres and irregular shapes using GJK or signed distance fields. |
| Fluid–particle coupling | **FVMDEM** couples fluid and particle motion, including multiphase and three-phase flows. |
| Finite elements | **netfem** models the deformation of solids. |
| Machine learning | **NetSDF** and **NetSPF** represent particle shapes. Neural networks can also estimate contact forces. |

The Python interface supports routine simulation work. OpenMP and MPI allow the same workflow to scale from a laptop to a computing cluster.

## Digital Twin Methodology

We study how field measurements can help calibrate model parameters. We then compare predictions with later observations to assess how well the models capture changes in infrastructure performance.

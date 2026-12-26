---
---

# Research Overview

Our research in **computational geomechanics** asks how grain shape, contact forces and pore-scale flow influence the behavior of soil. We reconstruct grains from images, calculate contact forces with the discrete element method and couple particle motion with fluid flow.

To apply these models to infrastructure, we also study site variability. We use random fields to describe spatial variations in soil properties and assess how limited site data affect the uncertainty of engineering predictions.

## Research Directions

- [**Intelligent Characterization and Data-Driven Modeling**](machine-learning) — Deep learning image reconstruction, virtual particle generation, data-driven constitutive modeling
- [**Irregular Particle DEM Methods and Intelligent Computing**](algorithms) — SDF-based contact theory, full-process digitization, machine learning acceleration
- [**Multiscale Fluid-Structure Coupling and Multiphase Flow Simulation**](multiphase) — Hybrid resolved-unresolved CFD-DEM framework, phase change-fracture coupling, multiphase flow instability
- [**Random Field Modeling and Geotechnical Reliability**](random-field) — Intelligent investigation optimization, rotated anisotropy, energy evolution failure criterion

## Software Platform

Built on the NetDEM core engine, our group develops the [**Phynexis**](https://apaam.github.io/phynexis-webpage/) general particle-computing platform. Its backbone is the **parsim** parallel-simulation framework — each simulation is a scene graph driven by operators — carrying method modules for discrete elements (NetDEM: sphere, GJK, and SDF contact for arbitrary shapes), CFD–DEM fluid coupling (FVMDEM, including multiphase and three-phase solvers), finite elements (netfem), and machine learning (NetSDF/NetSPF neural shape representations, ANN contact solvers). Hybrid OpenMP/MPI parallelism scales it from laptops to HPC clusters, and the Python interface supports everyday research and engineering workflows.

## Digital Twin Methodology

We study how field measurements can help calibrate model parameters. We then compare predictions with later observations to assess how well the models capture changes in infrastructure performance.

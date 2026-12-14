---
title: Electronic Properties of Solids
teaser: Why metals conduct, where band gaps come from, and how doping and p–n junctions turn semiconductors into devices.
drawsOn: []
---

## Free Electron Theory

The Free Electron Theory provides a successful and simplified departure from the traditional chemical perspective of overlapping orbitals. Several key assumptions underlie this model:

1. Only valence electrons can move freely, while core electrons, deeply held by ions, remain stationary.
2. The model disregards forces between free electrons, a simplification known as the independent electron approximation.
3. Positive ions are smeared into a continuum of positive charge, creating an environment where electrons move freely within a constant potential

Building upon these assumptions, the model employs a hypothetical "particle in a box" scenario to represent the system. We envision a cubic macroscopic metal lump with a side length $L$ that defines the size of the box
  
  ![eps-1.svg|400](/images/topics/electronic-properties-of-solids/eps-1.svg)

The independent electron assumption enables the calculation of wavefunctions and eigenvalues for one conduction electron, treating other electrons as if they were absent

$$
\small \text{inside the box} \\ \boxed{\left[-\frac{\hbar^{2}}{2m}\times\left(\frac{\partial^{2}}{\partial x^{2}}+\frac{\partial^{2}}{\partial y^{2}}+\frac{\partial^{2}}{\partial z^{2}}\right)+0\right]\Psi(x,y,z) = E \times\Psi(x,y,z)}
\\   \\ \text{outside the box} \\ \boxed{\left[-\frac{\hbar^{2}}{2m}\times\left(\frac{\partial^{2}}{\partial x^{2}}+\frac{\partial^{2}}{\partial y^{2}}+\frac{\partial^{2}}{\partial z^{2}}\right)+\infty\right]\Psi(x,y,z) = E \times\Psi(x,y,z)}
$$

The resulting energy levels calculated from one electron are then populated using the Pauli Exclusion Principle

$$
E=\frac{h^2}{8m_{e}L^2}\left(n_x^2+n_y^2+n_z^2\right)\begin{cases}E & \footnotesize\text{Eigen Energy} \\ h & \footnotesize\text{Planck's Constant} \\ n_x,n_y,n_z & \footnotesize\text{Quantum Numbers} \\ m_e & \footnotesize\text{Mass of Electron} \\ L & \footnotesize\text{Length of Box}\end{cases}
$$

### k-space

The confinement within the metal box results in quantization of the wavevector $\vec{k}$, which in turn results in quantization of energy levels

$$
\vec{k}=\frac{\pi}{L}\big(n_x,\ n_y,\ n_z\big) \ \ \ \ \ \ \ \ E=\frac{\hbar^2 k^2}{2m_e}
$$

- $n_x$ , $n_y$ and $n_z$ are the quantum numbers that define the system and they can only take positive integer values

It is convenient to represent the different energy levels in a graphical way by thinking of each combination of quantum number ${n_x , n_y , n_z}$ as a point in a cubic lattice. Such a space is called the $k$-space

![eps-2.svg|400](/images/topics/electronic-properties-of-solids/eps-2.svg)

Suppose the spacing of points in the imaginary lattice is one unit, the point representing a particular state is found at a distance $R$ from the origin given by

$$
R^2=(n_x^2+n_y^2+n_z^2)=\Big(\frac{8m_e L^2}{h^2}\Big)\times E
$$

Thus all points in the lattice with the same distance $R$ from the origin represents degenerate energy levels

![eps-3.png|300](/images/topics/electronic-properties-of-solids/eps-3.png)
<details>
<summary>The energy of the highest occupied state is called the Fermi Energy $E_F$</summary>

- Since only positive values of ${n_x , n_y , n_z}$ are allowed, the number of orbitals below $E_F$ can be found by counting the points inside the positive octant of a sphere of radius $R_F$
- Moreover, the distance between the points is 1, so the number of points within the octant is simply the volume of the octant

$$
\begin{aligned}\text{Number of Points}&=\frac{1}{8}\times \frac{4}{3}πR_F^3 \\\\ & = \frac{π}{6}\left(\frac{8m_{e}L^2}{h^2}\times E_F\right)^{\frac{3}{2}} \end{aligned}
$$

The Pauli Exclusion Principle tells us that the total number of electrons ( $N$ ) is twice that of the orbitals

$$
\begin{aligned}N  & = 2\times \frac{π}{6}\left(\frac{8m_{e}L^2}{h^2}\times E_F\right)^{\frac{3}{2}} \\\\ & = \frac{π}{3}\left(\frac{8m_{e}L^2}{h^2}\times E_F\right)^{\frac{3}{2}} \end{aligned}
$$

Rearranging for $E_F$

$$
E_F=\frac{h^2}{2m_e}\times \left(\frac{3}{8π}\times\frac{N}{L^3}\right)^{\frac{2}{3}}
$$

$L^3$ is just the volume of the box, so $\frac{N}{L^3}$ is equal to the density of electrons $\rho$

---

$$
\begin{aligned}E_F&=\frac{h^2}{2m_e}\times \left(\frac{3}{8π}\rho\right)^{\frac{2}{3}} \\\\ & = \frac{\hbar^2}{2m_e}\left(3π^2\rho\right)^{\frac{2}{3}}\end{aligned}
$$

</details>

Since $E_F=\frac{\hbar^2k_F^2}{2m_e}$, the Fermi wavevector (the radius of the Fermi sphere, $k_F=\frac{\pi}{L}R_F$) is

$$
k_F=\Big(3π^2\rho\Big)^{\frac{1}{3}}
$$

Note that since $L$ is very large, the energy difference between successive eigenvalues becomes very small. Therefore the quantization condition on $k$ is not very significant, and its main use is that it enables us to keep track of the number of eigenstates in a region of k space

### Distribution of Electrons

**Density of Available States**

The distribution of available orbitals in a material is not uniform across all energy levels, some energy levels may have a concentration of more degenerate orbitals

To quantitatively describe the distribution of these energy levels, we introduce the concept of the density of available states, denoted as $N(E)$

<details>
<summary>$N(E)$ represents the number of available states per unit energy at an energy of $E$, per unit volume</summary>

The density of state can be defined as the volume-normalized rate of change of the number of states with respect to energy
$$N(E)=\frac{1}{L^3}\frac{dN}{dE}$$

Substituting in the expression of $N$ derived earlier

$$N(E)=\frac{1}{L^3}\frac{dN}{dE} = \frac{1}{L^3}\frac{d}{dE}\frac{π}{3}\left(\frac{8m_{e}L^2}{h^2}\times E\right)^{\frac{3}{2}}$$

Performing the derivative gives us

---

$$N(E)=4π\left(\frac{2m_e}{h^2}\right)^{\frac{3}{2}}\times E^{\frac{1}{2}}$$

</details>

Plotting this function provides insight into the distribution of energy levels

![eps-4.png|450](/images/topics/electronic-properties-of-solids/eps-4.png)

**Fermi-Dirac distribution**

The Fermi-Dirac distribution, $P(E,T)$ , describes the probability that an electron will occupy a state $E$ at a finite temperature $T$

$$
P(E,T) = \frac{1}{1 + e^{\frac{E-E_{F}}{k_{B}T}}}
$$

- At $0 K$, $P(E,T)$ is 1 for $E<E_{F}$, but 0 for $E > E_{F}$ and $\frac{1}{2}$ at $E = E_F$

![electronic_properties_of_solid_5.png|250](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_5.png)

- With increasing temperature, the probability of electrons occupying energy levels of $E>E_F$ increases, resulting in a broadening of the distribution
  
  ![electronic_properties_of_solid_6.png|250](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_6.png)

We can generalize the initial definition of Fermi Energy to temperatures beyond absolute zero

- Formally, the Fermi-level, as defined by the Fermi-Dirac distribution, is the energy at which the probability of occupancy is $\frac{1}{2}$
- This is a characteristic that holds true at any temperature

The Fermi-Dirac distribution serves as the counterpart to the Boltzmann distribution, specifically tailored for fermions within a band of states

- For $E-E_F >> k_{B}T$, $P(E,T)$ reduces to the classical Boltzmann distribution
- This explains why the 'tail' of the distribution at elevated temperatures closely resembles the Boltzmann distribution

**Density of Occupied States**

Having constructed how available energy levels are distributed and how electrons are distributed at different energy and temperature, we are now in a position to devise the density of occupied states $N_O(E,T)$

- $N_O(E,T)$ is the number of occupied orbitals of energy $E$ at temperature $T$
- Mathematically, it is defined as the product of the density of available states and the Fermi-Dirac distribution

$$
N_O(E,T)=N(E)\times P(E,T)
$$

![electronic_properties_of_solid_7.png|250](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_7.png)

- Often we approximate electrons are only excited from occupied states into unoccupied states within a range of $\sim 2k_{B}T$ from $E_F$

**Effect of an Electric Field on Occupancy of States**

Recall that conduction fundamentally arises from the net movement of electrons

- To delve into the electron motion, let's transition our viewpoint from $k$-space to velocity space
- However, given the indirect relationships ( $p = \hbar k$ ) and ( $p = mv$ ) between $k$ and velocity via momentum, this spatial shift is essentially a rescaling process
- In simpler terms, there is no substantial qualitative distinction between the two spaces

The conduction property of solid emerges as a result of an external electric field

- In the absence of an external field, the Fermi sphere exhibits symmetry since electrons move in random directions with random velocities, resulting in an average velocity over the sphere of 0. Consequently, there is no net conduction

![electronic_properties_of_solid_8.png|250](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_8.png)

- The introduction of an external field induces an energy shift in electrons, moving them from states below $E_F$ in one direction to states above $E_F$ in another. This shift facilitates net electron motion (conduction) and gives rise to an asymmetric Fermi sphere

![electronic_properties_of_solid_9.png|250](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_9.png)

- Notably, the effectiveness of this process relies on the presence of unoccupied states above $E_F$

## Other Theories and Band Structure

In the following two models, we will adopt an assumption of a periodic potential described by the equation

$$
V = V_{0} + V_{1}\cos\left(\frac{2\pi x}{a}\right)\footnotesize\begin{cases}V_0 & \text{constant potential in Free-Electron theory} \\ V_1 & \text{amplitude of periodic potential} \\ a & \text{lattice spacing}\end{cases}
$$

- The potential is at its minimum when in proximity to the nuclei, as illustrated in the figure below
  
  ![electronic_properties_of_solid_10.png|250](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_10.png)

**Bloch's Theorem**

Since the potential is periodic, the solution to the differential equation must satisfy Bloch's theorem

- Bloch's theorem states that solutions to the Schrödinger equation in a periodic potential can be expressed as plane waves modulated by periodic functions

$$
\Psi_k(x)= e^{ikx} u(x)
$$

- $e^{ikx}$ is the plane wave, $u(x)$ is another periodic function with the periodicity of the lattice where $u(x)=u(x+a)$
- Bloch's theorem implies that the behavior of electrons in a crystal is determined by the interaction with the periodic potential of the crystal lattice

### Crystal-Orbital Theory

We treat crystal orbitals using LCAO approach and uses translational symmetry (due to unit cells) of the lattice to simplify them

- The atomic orbitals on each atom $\{\phi_{0}, \phi_{1}, \phi_{2}, \cdots \}$ now form the periodic part of the Bloch function, with atom $j$ sitting at $x=ja$

$$
\psi(x) = \sum_{j}e^{ikja}\phi_{j}(x)
$$

- Interesting phenomena arise when we consider the situation of $k=0$ and $k=\pm\frac{nπ}{a}$, where $n = 1,3,5,7,9\cdots$

$$
\boxed{\psi(x,k=0) = \sum_{j}e^{i(0)ja}\phi_{j}(x)=\sum_{j}\phi_{j}(x)} \\ \ \\ \boxed{\psi\left(x,k=\pm\frac{nπ}{a}\right) = \sum_{j}e^{\pm inπj}\phi_{j}(x)=\sum_{j}(-1)^j\phi_{j}(x)}
$$

- Their difference will be apparent once we expand the summation

$$
\boxed{\psi(x,k=0) =\phi_{1}(x)+\phi_{2}(x)+\phi_{3}(x)+\phi_{4}(x)+\phi_{5}(x)+\phi_{6}(x)+\cdots} \\ \ \\ \boxed{\psi\left(x,k=\pm\frac{nπ}{a}\right) =-\phi_{1}(x)+\phi_{2}(x)-\phi_{3}(x)+\phi_{4}(x)-\phi_{5}(x)+\phi_{6}(x)+\cdots}
$$

So far we have yet to specify which atomic orbital is used

- Suppose $\phi_j(x)$ is the $1s$ orbital for the $j^{th}$ atom
  
  ![electronic_properties_of_solid_11.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_11.png)
- Suppose $\phi_j(x)$ is the $2p_z$ orbital for the $j^{th}$ atom
  
  ![electronic_properties_of_solid_12.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_12.png)

$k=0$ and $k=\pm \frac{nπ}{a}$ are the two extremes, and we can in fact plot out how energies vary with $k$ values

![electronic_properties_of_solid_13.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_13.png)

- Due to the periodic nature of the lattice, we only need to plot $E(k)$ in that range to obtain all the information we need. By convention, the chosen range is $[-\frac{π}{a},+\frac{π}{a}]$ and is called the **first Brillouin zone**
- Moreover, since $k$ here is introduced as a quantum number, it is necessary to limit its value to $\frac{-π}{a}≤k<\frac{π}{a}$, so as not to duplicate crystal orbitals

![electronic_properties_of_solid_14.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_14.png)

- We can see that there is region of energy values that do not have a corresponding orbital

![electronic_properties_of_solid_15.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_15.png)

- The range of $E(k)$ (band dispersion) depends on the strength of neighboring AO interactions ($\sigma > \pi$)

**Extension to Two Dimensions**

In 2D, we have $k_x$ and $k_y$ and their values are independent of each other

- The Bloch Function in 2D for this model is now

$$
\psi(x,y) = \sum_{r,s}\exp(irk_{x}a + isk_{y}a)\phi_{r,s}(x,y)
$$

- And the wavelength in terms of $k_{x}, k_{y}$ is

$$
\lambda = \frac{2\pi}{|k|} = \frac{2\pi}{(k_{x}^{2} + k_{y}^{2})^{\frac{1}{2}}}
$$

The extra dimension allows for bonding and antibonding interactions to happen at the same time

![electronic_properties_of_solid_16.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_16.png)

- Therefore there is a unique set of values in the range $-\frac{\pi}{a} \leq k_{x}, k_{y} \leq \frac{\pi}{a}$
  
  ![electronic_properties_of_solid_17.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_17.png)
- In the $s$ band, $\Gamma < X (=Y) < M$ (The opposite is true for the $p$ band)

As $N(E)$ is proportional to the inverse slope of the bands

- Steep bands (large overlap) correspond to a small $N(E)$, and flat bands (small overlap) correspond to a large $N(E)$
  
  ![electronic_properties_of_solid_18.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_18.png)

### Nearly-Free Electron Theory

As the name suggests, we employ the same solutions from the Free-Electron Theory to the Nearly-Free Electron Theory

$$
\Psi(x)=e^{ikx}
$$

- The corresponding energy is therefore given by

$$
E=\frac{\hbar^2}{2m_e}\times k^2
$$

We can express the wavefunction in terms of sine and cosine functions using Euler's theorem

$$
\Psi(x)=e^{ikx}=\cos(kx)+i \ \sin(kx)
$$

- Interesting phenomena arise when one consider the wavefunction at $k=\pm\frac{nπ}{a}$, where $n$ is an integer

![electronic_properties_of_solid_19.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_19.png)

- At these k values, the cosine function has its maximum electron density at the atomic positions, whereas the sine function has zero electron density there

We can then plot the energy against $k$

![electronic_properties_of_solid_20.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_20.png)

- The dashed curve is the parabola given by $E=\frac{\hbar^2}{2m_e}\times k^2$ for electrons at constant potential
- The effect of the periodic potential is given by the blue curve, where the splitting at $k=\pm\frac{nπ}{a}$ is the energy difference between the sine and cosine function

![electronic_properties_of_solid_21.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_21.png)

We can think of the energy gaps in this model as being due to the strong interference of some electron wave in the lattice

- In fact, the corresponding wavelengths are those that satisfy the Bragg condition for diffraction of electrons by the lattice
- Bragg reflection as destructive interference occurs at $k = \pm \frac{n\pi}{a}$ as back-reflected waves appear, leading to forbidden zones with no states of a particular energy. The two waves have the same kinetic energy due to the same $k$ value, but different potential energies
- In this interpretation, the Brillouin zone boundary corresponds to the electron wavelength that satisfies Bragg condition

### Comparison of the Models

**Assumptions**

Crystal orbital theory assumes a strong periodic potential

- Electrons are more likely to be localized around nuclei in this situation
- This localization is crucial for the formation of distinct molecular orbitals associated with individual atoms or molecular groups

The nearly free electron model works best when the overlap is strong

- Atomic orbitals tend to lose their identities in this situation
- As a result, they behave more like free electrons

**Band Gap**

Crystal Orbital Theory

- Provides a chemical description where the band gaps arise from the energy difference between different atomic orbitals, or between bonding and antibonding combinations
- Band energy width determined by strength of atomic orbital interactions

The Nearly-Free Electron Theory

- Suggests that band gaps come from the interaction of free electrons with the periodic potential in a lattice
- Band energy width determined by the kinetic energy, $\frac{\hbar^2 k^2}{2m_e}$

**Different Orbitals**

Crystal Orbital Theory states that different LCAO are differentiated by different phases of atomic orbital combinations

- The Nearly-Free Electron Theory states that travelling waves are differentiated by different kinetic energies

**Applications**

- Crystal Orbital Theory is most appropriate for covalent bonding with strong couplings between atoms
- The Nearly-Free Electron Theory is most appropriate for metallic bonding

## Semiconductors

Electrical conductivity arises from partially filled band

- This is because electrons can move into unoccupied levels under influence of electric field, which results in net motion of charge
- This allows us to categorize solids into three different types based on their band structures
  
  ![electronic_properties_of_solid_22.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_22.png)

One way to differentiate conductors from semiconductors is to examine how their conductivity change with temperature

- A conductor's conductivity decreases with increasing temperature, as thermal vibrations (phonons) lead to an increase in scattering from ion cores and reduces electron mobility
- A semiconductor's conductivity increases exponentially with temperature due to promotion of electrons into empty band

**Optical Properties**

$$
\boxed{E = \hbar\omega = h\nu = \frac{hc}{\lambda}}
$$

- Photons with less energy than the band gap (wavelength longer than $\frac{hc}{E_g}$) cannot excite electrons into the conduction band, so they pass through the solid

The threshold for absorption is a method of determining $E_{g}$.

- Note: $E(\text{eV}) = \frac{1240}{\lambda(\text{nm})}$ .

There are two types of band gaps with regards to optical excitation

- Direct band gaps emerge when the maximum of the valence band and the minimum of the conduction band have the same $k$ value, which causes transition by light absorption and emission to be efficient
- Indirect band gaps emerge when the maximum of the valence band and the minimum of the conduction band have the different $k$ value, so an optical transition requires a change in momentum / $k$, which has to come from absorbing or emitting a phonon. This makes light absorption / emission inefficient

**Mechanism**

Conduction within semiconductors happens either via positive charge carrier or negative charge carrier, or both

- The negative charge carriers are the electrons, while the positive charge carriers are the vacant sites ( holes )
- Total current is sum of electron and hole currents
- Moreover, the conductivity is given by

$$
\sigma=n|e|\mu_e+p|e|\mu_h\footnotesize\begin{cases}\sigma & \text{conductivity} \\ n & \text{concentration of electrons in conduction band} \\ p & \text{concentration of holes in valence band} \\ \mu_e & \text{mobility of electron} \\ \mu_h & \text{mobility of hole}\end{cases}
$$

**Effective Mass**

Electrons in solids behave as though they have a different mass to that of a free electron

- We therefore define an effective mass for both electrons ( $m_e^*$ ) and holes ( $m_h^*$ )
- Effective masses of metals are similar to free electron mass but are very different for semiconductors

Effective mass has a huge implication on the energy levels $E$, which in turns affects the density of states $N(E)$

- Larger $m^*$ results in less curved $E(k)$, which means the energy goes up more slowly as k increases

$$
E=\frac{\hbar^2 k^2}{2m^*} \\ \ \\ \Downarrow \\ \ \\ m^* = \hbar^2 \left(\frac{d^2 E}{d k^2}\right)^{-1}
$$

- Since $N(E)\propto (m^*)^{\frac{3}{2}}E^{\frac{1}{2}}$, the density of states increases with increasing $m^*$, just as flat bands give a large $N(E)$
- Specifically, the size of $m_e^*$ and $m_h^*$ affects the conduction band and valence band respectively

**Electron Motions**

Drift motion of electrons due to an electric field can be described with Drude model

$$
v_d= \mu F \footnotesize\begin{cases}v_d & \text{drift velocity} \\ \mu & \text{mobility} \\ F & \text{electric field}\end{cases}
$$

- We can express $\mu$ as

$$
\mu=\frac{e\tau}{m^*_e}
$$

- $\tau$ is the average time between scattering
- $v_d$ and mobility increase with lower effective mass

Random motion due to thermal energy can be modelled using the kinetic theory of gases

$$
\text{KE}=\frac{1}{2}m_e^*v_t^2=\frac{3}{2}k_B T
$$

- Rearranging it gives us the expression for $v_t$

$$
v_t=\left(\frac{3k_B T}{m_e^*}\right)^{\frac{1}{2}}
$$

**Types of semiconductors**

There are two types of semiconductors, intrinsic and extrinsic

- The intrinsic semiconductor serves as the quintessential prototype in semiconductor physics, encapsulating all the essential characteristics inherent to this class of materials
- In contrast, extrinsic semiconductors can be envisioned as augmented versions of intrinsic semiconductors. They share the core attributes of intrinsic semiconductors but come with additional elements

### Intrinsic Semiconductor

The properties of semiconductors are characterized by two bands

![electronic_properties_of_solid_23.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_23.png)

- By convention, we define **$E_V =0$**, which gives rise to the relations

$$
E_V = 0 \\ \ \\E_C=E_g \\ \ \\ E_f = \frac{E_g}{2}+\frac{3}{4}k_B T\ln\left(\frac{m_h^*}{m_e^*}\right)
$$

- $E_f=\frac{E_g}{2}$ at $0K$ or when $m_h^*=m_e^*$
- In general $E_f≈\frac{E_g}{2}$ at modest temperatures

**Carrier Concentration**

The positive and negative charge carrier concentration are defined as

$$
n=\frac{1}{V}\int_{E_g}^{\infty}N_C(E)P(E,T)dE \\ \ \\ p=\frac{1}{V}\int_{-\infty}^{0}N_V(E)\Big[1-P(E,T)\Big]dE
$$

- $N_C$ and $N_V$ are the density of states in the conduction and valence band respectively

$$
N_C = \frac{V}{2π^2}\left[\frac{2m_e^*}{\hbar^2}\right]^{\frac{3}{2}}(E-E_g)^{\frac{1}{2}} \\ \ \\ N_V = \frac{V}{2π^2}\left[\frac{2m_h^*}{\hbar^2}\right]^{\frac{3}{2}}(-E)^{\frac{1}{2}}
$$

- $P(E,T)$ and $\Big[1-P(E,T)\Big]$ are the probabilities that a state is occupied or unoccupied

$$
P(E,T)=\frac{1}{1+e^{\frac{E-E_f}{k_B T}}}
$$

- Since the band gap in semiconductor is large such that $|E_C-E_f|>>k_B T$ and $|E_V-E_f|>>k_B T$, we can approximate the probabilities to

$$
P(E,T)≈e^{-\frac{E-E_f}{k_B T}} \ \ \text{for } E\geq E_g \\ \ \\ 1-P(E,T)≈e^{\frac{E-E_f}{k_B T}} \ \ \text{for } E\leq 0
$$

- Putting it all together, the concentrations of charge carriers are given by

$$
n=2\left(\frac{m_e^*k_B T}{2π\hbar^2}\right)^{\frac{3}{2}}e^{\frac{E_f-E_g}{k_B T}} \\ \ \\ p=2\left(\frac{m_h^*k_B T}{2π\hbar^2}\right)^{\frac{3}{2}}e^{\frac{-E_f}{k_B T}}
$$

The charge carrier concentration increases with temperature

- One may think that simply by converting the previous expressions to logarithmic form will allow us to plot a straight line graph of $\ln(n)$ or $\ln(p)$ against $\frac{1}{T}$
- Here $N_C$ and $N_V$ stand for the prefactors $2\left(\frac{m^*k_B T}{2π\hbar^2}\right)^{\frac{3}{2}}$ in front of the exponentials, called the effective densities of states

$$
\ln(n)=\frac{E_f-E_g}{k_B}\times\frac{1}{T}+\ln(N_C) \\ \ \\ \ln(p)=\frac{-E_f}{k_B}\times\frac{1}{T}+\ln(N_V)
$$

- However, the slope in both cases depends on $E_f$, which is a function of $T$, which will in turn make the plot non-linear
- To get around this, we simply have to acknowledge that $n=p$ in intrinsic semiconductors and perform some algebraic manipulation

$$
\boxed{\underbrace{n_i}_{\text{carrier concentration}}=n=p=\sqrt{np}=\underbrace{\sqrt{N_CN_V}}_{A}e^{\frac{-E_g}{2k_B T}}} \\ \ \\ \Downarrow \\ \ \\ \boxed{\ln(n_i)=\frac{-E_g}{2k_B}\times \frac{1}{T}+\ln(A)}
$$

- When we plot it out now, the graph will be essentially linear since the exponential term dominates over the weak $T^{\frac{3}{2}}$ dependence of $N_CN_V$
  
  ![electronic_properties_of_solid_24.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_24.png)

### Extrinsic Semiconductor

Intrinsic carrier concentrations in semiconductors are too low to yield the current densities required for most practical applications

- Orders of magnitude increases in concentration can be obtained by doping with electrically active impurities ( doping )

There are two types of doping

- n-type doping and p-type doping

**n-type doping**

n-type doping happens by fitting an impurity atom which has one more valence electron than the host atoms to fit in the lattice

- The impurity atom should have roughly the same size as the host so that it will fit into the structure without much difficulty

When the impurity atom is electrically neutral, the extra electron is loosely attracted to it

- This is because this electron is not really functioning in a valence bond to hold the crystal together
- Hence, its ionization energy is very small compared to those involved in bonding

We can easily promote this extra electron to the conduction band

- Upon promoting the electron, the impurity atom will bear a positive charge
- Since the positive ion left behind now has exactly the same number of electrons around it as the host atoms, no hole is formed
- In other words, the charge carriers that arise from this phenomenon are all negatively charged

We can model the behaviour of the electron using the Bohr model with two modifications

![electronic_properties_of_solid_25.png|150](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_25.png)

1. Including a dielectric constant ( $\epsilon$ ) of semiconductor

- We know that the orbits of the electrons must span across a few lattice sites since the ionization energy will be comparable to other electrons if it orbits close to the impurity atom
- The effective electric field experienced by the electron from the impurity atom is therefore shielded and a dielectric constant of the medium is needed to account for it

2. We use effective mass of electron

- This is because electrons behave as though they have a different mass in solids

Upon making the modification, we will obtain

$$
{\footnotesize\text{Donor } \bf{ionization} \text{ energy}}\\ \boxed{E_d=\frac{m_e^*e^4}{32π^2\epsilon^2\epsilon_0^2\hbar^2}} \\ \ \\ {\footnotesize\text{Bohr radius}}\\ \boxed{a=\frac{4\pi\epsilon\epsilon_0\hbar^2}{m_e^* e^2}}
$$

The introduction of the donor level changes the behaviour of the semiconductor

![electronic_properties_of_solid_26.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_26.png)

- Increased temperature leads to ionisation of the impurity electrons and thermal excitation into the conduction band, which give rise to conductivity

The carrier concentration varies with temperature

![electronic_properties_of_solid_27.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_27.png)

- In the extrinsic regime, the increase in carrier concentration is due to thermal excitation from donor levels to conduction band

$$
n=C \ e^{\frac{E_f-E_g}{k_BT}}
$$

- In the saturation regime, all donor levels are depleted and $n$ remains constant with increasing temperature

$$
n=\underbrace{\text{number of donor atoms}}_{N_D}
$$

- In the intrinsic regime, the increase in carrier concentration is due to thermal excitation from valence band to conduction band

$$
n_i=\sqrt{N_CN_V}e^{\frac{-E_g}{2k_B T}}
$$

It turns out the Fermi energy also varies drastically with temperature

![electronic_properties_of_solid_28.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_28.png)

- In the extrinsic regime, $E_f≈E_g-\frac{E_d}{2}$, halfway between the donor level and the conduction band
- In the saturation regime, $E_f$ decreases
- In the intrinsic regime, $E_f = \frac{E_g}{2}+\frac{3}{4}k_B T\ln\left(\frac{m_h^*}{m_e^*}\right)$

**p-type doping**

p-type doping happens by fitting an impurity atom which has one less valence electron than the host atoms to fit in the lattice

- The impurity atom should have roughly the same size as the host so that it will fit into the structure without much difficulty

When neutral, the impurity atom fails to fill up the bond structure in its neighbourhood

- Since the bonding within the lattice is very strong, completing the bond structure at the cost of a neighboring bond will only cost very little energy

We can easily promote electrons from the valence band to the acceptor level

- Upon promoting the electron, the impurity atom will bear a negative charge. But since the anion is fixed in place, it cannot carry charges
- In other words, the charge carriers that arise from this phenomenon are all positively charged holes from the valence band

We can model the behaviour of the holes using the Bohr model with two modifications

![electronic_properties_of_solid_29.png|150](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_29.png)

1. Including a dielectric constant ( $\epsilon$ ) of semiconductor

- We know that the orbits of the hole must span across a few lattice sites since the energy needed to promote an electron to the acceptor level will be comparable to that needed to the conduction band if it orbits close to the impurity atom
- The effective electric field experienced by the hole from the impurity atom is therefore shielded and a dielectric constant of the medium is needed to account for it

2. We use effective mass of hole

- This is because holes behave as though they have a different mass in solids

Upon making the modification, we will obtain

$$
{\footnotesize\text{Acceptor } \bf{ionization} \text{ energy}}\\ \boxed{E_a=\frac{m_h^*e^4}{32π^2\epsilon^2\epsilon_0^2\hbar^2}} \\ \ \\ {\footnotesize\text{Bohr radius}}\\ \boxed{a=\frac{4\pi\epsilon\epsilon_0\hbar^2}{m_h^* e^2}}
$$

- the ionization energy of the hole can be regarded as the energy needed to remove it by promoting an electron to fill it up

The introduction of the acceptor level changes the behaviour of the semiconductor

![electronic_properties_of_solid_30.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_30.png)

- Increased temperature leads to promotion of the valence band electrons to the acceptor level, which give rise to conductivity

The carrier concentration varies with temperature

![electronic_properties_of_solid_27.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_27.png)

- In the extrinsic regime, the increase in carrier concentration is due to thermal excitation from valence band to acceptor levels

$$
p=C \ e^{\frac{-E_f}{k_BT}}
$$

- In the saturation regime, all acceptor levels are full and $p$ remains constant with increasing temperature

$$
p=\underbrace{\text{number of acceptor atoms}}_{N_A}
$$

- In the intrinsic regime, the increase in carrier concentration is due to thermal excitation from valence band to conduction band

$$
n_i=\sqrt{N_CN_V}e^{\frac{-E_g}{2k_B T}}
$$

It turns out the Fermi energy also varies drastically with temperature

![electronic_properties_of_solid_31.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_31.png)

- In the extrinsic regime, $E_f≈\frac{E_a}{2}$, halfway between the valence band and the acceptor level
- In the saturation regime, $E_f$ increases
- In the intrinsic regime, $E_f = \frac{E_g}{2}+\frac{3}{4}k_B T\ln\left(\frac{m_h^*}{m_e^*}\right)$

**p-n Junction**

The free energy of the conduction band electrons depends on their concentration

- Upon some algebraic manipulation, we will obtain

$$
n=N_C e^{\frac{E_f-E_g}{k_B T}} \\ \ \\ \Downarrow \\ \ \\ \ln(n)=\ln(N_C)+\frac{E_f-E_g}{k_B T} \\ \ \\ \Downarrow \\ \ \\ E_f = E_g + k_B T \ln\left(\frac{n}{N_C}\right)
$$

- We can then compare it to the expression of chemical potential in solution

$$
\mu=\mu^o + k_B T\ln[A]
$$

- The free energy of electrons in the conduction band is given not by $E_g$ but by $E_f$
- **Electrical voltage is determined by difference in $E_f$ not band energies**

An interesting phenomenon arises when we connect a p-type semiconductor to an n-type semiconductor

- When they are separated, they have different Fermi energy because they clearly have different concentration of conduction band electrons
  
  ![electronic_properties_of_solid_32.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_32.png)
- Upon contact, the diffusion of carriers in the junction eliminates the holes and conduction electrons in that region, leading to a depletion layer with virtually no carriers
  
  ![electronic_properties_of_solid_33.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_33.png)
- Within the depletion layer, the ionised dopants are no longer balanced by carriers, and their charges set up a contact potential ( $\phi$ )
  
  ![electronic_properties_of_solid_34.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_34.png)
- Since Fermi energy is the same as free energy, they are aligned at equilibrium

Depending on the external voltage applied, the electronic motion, and hence the current, will differ greatly

**1. No bias ( equilibrium )**

![electronic_properties_of_solid_35.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_35.png)

- $I_{\text{diffusion}}$ is the current due to electrons (with sufficient energy) diffusing from n to p region
- $I_{\text{drift}}$ is the current due to the few electrons in the p region being swept to the n region by the built-in electric field in the junction

**2. Forward bias ( n-side made negative )**

![electronic_properties_of_solid_36.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_36.png)

- Voltage difference is reduced ( $\phi-V$ )
- More electrons diffuse from n to p region with net flow of electrons

**3. Reverse bias ( n-side made positive )**

![electronic_properties_of_solid_37.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_37.png)

- Voltage difference is increased ( $\phi+V$ )
- Fewer electrons diffuse from n to p region, so only the small drift current remains

We are now in a position to plot out how the current changes with applied voltage

![electronic_properties_of_solid_38.png|350](/images/topics/electronic-properties-of-solids/electronic_properties_of_solid_38.png)

- The current in the forward bias domain is given by

$$
I=I_{\text{diffusion}}-I_{\text{drift}}=I_0(e^{\frac{eV}{k_B T}}-1)≈I_0 \ e^{\frac{eV}{k_B T}}
$$

- The current in the reverse bias domain is given by

$$
I=I_{\text{diffusion}}-I_{\text{drift}}=I_0(e^{\frac{-eV}{k_B T}}-1)≈-I_0
$$

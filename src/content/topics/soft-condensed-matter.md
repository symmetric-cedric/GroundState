---
title: Soft Condensed Matter
teaser: Polymers, colloids, gels and glasses — why materials between liquid and solid flow, separate, self-assemble and get stuck.
drawsOn: []
---

## The Basics of Soft Matters

Soft condensed matter is a convenient term for materials that are in the 'middle ground' between simple liquid and crystalline solids

- These materials seem to behave in a way that is neither entirely solid-like nor entirely liquid-like, they are viscoelastic

### Putting the Soft in Soft Matter

Many materials can be classified as soft matter, but the materials that are usually of particular interest are polymers, colloids, liquid crystals, surfactants, and other mesoscopic constituents

- To truly understand what makes soft matter soft matter, we shall delve into the common characteristics of these materials and what is the chemistry that gives such characteristics to them

**Polymers**

Polymers are a mix of macromolecules that are made of monomers

- The number of monomers in a polymer is typically several thousands, and can be as large as tens of millions
- Depending on the chemical structure of the monomers and how they are put together, polymeric materials can have a variety of properties, ranging from soft rubbers to hard plastics

**Colloids**

Colloids are small solid particles or fluid droplets dispersed in other fluid

- The diameter of colloids is typically in the range of $1\ \text{nm}$ all the way to $1\ \mu\text{m}$, which is much larger than the size of atoms

Colloidal suspensions made of solid particles can have a variety of property depending on the concentration of colloids

- The suspension is fluid-like when the concentration is low, but ceases to flow when the particle concentration is too high
- The fluid-like state is called "sol", while the solid-like state is called "gel"

**Surfactants**

Surfactants are substances which reduce the surface tension of a liquid in which it is dissolved

- In the context of soft matter, we are particularly interested in their ability in forming micelles and inverted micelles

A typical surfactant molecule has a hydrophobic group and a hydrophilic group

![soft_condensed_matter_1.png|250](/images/topics/soft-condensed-matter/soft_condensed_matter_1.png)

- Due to this unique structure, they will assemble into micelle and inverted micelles when dissolved in aqueous solution and oil respectively
  
  ![soft_condensed_matter_2.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_2.png)
- The micelles can contain a large number of surfactant molecules, as large as millions or even billions of molecules

**Liquid Crystals**

Liquid crystals are materials where molecules form a semi-ordered state between crystal and liquid

- Molecules are packed orderedly in crystalline state and are arranged randomly in liquid state
  
  ![soft_condensed_matter_3.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_3.png)
- In the liquid crystalline state, the molecules are intermediately ordered between these two states
  
  ![soft_condensed_matter_4.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_4.png)

Liquid crystals form ordered structures that move together in a large unit

- Moreover, such movement can be controlled with relatively small electric field

**The Common Characteristic**

The examples of soft matter includes a large class of materials that are seemingly unconnected, but they all share one key characteristic

- What is common in all of them is that they are not atomic or molecular in nature. They are instead macromolecular aggregates where the structural units lie in the domain 1 nm to 1 micron
- Polymer molecules and colloidal particles typically consist of millions of atoms ; Molecules that make up surfactant and liquid crystals are not big, but they form ordered structures and move together as a large unit

The fact that soft matter consists of large molecule or assemblies of molecules gives rise to a few unique properties

**1. Large and disproportional response**

- Soft matter shows a large response to small perturbations
- Rubbers and gels are easily deformed, the optical properties of liquid crystal can be changed by applying a weak electric field

**2. Slow and non-equilibrium response**

- The collectivity of soft matter slows down their dynamics
- Consequently, the properties and dynamics of the non-equilibrium state are quite significant

**3. Fluctuations and Brownian Motion**

- Although typical structures in soft matter are larger than atomic sizes, they are small enough where the typical bond energies between structural units are comparable in size to thermal energies
- As a result, soft matter systems are still heavily influenced by random Brownian motions

**4. Spontaneous Self-Assembly**

- Interactions between building blocks of soft matter are relatively weak, so the subtle balance between entropy and energy yields rich phase behaviour in which complex structures arise spontaneously
- Structures of tremendous intricacy and complexity are put together without external intervention, driven solely by the second law of thermodynamics
- An important point to note is that during self-assembly, such as the folding of protein or the formation of micelles from surfactant, the molecule becomes more ordered and the local entropy decreases, however, the entropy of the entire system must increase by the second law

## Mechanical Properties of Soft Matter

One way to define whether a material is solid or liquid is by utilizing the concept of shear

- Since soft matter exists as a chimera of crystalline solid and simple liquid, we expect its response to shear stress to be a mix of both as well

Before we delve into how each material behaves differently to shear stress, it is important to recall some definitions

- Shear stress, $\bm\sigma$, is defined as the force per unit area that is created when a tangential force acts on a surface

$$
{\large\sigma}=\small\frac{\text{Tangential Force}}{\text{Cross-Sectional Area Parallel to Force}}
$$

![soft_condensed_matter_5.png|250](/images/topics/soft-condensed-matter/soft_condensed_matter_5.png)

- Shear strain, $\bm e$, is a direct consequence of shear stress. It is used to measure the change in angle between lines that were originally perpendicular and is defined as the ratio of the horizontal displacement ( $\Delta x$ ) to the height ( $\ell$ ) of the material

$$
e=\frac{\Delta x}{\ell}
$$

![soft_condensed_matter_6.png|250](/images/topics/soft-condensed-matter/soft_condensed_matter_6.png)

Having defined what shear stress and strain is, we can now introduce idealized models for solids and liquids

- The Hookean solid is characterized by its perfectly elastic behaviour
- The Newtonian liquid is characterized by its viscosity

### Idealized Extremes

**Hookean Solid**

The application of stress will produce a constant strain in response in all solids

![soft_condensed_matter_12.png|250](/images/topics/soft-condensed-matter/soft_condensed_matter_12.png)

- The shear strain is directly proportional to the shear stress if the solid is a Hookean solid

$$
\sigma\propto e
$$

- The proportionality constant is the shear modulus ( $G$ )

$$
\sigma=G \times e
$$

**Newtonian Liquid**

The application of stress will produce a time-dependent strain in response in all liquids

![soft_condensed_matter_13.png|250](/images/topics/soft-condensed-matter/soft_condensed_matter_13.png)

- The rate of change of shear strain with respect to time is directly proportional to the shear stress if the liquid is a Newtonian Liquid

$$
\sigma\propto\frac{d \ e}{dt}
$$

- The proportionality constant is the viscosity ( $\eta$ )

$$
\sigma=\eta\times\frac{d \ e}{dt}
$$

### Relaxation Time and Viscoelasticity

It turns out the relative timescale of stress applied plays a pivotal role in determining whether a material displays either viscous or elastic behavior

- This concept is often referred to as viscoelasticity, where all real condensed materials possess a degree of both elastic and viscous properties
- In most cases, simple liquids and solids typically exhibit primarily viscous or elastic responses, respectively. Yet, in the realm of soft matter, which resides between these two extremes, their behavior can shift between viscosity and elasticity based on the nature of the applied stress

The time-dependent viscoelastic nature of materials is intricately linked to the concept of relaxation time

- On a molecular level, relaxation time represents the duration required for molecules to revert to their equilibrium positions following a perturbation. This timescale is crucial in understanding how materials respond to external forces
  
  ![soft_condensed_matter_7.png|450](/images/topics/soft-condensed-matter/soft_condensed_matter_7.png)
- Viscoelasticity occurs when the timescale of a perturbation is on the order of magnitude of the relaxation time of soft matter

The response depends on how the timescale of the applied stress compares with the relaxation time

- When the applied stress occurs more rapidly than the relaxation time, the material's response leans towards elasticity. In this scenario, the material can quickly recover its original state, exhibiting an elastic behavior. It stores and releases energy efficiently, resulting in reversible deformations
- Conversely, if the applied stress unfolds more slowly than the relaxation time, the material's response tends to be viscous. In this case, the material doesn't have adequate time to fully regain its equilibrium, causing it to behave in a more liquid and viscous manner. It dissipates energy, and deformations are typically irreversible

The relaxation time of materials is intricately linked to the size of their building blocks, as described by the equation

$$
\tau≈\frac{a^2}{D}\begin{cases}\tau & \footnotesize\text{relaxation time} \\ a & \footnotesize\text{size of building block} \\ D & \footnotesize\text{Diffusion Coefficient}\end{cases}
$$

- From this equation, we can conclude that the larger the building block, the longer the relaxation time
- In general, simple liquids have very short relaxation times, typically on the order of picoseconds. Conversely, simple solids, such as crystalline materials, can have extraordinarily long relaxation times, extending to millions of years due to the rigidity of their atomic structure
- Soft matter, as noted earlier, encompasses materials with building blocks significantly larger than individual atoms but still small enough to follow Brownian motion. As a result, their relaxation times fall within the range of seconds to minutes. This characteristic allows soft matter to easily exhibit both elastic and viscous properties under various conditions

Viscoelastic materials show a combination of these two behaviors over a relaxation period

![soft_condensed_matter_11.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_11.png)

- Soft matter therefore possesses both an instantaneous shear modulus, $\bm G_0$, and an effective viscosity, $\eta_0$ and they are related by

$$
\eta_0≈G_0\times\tau
$$

- Over the relaxation period the shear strain keeps increasing, and the material's response changes from that of a Hookean solid to that of a Newtonian liquid

### Molecular Origin of Mechanical Response

As chemists, we are often more concerned with the microscopic world than the macroscopic one

- We will therefore delve into the mechanical response of matter at a molecular level
- Doing so will allow us to connect the macroscopic measurements with the microscopic properties

**Modeling Elastic Response**

In condensed matter, strong intermolecular interactions are prevalent. To model this, we'll consider building blocks connected by springs in a cubic lattice arrangement

![soft_condensed_matter_8.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_8.png)

Since we are modelling the stretching and compressing behaviour, it is convenient to introduce the concept of tensile stress, tensile strain and the Young Modulus

- Tensile stress is the force per unit area applied to a material, causing it to stretch or elongate

$$
\text{Tensile Stress}=\small\frac{\text{Force}}{\text{Cross-Sectional Area Normal to Force}}
$$

![soft_condensed_matter_9.png|250](/images/topics/soft-condensed-matter/soft_condensed_matter_9.png)

- Tensile strain is the resulting deformation or change in length, expressed as a ratio of the change in length to the original length

$$
\text{Tensile Strain}=\small\frac{\Delta \ell}{\ell}
$$

![soft_condensed_matter_10.png|250](/images/topics/soft-condensed-matter/soft_condensed_matter_10.png)

- The Young's Modulus, $E$, is a material property that quantifies a material's ability to resist deformation under tensile stress, providing a measure of a material's stiffness

$$
E=\frac{\text{tensile stress}}{\text{tensile strain}}
$$

We can now return to our model and derive an expression for the Young Modulus

- By applying Hooke's Law, we can determine the force on each spring when stretching the material from an interatomic distance of $a$ to $r$ is

$$
F=k(r-a)\begin{cases}F & \footnotesize\text{Force on each Spring} \\ k & \footnotesize\text{Spring Constant} \\ r & \footnotesize\text{Distance between Building Blocks} \\ a & \footnotesize\text{Equilibrium Distance between Building Blocks}\end{cases}
$$

- The area per spring is $a^2$, so the tensile stress is given by

$$
\text{Tensile Stress}=\frac{F}{A}=\frac{k(r-a)}{a^2}
$$

- The original length of the spring is $a$ and it is stretched to $r$, so the tensile strain is given by

$$
\text{Tensile Strain}=\frac{\Delta \ell}{\ell}=\frac{r-a}{a}
$$

- The Young Modulus is therefore given by

$$
E=\frac{\text{tensile stress}}{\text{tensile strain}}=\frac{\frac{k(r-a)}{a^2}}{\frac{r-a}{a}}=\frac{k}{a}
$$

In the expression $E=\frac{k}{a}$, $E$ represents a measurable macroscopic property, and $a$ denotes the desired microscopic property. To complete the equation, we need to derive an expression for $k$

- We shall begin by deriving an expression for the interatomic potential, which is just the integral of the force

$$
\begin{aligned}\overbrace{U(r)}^{\tiny\begin{matrix}\text{interatomic potential}\\ \text{as a function}\\ \text{of distance}\end{matrix}} &=\int{F \ \ dr}\\ &=\int{k(r-a) \ dr}\\ & = \text{Constant}+\frac{1}{2}k(r-a)^2\end{aligned}
$$

- Alternatively, we can also express the interatomic potential as a Taylor Series

$$
\begin{aligned}\small U(r) &= \overbrace{U(a)}^{\text{Constant}} + \overbrace{(r - a)\frac{dU}{dr}\Bigg|_a}^{\frac{dU}{dr}\big|_a= \ 0} + \frac{(r - a)^2}{2!}\frac{d^2U}{dr^2}\Bigg|_a + \overbrace{\frac{(r - a)^3}{3!}\frac{d^3U}{dr^3}\Bigg|_a + \frac{(r - a)^4}{4!}\frac{d^4U}{dr^4}\Bigg|_a + \ldots}^{\text{insignificant higher order terms}}\\\\ & ≈\text{Constant}+\frac{1}{2}(r-a)^2 \frac{d^2U}{dr^2}\Bigg|_a\end{aligned}
$$

- By comparing the two different expressions of the interatomic potential energy, we have found an expression for $k$

$$
\boxed{\begin{matrix}U(r) & =& \text{Constant}& \ \ \ +&\frac{1}{2}(r-a)^2& \ \ \ \times & k \\\\ U(r) & ≈& \text{Constant}& \ \ \ +&\frac{1}{2}(r-a)^2& \ \ \ \times& \frac{d^2U}{dr^2}\Big|_a \end{matrix}} \\ \ \\ \Downarrow \\ \ \\ \boxed{k≈\frac{d^2U}{dr^2}\Big|_a}
$$

- The magnitude of $\frac{d^2U}{dr^2}$ at the equilibrium position provides insights into the curvature of the potential energy curve and the bond strength, which, in turn, is related to the bond energy density

$$
k≈\frac{\epsilon}{a^2}\begin{cases}\epsilon & \footnotesize\text{bond energy} \\ a & \footnotesize\text{equilibrium interatomic distance}\end{cases}
$$

- Putting this expression back to our original equation will yield a new expression for Young's Modulus

$$
\boxed{E=\frac{k}{a}} \ \ \ \ \boxed{k≈\frac{\epsilon}{a^2}} \\ \ \\ \Downarrow \\ \ \\ \boxed{E≈\frac{\epsilon}{a^3}}
$$

From the derived expression, we can infer a direct relationship between the Young's Modulus, a measure of material stiffness, and bond energy density

- This relationship has intuitive implications: materials with a high density of strong bonds tend to be stiff, whereas materials with a low density of weak bonds tend to exhibit flexibility

**Modeling Viscosity**

Thinking of elastic moduli in terms of energy densities clarifies why even flowing materials can possess an instantaneous shear modulus

- Applied stress deforms the material, elevating its energy state above the unstressed equilibrium
- In a perfect crystalline solid, stress relief necessitates wholesale atomic rearrangements. Conversely, in a liquid, individual particle motions can alleviate stress without the need for collective particle movements

We can gain a deeper understanding by envisioning a particle trapped in a high-energy state due to its neighboring particles

![soft_condensed_matter_14.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_14.png)

- To reduce its energy, the confined particle can break free from its confinement through a thermally activated jump to a lower-energy location

![soft_condensed_matter_15.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_15.png)

- The time it takes for such a jump to occur is the relaxation time, denoted as $\tau$

By connecting the relaxation time to this physical process, we can derive an expression for it

- The vibrating particle within its cage has a characteristic frequency $\nu$, and it faces an energy barrier $E_A$ that it must surmount to escape the cage
- The particle attempts to escape about $\nu$ times per second, and the Boltzmann factor gives the fraction of attempts that succeed, so we can estimate $\tau$ as

$$
\tau≈\frac{1}{\nu}e^{\frac{E_A}{kT}}
$$

We can take this one step further and relate it to viscosity

- Combining the equation relating effective viscosity and relaxation time and the one above, we derived a new expression for viscosity

$$
\boxed{\eta_0≈G_0 \tau} \ \ \ \ \boxed{\tau≈\frac{1}{\nu}e^{\frac{E_A}{kT}}} \\ \ \\ \Downarrow \\ \ \\ \boxed{\eta_0=\frac{G_0}{\nu} e^{\frac{E_A}{kT}}}
$$

The relaxation process in soft matter is primarily governed by diffusion, which is an activated process

- Greater activation energies lead to longer relaxation times, a higher viscosity and a more elastic response. Soft matter resides in this middle ground, where the relaxation time, determined by activation energy, is a key indicator of viscoelastic behavior
- Notably, the activation energy for diffusive processes tends to rise as we transition from liquids to soft matter to solids/glasses

## Phase Separation in Soft Matter

As mentioned earlier, one of the distinctive features of soft materials is their remarkable ability to self-assemble

- This self-assembly often takes place during a phase transition, where a quantitative change in the external environment results in a qualitative transformation of the soft material itself

Interestingly, merely knowing which equilibrium phases possess the lowest free energy is insufficient for predicting the structure of soft materials

- This is because the fact that a system will assume a certain minimum energy structure at equilibrium does not guarantee an instantaneous transition to a new structure during a phase transition
- To fully comprehend the process, one must also have a grasp of the kinetics involved in the phase ordering and disordering

**Model**

In our approach, we adopt a lattice model that organizes all particles within the two liquids in a grid-like structure

- In the context of modeling liquids, this lattice doesn't conform to the regular, well-defined patterns found in crystalline structures
- The model serves as a discrete representation of the system, with each lattice site being uncorrelated and each having $z$ nearest neighbors

We employ Mean-Field Theory to construct equilibrium phase diagrams for phase transitions in soft matter

- Mean-Field Theory neglects quantum mechanical effects and assumes a lack of fluctuations in concentration
- Our analysis is carried out within the canonical ensemble

In our investigation, we consciously select the $(T, V, n)$ ensemble as opposed to the $(T, P, n)$ ensemble

- In this ensemble, temperature $T$, volume $V$, and the number of particles $n$ are the key parameters that dictate the system's behavior
- This choice allows us to construct a lattice model that mirrors the key aspects of solution behavior without unnecessary complexities

**Free Energy**

With our deliberate choice of the $(T, V, n)$ ensemble, the Helmholtz energy ( $A$ ) emerges as the ideal candidate for predicting the miscibility of two liquids

- Our goal is to compare the size of the Helmholtz energy of two liquids mixing ( $A_{\text{mix}}$ ) and the Helmholtz energy of the two liquids remaining separate ( $A_{\text{sep}}$ )
- To calculate the Helmholtz energies, we need to calculate the corresponding entropy and internal energy

$$
A_{\text{mix}}=U_{\text{mix}}-TS_{\text{mix}} \\ \ \\ A_{\text{sep}}=U_{\text{sep}}-TS_{\text{sep}}
$$

To see whether mixing is spontaneous or not, we will need the change in Helmholtz energy

$$
\Delta A = A_{\text{mix}} - A_{\text{sep}}
$$

- Hence, we can also express it as

$$
\Delta A = \underbrace{\Delta U}_{U_{\text{mix}} - U_{\text{sep}}} - T \underbrace{\Delta S}_{S_{\text{mix}} - S_{\text{sep}}}
$$

At this stage, our primary focus lies in understanding how the system's behavior changes concerning relative composition, rather than temperature or total volume

- To achieve this, we will normalize $\Delta A$ by dividing it by two key quantities: Boltzmann's constant times temperature ( $k_BT$ ) and the total number of moles ( $n$ )
- This normalization allows us to obtain dimensionless quantities, making them comparable across systems with varying temperatures and volumes
- Our objective is then to find the corresponding dimensionless values for both the changes in internal energy ( $\Delta U$ ) and entropy ( $\Delta S$ )

$$
\begin{aligned}\frac{\Delta A}{nk_BT} & =\frac{\Delta U - T\Delta S}{nk_B T} \\\\ & = \frac{\Delta U}{nk_BT}-\frac{\Delta S}{nk_B}\end{aligned}
$$

**Entropy**

The entropy of mixing the solution can be calculated using the Boltzmann equation

$$
S_{\text{mix}}=k_B \ln(\Omega) \begin{cases}S_\text{mix} & \footnotesize\text{entropy of mixing} \\ k_B & \footnotesize\text{Boltzmann Constant} \\ \Omega & \footnotesize\text{Multiplicity}\end{cases}
$$

- Utilizing the concept of combinatorics, we can expand the multiplicity in terms of the number of particles

$$
S_{\text{mix}}=k_B \ln\left(\frac{n!}{n_1! \times n_2!}\right)\begin{cases}n & \footnotesize\text{total number of particles} \\ n_1 & \footnotesize\text{number of particles from liquid 1} \\ n_2 & \footnotesize\text{number of particles from liquid 2}\end{cases}
$$

- Using logarithmic properties and the Stirling's approximation ( $\ln(M!)≈M\ln(M)-M$ ), we can expand the expression

$$
\begin{aligned} S_{\text{mix}} & = k_B \ln\left(\frac{n!}{n_1! \times n_2!}\right) \\\\ & = k_B \ln(n!)-k_B \ln(n_1!)-k_B \ln(n_2!) \\\\ & ≈ k_B [ n\ln(n)-n ] - k_B [ n_1\ln(n_1)-n_1 ] - k_B [ n_2\ln(n_2)-n_2 ] \\\\ & = k_B [ n\ln(n) - n_1\ln(n_1)-n_2\ln(n_2) ] \\\\ & = k_B [ ( n_1 + n_2 )\ln(n) - n_1\ln(n_1)-n_2\ln(n_2) ] \\\\ & = k_B [ n_1\ln(n) - n_1\ln(n_1) + n_2\ln(n)-n_2\ln(n_2) ] \\\\ & = k_B \left[ n_1\ln\left(\frac{n}{n_1}\right) + n_2\ln\left(\frac{n}{n_2}\right) \right] \\\\ & = -k_B \left[ n_1\ln\left(\frac{n_1}{n}\right) + n_2\ln\left(\frac{n_2}{n}\right) \right] \end{aligned}
$$

- We can express it in terms of mole fraction instead

$$
\begin{aligned} S_{\text{mix}} & = -k_B \left[ n_1\ln\left(x_1\right) + n_2\ln\left(x_2\right) \right] \\\\ & = -k_B \left[ n\times x_1\ln\left(x_1\right) + n\times x_2\ln\left(x_2\right) \right] \\\\ & = -n k_B \left[ x_1\ln\left(x_1\right) + x_2\ln\left(x_2\right) \right] \\\\\end{aligned}
$$

The entropy of the separated solution is just the sum of entropy of the two liquids

$$
S_{\text{sep}}=S_1 +S_2
$$

- Using the above derived expression, we can conclude that the entropy of pure liquid is zero

$$
S_1 = -n k_B [ \ x_1\underbrace{\ln(\overbrace{x_1}^{x_1 \  = \ 1})}_{ = \ 0} + \underbrace{\overbrace{x_2}^{ x_2 \ = \ 0}\ln\left(x_2\right)}_{ = \ 0}] = 0 \\ \ \\ S_2 = -n k_B [ \ \underbrace{\overbrace{x_1}^{ x_1 \ = \ 0}\ln\left(x_1\right)}_{ = \ 0} + x_2\underbrace{\ln(\overbrace{x_2}^{x_2 \  = \ 1})}_{ = \ 0} ] = 0
$$

- Hence, the entropy of the separated solution is zero

$$
S_{\text{sep}}=0
$$

We are most concerned about the dimensionless change in entropy

$$
\frac{\Delta S}{nk_B} = \frac{S_{\text{mix}}-S_{\text{sep}}}{nk_B}
$$

- Substituting the corresponding terms will give us

$$
\begin{aligned}\frac{\Delta S}{nk_B} &=\frac{-n k_B \left[ x_1\ln\left(x_1\right) + x_2\ln\left(x_2\right) \right]-0}{nk_B} \\\\ & = -\Big[ x_1\ln\left(x_1\right) + x_2\ln\left(x_2\right) \Big] \end{aligned}
$$

**Internal Energy**

The internal energy of mixing in a solution can be approximated by summing the contact interactions between pairs of nearest neighbors in the mixture

- In the case of a lattice solution with two components, denoted as 1 and 2, the possible types of contact are 1–1, 1–2, and 2–2
  
  ![soft_condensed_matter_16.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_16.png)
- The total energy can be expressed as the sum of individual contact energies over these three types of contacts

$$
U_{\text{mix}}=\lambda_{11}u_{11}+\lambda_{12}u_{12}+\lambda_{22}u_{22} \begin{cases}\lambda_{11} & \footnotesize\text{number of 1–1 bonds} \\ u_{11} & \footnotesize\text{bond energy of 1–1 bonds} \\\\ \lambda_{12} & \footnotesize\text{number of 1–2 bonds} \\ u_{12} & \footnotesize\text{bond energy of 1–2 bonds} \\\\ \lambda_{22} & \footnotesize\text{number of 2–2 bonds} \\ u_{22} & \footnotesize\text{bond energy of 2–2 bonds}\end{cases}
$$

- We know that each bond uses up two contact sides

![soft_condensed_matter_17.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_17.png)

- Since each lattice site has $z$ immediate neighbours, the total number of sides for particle 1 and 2 are $n_1\times z$ and $n_2\times z$ respectively. We can then relate them to the number of bonds

$$
zn_1 = 2\times\lambda_{11}+\lambda_{12} \\ \ \\ zn_2 = 2\times\lambda_{22}+\lambda_{12}
$$

- We can then express $\lambda_{ii}$ in terms of $n_i$

$$
\boxed{\lambda_{11}=\frac{zn_1-\lambda_{12}}{2}} \ \ \ \ \ \boxed{\lambda_{22}=\frac{zn_2-\lambda_{12}}{2}}
$$

- Substituting this back to our original equation will give us

$$
\begin{aligned}U_{\text{mix}} & =\frac{zn_1-\lambda_{12}}{2}u_{11}+\frac{zn_2-\lambda_{12}}{2}u_{22}+\lambda_{12}u_{12} \\\\ & = \left(\frac{u_{11}}{2}\right)zn_1+\left(\frac{u_{22}}{2}\right)zn_2+\left(u_{12}-\frac{u_{11}+u_{22}}{2}\right)\lambda_{12}\end{aligned}
$$

- The probability of a particle $i$ appearing on a site is $\frac{n_i}{n}$, so the average number of particle $i$ being the immediate neighbour of any site is $z\times\frac{n_i}{n}$. Therefore, the total number of contacts between particles 1 and 2 is $n_1\times z\times\frac{n_2}{n}$

$$
\begin{aligned}\lambda_{12} & =\frac{zn_1n_2}{n} \\\\ & =znx_1x_2 \end{aligned}
$$

- Substituting this back to the main equation will give us the final expression

$$
\begin{aligned}U_{\text{mix}} & = \left(\frac{u_{11}}{2}\right)zn_1+\left(\frac{u_{22}}{2}\right)zn_2+\left(u_{12}-\frac{u_{11}+u_{22}}{2}\right)znx_1x_2 \\\\ & = \frac{z}{2}\Big[u_{11}n_1+u_{22}n_2+\left(2u_{12}-u_{11}-u_{22}\right)nx_1x_2\Big] \end{aligned}
$$

The internal energy of the separated solution can be calculated by summing the internal energies of the individual liquids

$$
U_{\text{sep}}=U_1+U_2
$$

- The internal energy of each liquid is determined by the sum of bond energies

$$
U_1 = \lambda_{11} u_{11} = \frac{zn_1-\overbrace{\lambda_{12}}^{ = \ 0}}{2} u_{11} = \frac{zn_1u_{11}}{2} \\ \ \\ U_2 = \lambda_{22} u_{22} = \frac{zn_2-\overbrace{\lambda_{12}}^{ = \ 0}}{2} u_{22} = \frac{zn_2u_{22}}{2}
$$

- Therefore, the total internal energy of the separated solution is given by

$$
\begin{aligned}U_{\text{sep}}&=\frac{zn_1u_{11}}{2}+\frac{zn_2u_{22}}{2} \\\\ & = \frac{z}{2}\Big[u_{11}n_1+u_{22}n_2\Big]\end{aligned}
$$

We are most concerned about the dimensionless change in internal energy

$$
\frac{\Delta U}{nk_BT} = \frac{U_{\text{mix}}-U_{\text{sep}}}{nk_BT}
$$

- By substituting the relevant terms, we obtain

$$
\begin{aligned}\frac{\Delta U}{nk_BT} & =\frac{\frac{z}{2}\Big[u_{11}n_1+u_{22}n_2+\left(2u_{12}-u_{11}-u_{22}\right)nx_1x_2\Big] - \frac{z}{2}\Big[u_{11}n_1+u_{22}n_2\Big]}{nk_BT} \\\\ & = \frac{z}{2k_BT}\left(2u_{12}-u_{11}-u_{22}\right)x_1x_2 \end{aligned}
$$

- We shall define a dimensionless quantity known as the Flory-Huggins parameter $\chi$, which represents the energy change in units of $k_BT$ when a molecule of component 1 is transferred from an environment of pure liquid 1 to an environment of pure liquid 2

$$
\boxed{\chi\equiv \frac{z}{2k_BT}\left(2u_{12}-u_{11}-u_{22}\right)} \\ \ \\ \Downarrow \\ \ \\ \frac{\Delta U}{nk_BT}=\chi x_1x_2
$$

### Free Energy vs Composition

**Shape of the Curve**

We have derived an expression of how the normalized change in entropy varies with composition

$$
\frac{\Delta S}{nk_B}=-\Big[ x_1\ln\left(x_1\right) + x_2\ln\left(x_2\right) \Big]
$$

- Since $x_1$ and $x_2$ must be between $1$ and $0$, their logarithms are negative, so $\frac{\Delta S}{nk_B}$ must be positive at any composition
  
  ![soft_condensed_matter_18.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_18.png)
- This makes intuitive sense because mixing is entropically favoured

We have derived an expression of how the normalized change in internal energy varies with composition

$$
\frac{\Delta U}{nk_BT}=\chi x_1x_2
$$

- The shape of the curve depends solely on $\chi$
  
  ![soft_condensed_matter_19.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_19.png)
- When $\chi < 0$, mixing is energetically favorable ; When $\chi =0$, ideal mixing occurs ; When $\chi > 0$, mixing is energetically unfavorable

Using the expression of normalized change in entropy and internal energy, we can derive an expression for the normalized change in Helmholtz energy

$$
\frac{\Delta A}{nk_B T}=x_1\ln(x_1)+x_2\ln(x_2)+\chi x_1 x_2
$$

- The shape of the curve depends solely on $\chi$
  
  ![soft_condensed_matter_20.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_20.png)
- The curve exhibits a single minimum at $x_1=x_2=0.5$ for $\chi<2$ ; The curve has two minima and one maximum when $\chi>2$

**Separated vs Mixed**

To predict whether mixing is spontaneous, we need to compare the value of the free energy of the mixed and the separated situation

- Now that we have plotted it out, we should be able to make the comparison graphically
- Since we are dealing with binary systems, we only need to know the mole fraction of one component

We can determine the free energy of separation from the curve

- Let us consider a situation where a mixture with mole fraction $z_1$ separates into two phases ( Phase $\alpha$ and Phase $\beta$ )
- The total free energy will just be the weighted sum of free energy of the two phases

$$
A_{\text{sep}}(z_1)=V_{\alpha}A_{\text{mix}}(x_{\alpha,1})+V_{\beta}A_{\text{mix}}(x_{\beta,1})\begin{cases} A_{\text{sep}} & \footnotesize\text{Function of Total Helmholtz Energy} \\ A_{\text{mix}} & \footnotesize\text{Function of Helmholtz Energy of Mixture} \\ z_1 & \footnotesize\text{Total Mole Fraction of Component 1} \\ x_{\alpha,1} & \footnotesize\text{Mole Fraction of Component 1 in Phase }\alpha \\ x_{\beta,1} & \footnotesize\text{Mole Fraction of Component 1 in Phase }\beta \\ V_{\alpha} & \footnotesize\text{Volume Fraction of Phase }\alpha \\ V_{\beta} & \footnotesize\text{Volume Fraction of Phase }\beta \end{cases}
$$

- The Volume fraction can be expressed in terms of mole fractions

$$
z_1 = V_\alpha x_{\alpha,1} + V_\beta x_{\beta,1} \\ \ \\ \boxed{V_{\alpha}=\frac{z_1-x_{\beta , 1}}{x_{\alpha , 1}-x_{\beta , 1}}} \ \ \ \ \ \boxed{V_{\beta}=\frac{x_{\alpha , 1}-z_1}{x_{\alpha , 1}-x_{\beta , 1}}}
$$

- Substituting that back to the original equation will give us

$$
A_{\text{sep}}(z_1)=\frac{z_1-x_{\beta , 1}}{x_{\alpha , 1}-x_{\beta , 1}}A_{\text{mix}}(x_{\alpha,1})+\frac{x_{\alpha , 1}-z_1}{x_{\alpha , 1}-x_{\beta , 1}}A_{\text{mix}}(x_{\beta,1})
$$

- Graphically, this means that we can read off $A_{\text{sep}}(z_1)$ by drawing a line in between $A_{\text{mix}}(x_{\alpha,1})$ and $A_{\text{mix}}(x_{\beta,1})$

![soft_condensed_matter_21.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_21.png)

We are now in a position to graphically determine whether separating or staying mixed has a lower free energy

- If the line is above the curve, the separated state has a higher free energy ; If the line is below the curve, the separated state has a lower free energy
  
  ![soft_condensed_matter_22.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_22.png)

**A Pair of Balls**

Imagine all physical and chemical systems as a pair of balls placed upon a free energy curve, with each ball symbolizing the mole fraction of a specific component in distinct phases of the system

Mixing of Phases :

- When two initially separated balls converge to the same point on the curve, it signifies the mixing of two phases

![soft_condensed_matter_23.png|550](/images/topics/soft-condensed-matter/soft_condensed_matter_23.png)

- This phenomenon can be rationalized by considering that the two phases now possess identical compositions, effectively blending into one another

Phase Separation :

- Conversely, when two initially overlapping balls move apart from each other, it indicates the separation of a single phase into two
  
  ![soft_condensed_matter_24.png|550](/images/topics/soft-condensed-matter/soft_condensed_matter_24.png)
- This can be conceptualized as the divergence of two regions within the system, each with a distinct composition

Since all systems have the tendency to lower their free energies, we can predict the direction of spontaneity based on the curvature of the position the system is at

Note that the pair of balls must always roll in opposite directions because their movement represents the changes in the composition of the system

- When one ball moves in a particular direction, indicating an increase in the mole fraction of a component in one phase, the other ball moves in the opposite direction, signifying a decrease in the mole fraction of the same component in the other phase
- This reciprocal motion serves as a clear illustration of the material balance principle that guides the redistribution of components within the system

### Binodal and Spinodal Points

**Global Stability and Binodal Points**

Let's delve into the quest for the most thermodynamically stable state by varying the total mole fraction of component 1, $z_1$

![soft_condensed_matter_25.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_25.png)

In the red regions, the most thermodynamically stable course of action is to remain as a single phase

![soft_condensed_matter_26.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_26.png)

- This arises from the necessity for the pair of balls to roll in opposite directions, leading to one of the balls attaining a higher free energy state than before
  
  ![soft_condensed_matter_27.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_27.png)

In the green regions, the most thermodynamically stable course of action is to undergo separation into two phases

![soft_condensed_matter_28.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_28.png)

- It's noteworthy that the specific values of $z_1$ within the green zone don't alter the outcome; as long as it's within this region, the system will inevitably decompose into the two valleys, each characterized by the respective mole fraction $x_{\alpha, 1}$ and $x_{\beta, 1}$

The delineating points between the red and green zones are referred to as **binodal points**

![soft_condensed_matter_29.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_29.png)

- They mark the thermodynamic thresholds where the system transitions between the stability of a single phase and the propensity to separate into two distinct phases

**Local Stability and Spinodal Points**

Let's journey back to the green zone, where we've established that phase separation is consistently thermodynamically favorable and dissect this area further into two distinct zones

![soft_condensed_matter_30.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_30.png)

- In our exploration of thermodynamic stability, we inadvertently skipped the crucial question of how we transition between states
- When delving into the kinetics of phase separation, understanding how minor composition fluctuations impact the system becomes paramount

In the **blue region**, even the slightest composition fluctuation results in a reduction in free energy

![soft_condensed_matter_31.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_31.png)

- This implies that phase separation is both thermodynamically and kinetically favorable when $z_1$ resides in the blue region

In the **purple regions**, any minute deviation in composition leads to an increase in free energy

![soft_condensed_matter_32.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_32.png)

- Consequently, phase separation is both thermodynamically and kinetically unfavorable when $z_1$ is situated in the purple regions
- Here, an energy barrier must be overcome to reach the global energy minimum associated with phase separation, rendering the single-phase mixture in these regions **metastable**

The demarcation points between the blue and purple regions are known as spinodal points

![soft_condensed_matter_33.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_33.png)

- Mathematically, these points are defined as inflection points, indicating the transition between concave up and concave down

$$
\frac{d^2 A(x_1 = \footnotesize\text{Spinodal Point})}{dx_1^2}=0
$$

In summarizing the insights gleaned above, we can categorize the free energy curve into three distinctive regions

![soft_condensed_matter_34.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_34.png)

**Blue Region**

- Both thermodynamically and kinetically favorable for phase separation
- When $z_1$ is in this region, there will always be two distinct phases

**Purple Regions**

- Thermodynamically inclined toward phase separation, but kinetics pose a hindrance
- The number of phases, when $z_1$ resides here, hinges on initial conditions and the presence of perturbations

**Red Regions**

- Both thermodynamically and kinetically unfavorable for phase separation
- When $z_1$ occupies these regions, a singular homogeneous mixture persists

As the Flory-Huggins parameter ( $\chi$ ) dictates the curve's shape, it contributes significantly to the discussion

- When $\chi < 2$, there will only be one minimum. Consequently, no spinodal points exist, and the entire curve resides in the red region, resulting in mixing across all compositions

![soft_condensed_matter_35.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_35.png)

- In contrast, when $\chi \geq 2$, two minima emerge. This signifies the existence of two spinodal points, dividing the curve into three distinct zones

![soft_condensed_matter_36.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_36.png)

### From Free Energy Curve to Phase Diagrams

**Temperature and the Flory-Huggins Parameter**

Until now, our discourse has revolved around composition variations, keeping the temperature constant

- However, it's evident that temperature plays a pivotal role in influencing phase separation, prompting us to introduce another dimension to our exploration

The contour of the free energy curve is inherently shaped by the Flory-Huggins parameter, a factor intricately tied to temperature

$$
\chi\equiv \frac{z}{2k_BT}\left(2u_{12}-u_{11}-u_{22}\right)
$$

- As the temperature increases, the Flory-Huggins parameter decreases, indicated by the elimination of a minimum in the free energy versus composition curve

![soft_condensed_matter_37.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_37.png)

The critical temperature, denoted as $T_C$, marks the point at which one of the two minima ceases to exist in the free energy curve

- This critical temperature corresponds to the condition where $\chi$ attains a value of $2$
- In a qualitative sense, it signifies the temperature at which binodal and spinodal points coincide
- At and above the critical temperature, mixing becomes inevitable across all compositions

**The Phase Diagram**

We can extend our understanding by constructing a phase diagram using the familiar free energy curve

- This involves a simple transformation, where we replace the y-axis representing free energy with the temperature axis
- The phase diagram essentially becomes a visual representation of how the system's composition and temperature interact to dictate its stability and phase behavior

We can start by constructing the traditional phase diagram that we are already acquainted with

- For any specific temperature, we identify two binodal points that precisely delineate the beginning and end of phase separation. These points can be mapped on the phase diagram

![soft_condensed_matter_38.png|450](/images/topics/soft-condensed-matter/soft_condensed_matter_38.png)

- This process is systematically repeated across various temperatures below the critical temperature

![soft_condensed_matter_39.png|450](/images/topics/soft-condensed-matter/soft_condensed_matter_39.png)

- By aggregating all these temperature-specific binodal points, we create the binodal curve

![soft_condensed_matter_40.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_40.png)

- This resulting phase diagram serves as a comprehensive guide, providing insights into whether phase separation or mixing is thermodynamically favored at any given temperature and composition

We can take this further and incorporate kinetic information into the phase diagram

- For a specific temperature, we pinpoint two spinodal points that precisely mark the commencement and culmination of the metastable region. These points can be mapped on the phase diagram

![soft_condensed_matter_41.png|450](/images/topics/soft-condensed-matter/soft_condensed_matter_41.png)

- This systematic process is then reiterated across various temperatures below the critical temperature

![soft_condensed_matter_42.png|450](/images/topics/soft-condensed-matter/soft_condensed_matter_42.png)

- By consolidating all these temperature-specific spinodal points, we establish the spinodal curve

![soft_condensed_matter_43.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_43.png)

- This resultant phase diagram provides us with both thermodynamic and kinetic insights

**Mathematical Definitions**

To enhance the precision of our language, we can introduce mathematical definitions to our phase diagram

- Our free energy curve is symmetric about $x_1=0.5$, so the line joining the two valleys is horizontal and the binodal points sit exactly at the minima. The binodal line can therefore be expressed as

$$
\frac{d\frac{\Delta A}{n k_{B}T}}{dx_{1}} = \chi - 2x_{1}\chi -\ln(1-x_{1})+\ln(x_{1}) = 0
$$

- As spinodal points are associated with the inflection points of the free energy curve, the spinodal line is defined by

$$
\frac{d^2\frac{\Delta A}{n k_{B}T}}{dx_{1}^2} = -2\chi + \frac{1}{1-x_{1}} + \frac{1}{x_{1}} = 0
$$

- The critical point, where the spinodal and binodal curves merge, can be determined by the condition

$$
\frac{d^3\frac{\Delta A}{n k_{B}T}}{dx_{1}^3} = 0
$$

The Flory-Huggins parameter can be easily derived from the spinodal in terms of composition

$$
\chi = \frac{1}{2}\frac{1}{(1-x_{1})x_{1}}
$$

- When the Flory-Huggins parameter is large, and the mole fraction becomes small ($x_{1} \rightarrow 0$), utilizing the binodal expression yields

$$
\boxed{\chi \approx -\ln(x_{1})}  \ \ \ \Rightarrow \ \ \ \boxed{x_{1} \approx e^{-\chi}}
$$

- This gives the limiting solubility of one liquid in the other when they are strongly immiscible (large $\chi$)

### Mechanism of Phase Separation

We have established that there are two regions that are capable of undergoing phase separation

![soft_condensed_matter_44.png|470](/images/topics/soft-condensed-matter/soft_condensed_matter_44.png)

- The region within the spinodal points or spinodal curve is called the spinodal region
- The region between a spinodal point and binodal point or sandwiched between the spinodal and binodal curve is called the metastable region

**Spinodal Decomposition**

Inside the spinodal lines any change in composition lowers the free energy and fluctuations in composition are amplified

- This spontaneous demixing process is called spinodal decomposition
- Spinodal decomposition is a mechanism by which a single thermodynamic phase spontaneously separates into two phases ( without nucleation )

In spinodal decomposition, material flows from region of low concentration to region of high concentration

- This "uphill diffusion" is characteristic of spinodal decomposition

**Classical Nucleation Theory**

Fluctuations in composition in the metastable region increase the free energy

- The system has to go through an energy barrier to achieve phase separation
- Demixing is preceded by the formation of small molecule clusters

We assume the free energy of nucleation ( free energy needed to form a stable molecule cluster ) can be expressed in terms of volume and nucleus area

$$
\Delta F(r) = \Delta F_{v}V(r) + \gamma A(r)\footnotesize\begin{cases} \Delta F & \text{Free Energy of Nucleation} \\ \Delta F_{v} & \text{Cohesive Free Energy} \\ V & \text{Volume of Nucleus} \\ \gamma & \text{Surface Tension}\\ A & \text{Surface Area of Nucleus}\end{cases}
$$

- We shall also assume the surface tensions are independent of the nucleus radius

Suppose the nucleus is spherical in nature, we can reexpress the volume and surface area terms

$$
\Delta F(r) = \Delta F_{v}\times \frac{4}{3}πr^3 + \gamma \times 4πr^2
$$

- Since $\gamma$ is always positive and $\Delta F_v$ is always negative, the resulting curve of $\Delta F$ will have a maximum
  
  ![soft_condensed_matter_45.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_45.png)
- The radius corresponding to the maximum ( $r^*$ ) can be found using the first derivative

$$
\begin{aligned}\frac{d \ \Delta F(r^*)}{dr} & =0 \\\  4π(r^*)^2\Delta F_v +8π\gamma r^*& =0 \\ r^*&=-\frac{2\gamma}{\Delta F_v}\end{aligned}
$$

- Substituting $r^*$ in $\Delta F(r)$ will then give us the height of the maximum, which corresponds to the activation barrier of nucleation

$$
\begin{aligned}\text{Activation Barrier}&=\Delta F(r^*) \\ & = \Delta F_{v}\times \frac{4}{3}π\left(-\frac{2\gamma}{\Delta F_v}\right)^3 + \gamma \times 4π\left(-\frac{2\gamma}{\Delta F_v}\right)^2 \\ & =\frac{16}{3}π\frac{\gamma^3}{\Delta F_v^2}\end{aligned}
$$

Since there is an activation barrier for nucleation, we can use the Arrhenius equation to model the kinetics

$$
k=A e^{-\frac{\Delta F^*}{k_B T}}
$$

### Liquid-Solid Phase Transitions

The kinetics of nucleation in Liquid-Solid Phase Transitions is similar to that of liquid-liquid demixing

- The main difference is that Liquid-Solid phase transition can proceed via homogeneous or heterogeneous nucleation

Undercooling is a phenomenon that happens when the system remains in the liquid phase even though the temperature is below the freezing point

- When this happens, the system must have a higher Gibbs energy than expected

![soft_condensed_matter_46.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_46.png)

**Homogenous Nucleation**

We can easily use the same assumptions from the classical nucleation theory to obtain an equation for the Gibbs free energy of nucleation

$$
\Delta G(r) = \Delta G_{b}V(r) + {\large\gamma_{\scriptsize \ell s}} A_{\ell s}(r)
$$

- Given that our original derivation made no assumption about the free energy, we should expect the same result

$$
\boxed{r^*=-\frac{2{\large\gamma_{\scriptsize \ell s}}}{\Delta G_b}} \\ \ \\ \boxed{\Delta G(r^*) =\frac{16}{3}π\frac{\gamma_{\ell s}^3}{\Delta G_b^2}}
$$

- Using the expression $\Delta G_b = -\frac{\Delta H_m}{T_m}\Delta T$ where $\Delta T=T_m-T$ is the degree of undercooling, by assuming $S_\alpha=-\left(\frac{\partial G_\alpha}{\partial T}\right)_p$ is constant, we can obtain better expressions

$$
\boxed{r^*=\frac{2{\large\gamma_{\scriptsize \ell s}}T_m}{\Delta H_m\Delta T}} \\ \ \\ \boxed{\Delta G(r^*) =\frac{16}{3}π\frac{\gamma_{\ell s}^3}{\Delta H_m^2}\left(\frac{T_m}{\Delta T}\right)^2}
$$

**Heterogenous Nucleation**

In the presence of impurities, the free energy of nucleation changes due to the additional surface tension

- Suppose the phase transition now takes place on a substrate
  
  ![soft_condensed_matter_47.png|400](/images/topics/soft-condensed-matter/soft_condensed_matter_47.png)
- The expression for Gibbs free energy of nucleation will have to be modified to account for the different interfaces. Where the nucleus sits on the mould, an area $A_{ms}$ of liquid–mould interface is replaced by solid–mould interface

$$
\boxed{\Delta G_{\tiny\text{Homo}}(r) = \Delta G_{b}V(r) + {\large\gamma_{\scriptsize \ell s}} A_{\ell s}(r)} \\ \ \\ \Downarrow \\ \ \\ \boxed{\Delta G_{\tiny\text{Hetero}}(r) = \Delta G_{b}V(r) + {\large\gamma_{\scriptsize \ell s}} A_{\ell s}(r) + \left({\large\gamma_{\scriptsize m s}} - {\large\gamma_{\scriptsize \ell m}}\right) A_{m s}(r)}
$$

Assuming the solid nucleus has a spherical cap, we can derive the critical radius and the associated activation energy

$$
\boxed{r_{\tiny\text{Hetero}}^*=r_{\tiny\text{Homo}}^*} \\ \ \\ \boxed{\Delta G_{\tiny\text{Hetero}}(r^*)=\Delta G_{\tiny\text{Homo}}(r^*)\times \frac{[2+\cos(\theta)][1-\cos(\theta)]^2}{4}}
$$

- When we plot it out, we will realize that both the homogeneous and heterogeneous cases have the same critical radius, but the heterogeneous nucleation has a lower activation energy

![soft_condensed_matter_48.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_48.png)

How much lower the heterogeneous activation energy will be depends entirely on the contact angle

![soft_condensed_matter_49.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_49.png)

- Here $\theta$ is the contact angle of the nucleus on the mould. In general, the more "wettable" the mould is, the lower the activation energy

## Glasses

Glasses are materials that are identical in their state of order with liquids, but behave mechanically like a solid

- This means glasses have short-range order but no long-range order like liquids, but have a shear modulus like solids
- In other words, glasses have a finite shear modulus but an effectively infinite viscosity

It is however not accurate to claim that glass is just a liquid with a very large viscosity

- Possessing a non-zero shear modulus is a qualitative change of properties
- This means that transition between liquid and glass is a thermodynamic transition, albeit a special one

### The Glass-Transition

When a liquid is cooled, a phase transition is inevitable

- Intuitively, one might expect the disordered liquid to transform into a well-ordered crystalline material

![soft_condensed_matter_50.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_50.png)

- This transformation is characterized by a sharp and discontinuous change in certain thermodynamic quantities. The temperature at which such a process occurs is called the melting temperature $T_m$

![soft_condensed_matter_51.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_51.png)

- This happens because the crystal phase has a qualitatively different degree of symmetry to the liquid

However, there are scenarios where the liquid fails to form a crystal at $T_m$, either due to an excessively fast cooling rate or inherent material properties preventing crystallization

- In such cases, the liquid undergoes a transition without acquiring a more orderly structure

![soft_condensed_matter_52.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_52.png)

- This transition is no longer discontinuous: instead of a jump, properties such as the volume show a change in slope

![soft_condensed_matter_53.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_53.png)

- The temperature associated with such a change is called the glass transition temperature, $T_g$

**Mechanism of Glass Transition**

The occurrence of glass transition hinges on the relative timescale of cooling

- When the cooling timescale becomes comparable to the timescale of molecular rearrangement, the translational motion of molecules fails to reach equilibrium
- This lack of equilibrium in translational motion leads to the observation of a glass transition

It turns out that unlike the melting temperature, $T_g$ is not a characteristic property inherent to the material itself

- By cooling the system more slowly, we increase the cooling timescale, allowing us to reach a lower temperature before the cooling timescale aligns with the timescale of molecular rearrangement

![soft_condensed_matter_54.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_54.png)

- In other words, a lower cooling rate will result in a lower $T_g$

**Entropy and Glass Transition**

The entropy-temperature relationship in glass-forming liquids reveals several intriguing features

![soft_condensed_matter_55.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_55.png)

1. Upon extrapolation to absolute zero, the entropy of glass remains finite

- The glass thus has a certain residual entropy associated with its configurational disorder

2. The entropy of glass is not a pure thermodynamic function of state

- This is because it not only depends on the current properties of the glass but also on the sample's history
- In the glassy state, the system cannot explore all possible statistical mechanical microstates on an experimental timescale, a phenomenon known as broken ergodicity

3. There exists a lower limit to the glass transition temperature

- If we envision an experiment with progressively reduced cooling rates, we anticipate lower and lower measured $T_g$
- However, there must be a point where the entropy curve for the supercooled liquid intersects with the entropy curve of the crystalline solid
- This intersection, denoted as the Kauzmann temperature $T_K$, serves as an effective lower limit on the glass transition temperature, as it is physically impossible for glass to have lower entropy than crystals

### Strong and Fragile Glasses

Recall that we are able to model viscosity using the Arrhenius equation

$$
\eta = A\exp\left(\frac{E_{a}}{k_{B}T}\right)
$$

- The assumption made is that confined particles can break free from their confinement through a thermally activated jump to a lower-energy location
- This equation works for most liquids and strong glass

For fragile glasses, we have to modify the equation slightly to the Vogel-Fulcher-Tammann equation

$$
\eta = A\exp\left(\frac{B}{T-T_{0}}\right)
$$

- $T_0$ is the Vogel-Fulcher temperature ( $T_0≈T_K$ ) , which is the temperature at which the relaxation time would become infinite according to the equation
- The equation reflects the idea that the relaxation time of a glass-forming material diverges as the temperature approaches the Vogel-Fulcher temperature
- This is because activation energy increases with decreasing temperature, due to co-operative rearrangement

## Colloidal Dispersions

A colloidal dispersion is a system in which particles of solid or droplets of liquid, with dimensions of order $1\ \text{nm}$ to $1\ \mu\text{m}$, are dispersed in a continuous medium

- Such dispersions are characterized by an extremely high area of interface
- Colloids are large enough to approach bulk properties but small enough that thermal energy can counteract gravity to induce Brownian motion

### Brownian Motion and The Mean Square Displacement

To quantify Brownian motion, mean square displacement serves as a useful concept

- In Brownian motion, particles exhibit characteristics of a random walk, with successive steps having uncorrelated directions
- Simply taking the mean value of total displacement yields zero due to the absence of net movement in the long run
- However, considering the mean value of the square of the displacement, denoted as $\braket{r^2}$, is proportional to the number of steps taken

The mean square displacement of Brownian motion can be divided into two regimes

![soft_condensed_matter_56.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_56.png)

In the diffusive regime :

$$
\braket{r^2}=2dDt
$$

- where $d$ represents the number of dimensions considered, $D$ is the diffusion coefficient, and $t$ is the time
- The diffusion coefficient is given by the Stokes-Einstein equation, $D= \frac{k_BT}{6\pi\eta a}$, where $a$ is the colloid radius and $\eta$ the viscosity of the solvent

In the ballistic regime :

$$
\braket{r^2}\propto t^2
$$

- Ballistic behavior can be predicted using simple kinematic equations, and the mean square velocity can be estimated in line with the equipartition theorem

$$
\textbf{r}_{i}(t) = \textbf{r}_{i}(0) + \textbf{v}_{i}(0)t \\ \left\vert \textbf{r}_{i}(t) - \textbf{r}_{i}(0)  \right\vert^{2} = \textbf{v}_{i}^{2}(0)t^{2} \\ \left\langle\left\vert \textbf{r}_{i}(t) - \textbf{r}_{i}(0)  \right\vert^{2}\right\rangle = \left\langle\textbf{v}_{i}^{2}(0)\right\rangle t^{2}
$$

- Where $\left\langle\textbf{v}_{i}^{2}(0)\right\rangle = \frac{3k_{B}T}{m_{i}}$, $m_{i}$ is the mass of colloid $i$

**Peclet Number**

We can measure whether the motion of colloid particles is dominated by Brownian (thermal) motion using the Peclet $(\text{Pe})$ number

$$
\text{Pe} = \frac{\tau}{\tau_{\text{shear}}}
$$

- $\frac{1}{\tau_{\text{shear}}}$ is the shear rate
- A Newtonian fluid has a viscosity that does not depend on the shear rate, while a non-Newtonian fluid's viscosity changes with shear rate because of shear thickening or thinning
- At small Peclet numbers, $(\text{Pe} << 1)$ the response is viscous (constant viscosity), at $\text{Pe} > 1$ we see non-Newtonian effects (**shear thickening** (colloid 'clusters' with higher energy dissipation, barrier for diffusion) and **thinning** (colloid 'bands' with concerted flow)) in the normalized viscosity (referencing the equilibrium viscosity)
- We can rewrite the Peclet Number using $\tau \sim a^{2}/D$ and $D= \frac{k_BT}{6\pi\eta a}$ to

$$
\text{Pe} = \frac{6\pi\eta a^{3}}{k_{B}T\tau_{\text{shear}}}
$$

- The Peclet number is related to the Reynolds number $(\text{Re})$ through $\text{Pe}=\text{Re}\times\text{Sc}$, where $\text{Sc}$ is the Schmidt number

### DLVO Theory

The DLVO Theory deals with colloidal interactions that are governed by the Van-der Waals forces and electrostatic forces

**Van Der Waals Interactions**

To proceed from a knowledge of the forces between two atoms to the total force between two macroscopic bodies, we need only to sum up the interactions between all pairs of atoms in each of the bodies

- The dispersion interaction between 2 atoms can be written as:

$$
u_{\text{vdw}} = -\frac{1}{r^{6}}\underbrace{\left(\frac{3\alpha_{1}\alpha_{2}}{2}\frac{I_{1}I_{2}}{I_{1}+I_{2}}\right)}_{C}=-\frac{C}{r^6}
$$

- The interaction between two colloids can be modelled by summing this over every pair of atoms, as a function of the separation between their surfaces, $h$.

$$
U_{\text{vdw}}(h) = \int\int -\frac{C}{r^{6}}\rho_{1}\rho_{2}dV_{1}dV_{2}
$$

- Performing the integration gives us the Hamaker constant ( $A$ )

$$
U_{\text{vdw}}(h) \propto -\frac{1}{h^{n}}\underbrace{\left(\pi^{2}C\rho_{1}\rho_{2}\right)}_{A}=-\frac{A}{h^n}
$$

- The power $n$ depends on the geometry of the colloids. In addition to colloid geometry, its solvent affects the interaction strength.
- When $A>0$, the interaction is attractive

For different geometries, the VDW interactions between colloids takes different forms. Note that all expressions only apply at short separations where $h < R$

- For two colloids of radius $R_{1}, R_{2}$ separated by $h$
  
  ![soft_condensed_matter_57.png|200](/images/topics/soft-condensed-matter/soft_condensed_matter_57.png)

$$
U_{\text{vdw}}(h) = - \frac{A}{6h}\frac{R_{1}R_{2}}{R_{1}+R_{2}}
$$

- For a colloid with radius $R$, interacting with a solid surface separated by $h$
  
  ![soft_condensed_matter_58.png|200](/images/topics/soft-condensed-matter/soft_condensed_matter_58.png)

$$
U_{\text{vdw}}(h) = -\frac{AR}{6h}
$$

- For two solid surface separated by $h$
  
  ![soft_condensed_matter_59.png|200](/images/topics/soft-condensed-matter/soft_condensed_matter_59.png)

$$
\frac{U_{\text{vdw}}(h)}{\text{Area}} = -\frac{A}{12πh^2}
$$

The Hamaker constant takes a different form in a dispersing solvent and the effective Hamaker constant can be written as

$$
A = \left(\sqrt{A_{\text{colloid}}}-\sqrt{A_{\text{solvent}}}\right)^{2}
$$

- Interactions between identical colloids are attractive

$$
A \propto (\rho_{c}\alpha_{c}-\rho_{s}\alpha_{s})^{2}
$$

- The interaction between colloids of different compositions can be attractive or repulsive, depending on the solvent

$$
A \propto (\rho_{c1}\alpha_{c1}-\rho_{s}\alpha_{s})(\rho_{c2}\alpha_{c2}-\rho_{s}\alpha_{s})
$$

When the refractive index of the solvent is equal to the refractive index of the colloids (Refractive index matching, $n$), there is no interaction between the colloids, and they are treated as Hard spheres

- This is shown by the Lorentz-Lorenz equation

$$
\frac{n^{2}-1}{n^{2}+2} = \frac{4}{3}\pi\rho\alpha
$$

- The hard sphere model provides evidence for a fluid-solid transition without attractive interactions ( entropically driven due to greater free volume per particle and as a result greater free volume entropy in a solid, causing freezing )

$$
S \propto k_{B}\ln V_{p}
$$

- $V_{p}$ is greater for a solid than a fluid, so S follows the same trend. In addition, the Helmholtz free energy of a solid is less than that of a fluid, which also drives the transition

**Electrostatic Double Layer Force**

Many colloids are charged, so one may expect direct electrostatic interactions to be important in determining their interactions

- However, when the objects are suspended in water, dissolved ions are always present, and the interaction between the charged bodies and the ions significantly modifies the nature of electrostatic interaction
- In particular, the electrostatic interactions are screened by the dissolved ions, so rather than a Coulombic interaction between charged bodies, we observe a screened Coulombic interaction which exponentially decays in strength with distance

The density of ions around a colloid can be estimated using the Poisson-Boltzmann equation by assuming the solvent as a continuum dielectric

- The Boltzmann equation in 1D gives the probability of finding an ion at a distance x, from the charged surface

$$
\rho(x) = \rho_{\infty}\exp\left(-\frac{ze\psi(x)}{k_{B}T}\right)\footnotesize\begin{cases}\rho_∞ & \text{ion bulk density} \\ ze & \text{charge of ion} \\ \psi(x) & \text{electrostatic potential}\end{cases}
$$

- The Poisson equation in 1D relates the net charge density $\rho_e$ at a distance $x$ from the surface to the potential

$$
\rho_e(x) = -\varepsilon\varepsilon_{0}\left(\frac{d^{2}\psi(x)}{dx^{2}}\right) = -\varepsilon\varepsilon_{0}\nabla^{2}\psi(x)
$$

- The charge density is the sum over every type of ion $i$ of its charge times its number density. Combining the Boltzmann equation with the Poisson equation gives us the Poisson-Boltzmann equation

$$
-\varepsilon\varepsilon_{0}\nabla^{2}\psi(x)=\sum_i z_ie\,\rho_{i,\infty}\exp\left(-\frac{z_ie\psi(x)}{k_{B}T}\right)
$$

- For small potentials ($z_ie\psi \ll k_BT$) we can linearise the exponential, and solving the differential equation then gives us

$$
\psi(x) = \psi_{0}\exp(-\kappa_{D}x)\footnotesize\begin{cases}\psi_0 & \text{Electrostatic Potential at the Surface} \\ \kappa_D & \text{Inverse Debye length}\end{cases}
$$

$\kappa_D^{-1}$ is known as the Debye length, it characterizes the length of screening

$$
\kappa_{D} = \left(\frac{e^{2}\sum_{i}\rho_{i}z_{i}^{2}}{\varepsilon\varepsilon_{0} k_{B}T}\right)^{1/2}
$$

- At distances much greater than the Debye length, which is inversely proportional to the square root of the concentration of ions, the strength of the Coulombic interaction rapidly drops to zero

Bringing two colloids of the same charge together would intuitively suggest a repulsive force between them

- However, the origin of this force is not directly due to electrostatic effects. The combination of the charged surfaces and the attracted counterions must maintain an overall charge neutrality, resulting in no net electrostatic force
- Instead, the variations in ionic concentrations within the gap between these objects, compared to the bulk solution, lead to an excess osmotic pressure of the counterions in the gap between the plates

![soft_condensed_matter_60.png|500](/images/topics/soft-condensed-matter/soft_condensed_matter_60.png)

- The concentration of counterions between the colloids exceeds that in the bulk solution, leading to an osmotic pressure

$$
\Pi=(\rho_{\tiny\text{between colloids}}-\rho_\infty)k_B T
$$

- In fact for $\kappa_{D}h > 1$, the potential between the two charged colloids is given by

$$
U_{\text{elec}}(h) = \underbrace{\left(\frac{64\pi k_{B}TR\rho_{\infty}}{\kappa_{D}^{2}}\right)\left[\tanh\left(\frac{ze\psi_{0}}{4k_{B}T}\right)\right]^{2}}_{C}\exp(-\kappa_{D}h)=C\exp(-\kappa_{D}h)
$$

- Since $\kappa_D$ increases with concentration of ions, adding salt can increase the effect of screening, which in turn weakens repulsive force

**Colloidal Stability**

When discussing colloidal stability, we are concerned about whether the colloidal suspension is sustainable

- When the interaction between colloids is much stronger than that of thermal fluctuation ( $k_B T$ ), they will aggregate together and fall out of solution

The overall potential experienced by colloids is just the sum of the attractive Van Der Waals and repulsive electrostatic interactions

$$
\begin{aligned}U_{\text{DLVO}}(h) & = U_{\text{elec}}+U_{\text{vdw}} \\\\ & = C\exp(-\kappa_{D}h) - \frac{A}{6h}\frac{R_{1}R_{2}}{R_{1}+R_{2}} \\\\  & = C\exp(-\kappa_{D}h) - \frac{A}{6h}\times\frac{R^2}{2R} \\\\ & = C\exp(-\kappa_{D}h) - \frac{AR}{12h}\end{aligned}
$$

When $\kappa_D$ is small, the repulsive force dominates. The primary maximum is a lot bigger than $k_B T$, so the suspension is stable

![soft_condensed_matter_61.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_61.png)

- At intermediate values of $\kappa_D$, the repulsive force no longer dominates. The colloids can either reversibly associate ( flocculation ) or irreversibly associate ( coagulation )
  
  ![soft_condensed_matter_62.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_62.png)
- At large values of $\kappa_D$, the attractive Van Der Waals force dominates. The absence of a maximum indicates that colloids will always aggregate together
  
  ![soft_condensed_matter_63.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_63.png)

Since the maxima in the potential curve serves as a kinetic barrier against coagulation, it is important to study how it varies

- The barrier just disappears when its top touches zero, so at that point both $U_{\text{DLVO}}=0$ and $\frac{dU_{\text{DLVO}}}{dh}=0$ at the same separation $h_0$

$$
C\exp(-\kappa_{D}h_0) = \frac{AR}{12h_0} \ \ \ \ \ \ \ \ \kappa_D C\exp(-\kappa_{D}h_0) = \frac{AR}{12h_0^2}
$$

- Dividing the second condition by the first shows that this separation is equal to the Debye length

$$
h_0 = \frac{1}{\kappa_D}
$$

### Entropy-Driven Interactions

**Steric Stabilisation**

Adsorbing polymer coatings to colloids induce repulsive forces by increasing the distance between colloids

![soft_condensed_matter_64.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_64.png)

- When coated colloids approach each other, the surface polymers are forced to be folded
  
  ![soft_condensed_matter_65.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_65.png)
- Effectively the number of microstates for the polymer decreases, so the colloids move apart to maximize polymer entropy, preventing colloid coagulation
- Since this repulsive force is entropic in nature, it increases with temperature

Steric stabilization requires good solvent conditions

- Good solvent conditions imply that the solvent has an affinity for the polymer, promoting mixing rather than phase separation
- This happens when the Flory-Huggins interaction parameter $\chi$ is less than 0.5

**Depletion Interaction**

Depletion interactions arise when the solution contains, in addition to the colloids, other non-adsorbing particles that are much smaller than colloids but larger than solvent molecules

- This happens because every colloid has a depletion layer that excludes the non-adsorbing particles

Addition of nonadsorbing polymer to a colloidal suspension may induce coagulation

- Each colloid is surrounded by a depletion layer, a shell that the centres of the polymers cannot enter
  
  ![soft_condensed_matter_66.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_66.png)
- When two colloids approach each other, their depletion layers overlap to form a depletion zone
  
  ![soft_condensed_matter_67.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_67.png)
- The concentration of the non-adsorbing particles in the depletion zone is lower than that of the bulk, thus generating an osmotic pressure to push the two colloids together

$$
\Pi= \underbrace{\left[\scriptsize\begin{matrix}\text{concentration of}\\ \text{non-adsorbing}\\ \text{particles}\end{matrix}\right]}_{c_p} k_B T
$$

- This attractive force is entropic in nature: when the depletion layers overlap, more free volume ( thus more microstates ) in the solution as a whole is available to the polymer, giving the suspension higher entropy

We can also then express the potential associated with the depletion force as a function of $r$

![soft_condensed_matter_68.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_68.png)

$$
U_{\text{dep}}(r)=-\Pi V_{\text{dep}}(r)
$$

- $V_{\text{dep}}(r)$ is the total volume between the colloids from which the non-adsorbing particles are excluded

$$
V_{\text{dep}}(r)=\frac{4π}{3}(R+r_p)^3\left(1-\frac{3r}{4(R+r_p)}+\frac{r^3}{16(R+r_p)^3}\right)
$$

The potential varies with the polymer/colloid size ratio

- A larger polymer radius for a fixed colloid radius means there is a larger volume in the depletion region, increasing the range of the attraction
  
  ![soft_condensed_matter_69.png|300](/images/topics/soft-condensed-matter/soft_condensed_matter_69.png)
- As polymer to colloid radius ratio increases, the range of interactions increases, which also decreases the density of the colloidal suspension and gives rise to the gas phase. The size ratio is given by

$$
\xi = \frac{r_{p}}{R}
$$

- This is evidenced by the presence of additional gas and liquid phases at higher size ratios (and excluded volume interactions), and the longer range interactions stabilizing the critical point of the fluid phase.
- The strength of depletion is zero for $r > 2(R+r_p)$. Hence, the range depends on the polymer size

## Polymers

A universal behaviour amongst the variety of types of polymers occurs when we consider the overall dimension of the polymer chain

- We are interested in knowing what the chain length of polymer would be under different circumstances

### Freely-Jointed-Chain Model

A few key assumptions are made in this model

- The average square of end-end distance of polymer chains, indicates characteristic size of a polymer in solution
- Bonds do not interact between chains but the chain has kinetic energy
- Angles between links are independent of each other
- The only contribution to the free energy is entropic

In this model, we consider the chain to be made up of $N$ links, each of which has a length $a$

- Different links have independent orientations, thus the path of polymer in space is a random walk

The end-to-end vector $\vec{r}$ is simply the sum of the $N$ jump vectors $\vec{a_i}$, which represent the direction and size of each link in the chain

$$
\vec{r}=\sum\limits_{i}^N \vec{a_i}
$$

- The mean square end-to-end distance is given by

$$
\begin{aligned}\braket{r^2} & =\braket{\vec{r} \ \bullet  \ \vec{r}} \\\\ & = \left<\left(\sum\limits_{i}^N \vec{a_i}\right) \ \bullet  \ \left(\sum\limits_{j}^N \vec{a_j}\right)\right> \\\\ & = \left<\sum\limits_{i}^N \sum\limits_{j}^N \vec{a_i} \ \bullet  \ \vec{a_j}\right> \\\\ & = \left<\sum\limits_{i}^N \vec{a_i} \ \bullet  \ \vec{a_i} \right> + \left<\sum\limits_{i≠j}^N \vec{a_i} \ \bullet  \ \vec{a_j} \right> \\\\ & = Na^2 + \left<\sum\limits_{i≠j}^N \vec{a_i} \ \bullet  \ \vec{a_j} \right>\end{aligned}
$$

- If the orientations of different links are completely independent of each other, the cross-terms disappear when the average is taken

$$
\braket{r^2}=Na^2
$$

- $N$ is the degree of polymerization and $a$ is the monomer-monomer segment length. Fully stretched, the chain would be $Na$ long, but its typical size is only the root-mean-square distance

$$
\sqrt{\braket{r^2}}=N^{\frac{1}{2}}a
$$

- A random walk keeps doubling back on itself, so the size of the coil grows only as the square root of the number of links

The Freely-Jointed-Chain model is very unphysical because successive links in a polymer chain are not free to rotate, but instead are constrained to have certain definite bond angles

- Since the orientation of each segment is not completely uncorrelated, the average of the cross term, $\left<\sum \vec{a_i} \ \bullet  \ \vec{a_j} \right>$ , will not be cancelled out completely
- To adjust for this error, we devise the Kuhn length

Statistically independent segments can be grouped with a standard length known as the Kuhn length, $a_K$

- The Kuhn length can be thought of as the effective segment / monomer size
- The chain is treated as $N_K$ freely jointed Kuhn segments with the same fully stretched length, $N_Ka_K=Na$, so $\braket{r^2}=N_Ka_K^2$
- The characteristic ratio measures the flexibility of a polymer by comparing this with the freely jointed result

$$
C_{\infty} = \frac{\braket{r^2}}{Na^{2}}=\frac{N_Ka_K^2}{Na^2}=\frac{a_{K}}{a}
$$

- $C_∞ = 1$ for a Freely-Jointed-Chain polymer
- The typical size of the coil is $\sqrt{\braket{r^2}} = N_{K}^{1/2}a_K$, while its fully stretched length is $N_Ka_K$

**Thermodynamics**

The thermodynamic properties of the model can be derived by acknowledging that in the limits of large $N$, the distribution of possible end-to-end distance is Gaussian

$$
P(N,\vec{r}) = \left(\frac{3}{2\pi Na^{2}}\right)^{3/2}\exp\left(-\frac{3\vec{r}^{2}}{2Na^{2}}\right)
$$

The entropy can be derived using $S = k_{B}\ln(P(N,\vec{r}))$

$$
S(N,r) = -\frac{3k_{B}r^{2}}{2Na^{2}}+\text{constant 1}
$$

- Since this model assumes that there is no internal energy, the Helmholtz free energy is just minus the temperature times the entropy

$$
A(N,r) = \frac{3k_{B}Tr^{2}}{2Na^{2}}+\text{constant 2}
$$

Stretching a polymer beyond its equilibrium distance, reduces its entropy, so the polymer seeks to maximize its entropy at any given end to end distance

![soft_condensed_matter_70.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_70.png)

- A force is required to hold the ends of the chain a distance $r$ apart. This is given by

$$
f = \left(\frac{\partial A}{\partial r}\right)_{T,N} = \frac{3k_{B}T}{Na^{2}}\,r
$$

- This is a harmonic force valid at small displacements from equilibrium, where the force constant is $\frac{3k_BT}{Na^2}$. The chain behaves as an entropic spring that gets stiffer as the temperature rises

### Excluded Volume Interaction

Deviations between Kuhn lengths predicted by Freely-Jointed-Chain model and experiment at larger displacements indicate the elastic response of polymers are not purely entropic, there are other factors which change end-to-end distance

Our adjustment of the Freely-Jointed-Chain Model allows us to take into account of the interactions between neighbouring links, but not the interaction between distant points on the chain

- At the simplest level, we know that the chain cannot intersect itself and we call this the excluded volume effect

Polymer interactions between distant points in the chain result in swelling

- The size of the polymer grows faster with the degree of polymerization than the freely jointed chain predicts
- The polymer size is also determined by a balance of excluded volume and elastic interactions which can be expressed in the Helmholtz free energy

$$
A \approx \underbrace{k_{B}T\frac{N^{2}a^{3}}{r^{3}}}_{\tiny\text{excluded volume effect}}+\underbrace{\frac{3k_{B}Tr^{2}}{2Na^{2}}}_{\tiny\begin{matrix}\text{free energy}\\ \text{from FJC model}\end{matrix}}
$$

- The excluded volume interaction causes stretching, and the polymer entropy opposes stretching ( preserves elasticity )
  
  ![soft_condensed_matter_71.png|350](/images/topics/soft-condensed-matter/soft_condensed_matter_71.png)
- The value of $r$ at the minimum is the root-mean-squared length, $\sqrt{\braket{r^2}}$ , and it is now given by

$$
\sqrt{\braket{r^2}}=aN^\nu\footnotesize\begin{cases}\nu = \frac{3}{5} & \text{excluded volume model} \\ \nu = \frac{1}{2} & \text{FJC model}\end{cases}
$$

### Polymer-Polymer and Polymer-Solvent Interactions

Finally, we shall address the energetic interaction between neighboring polymer segments or between polymer segments and neighboring solvent molecules

- We can use the lattice pairwise interaction assumption to define the Flory-Huggins parameter, $\chi$, and write the interaction energy as a function of chain size $r$, where $v$ is the excluded volume of a segment

$$
U=-k_B T\, 2v \chi \frac{N^2}{2r^3}
$$

- Combining the energetic interaction and the excluded volume effect will give us a Helmholtz free energy expression

$$
A=k_B T\, v (1-2\chi)\frac{N^2}{2r^3}
$$

Thus, according to the value of $\chi$, three different kinds of behaviour can arise

**1. $\bm{\chi<\frac{1}{2}}$**

- The polymer is expanded, with a radius ≈ $N^{\frac{3}{5}}$
- This is referred to as the good solvent behaviour

**2. $\bm{\chi=\frac{1}{2}}$**

- The repulsive effect from the excluded volume interaction is exactly cancelled out by the effective attraction between polymer segments
- The polymer chain is an ideal random walk, with a radius ≈ $N^{\frac{1}{2}}$
- This is referred to as the theta condition

**3. $\bm{\chi>\frac{1}{2}}$**

- The effective attraction between polymer segments dominates over the repulsive effect from the excluded volume interaction
- The chain collapses to form a compact globule, with a radius ≈ $N^{\frac{1}{3}}$
- This is referred to as a bad solvent behaviour

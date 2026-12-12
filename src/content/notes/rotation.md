---
title: Rotation
subtitle: A particle moving on a ring, then on a sphere. The route to the hydrogen atom.
level: 2
order: 4
buildsOn:
  - particle-in-a-box
  - harmonic-oscillator
assumptions:
  - "Rigid rotor: the radius <i>r</i> is fixed"
  - "Zero potential on the path, infinite off it"
author: Raphael Samson
status: written
updated: 2023-01-27
---

In this chapter, we will discuss the quantum mechanical description of rotational motion

- A lot of the concepts here are derived using the harmonic oscillators from classical physics

Studying rotation in the microscopic world has a lot of important implication

- It gives us the leverage to solve the Schrödinger equation for the hydrogen atom
- It is also directly related to the rotational spectroscopy

## Particle Rotating in a Ring

Let us consider a particle constrained to move in a circular path with a fixed radius

![quantum_rotation_1.png|300](/images/notes/rotation/quantum_rotation_1.png)

- By convention, the particle is rotating in the xy-plane
- The situation is similar to that of a particle in a box. The particle is free to move around the ring at the fixed radius ( r ) since the potential energy is 0 along the path, but it cannot escape the ring as the potential energy outside is infinite

### Wavefunction

We shall construct the Schrödinger equation for this motion in spherical coordinates

- The radius of rotation must be constant, so the two partial derivatives with respect to radius must disappear. Moreover, the system is on the x-y plane, $\theta$ is always at 90° and unchanging, the derivatives with respect to $\theta$ will become 0 and the $\sin(\theta)$ will become 1

$$
\small\boxed{\nabla^{2}=\frac{1}{r}\frac{\partial^2}{\partial r^2}  r+\frac{1}{r^{2}}\left(\frac{1}{\sin^{2}(\theta)}\frac{\partial^{2}}{\partial \phi^{2}}+\frac{1}{\sin(\theta)}\frac{\partial}{\partial \theta}\sin(\theta)\frac{\partial}{\partial \theta}\right)}\xRightarrow[\sin(\theta)=1]{\ \ \frac{\partial^2}{\partial r^2} \ = \ 0 \ ; \ \frac{\partial}{\partial \theta} \ = \ 0 \ }\boxed{\widehat{\text{KE}} = -\frac{\hbar^{2}}{2m}\left(\frac{1}{r^{2}}\frac{\partial^{2}}{\partial \phi^{2}}\right)}
$$

- The ring ensures that the particle experience zero potential energy along the circular path, but infinite potential energy outside it

$$
\small\boxed{V(r,\theta,\phi)=\begin{cases}
      0 & \text{along the ring} \\
      \infty & \text{outside of the ring}
   \end{cases}}\implies\boxed{\widehat{V}=\begin{cases}
      0\times & \text{along the ring} \\
      \infty\times & \text{outside of the ring}
\end{cases}}
$$

- Hence, we will have two Schrödinger equations, one for the path along the ring and one for the space outside the ring

$$
\small \text{along the ring} \\ \boxed{\left[-\frac{\hbar^{2}}{2m}\left(\frac{1}{r^{2}}\frac{\partial^{2}}{\partial \phi^{2}}\right)+0\right]\Psi(\phi) = E \times\Psi(\phi)}
\\   \\ \text{outside of the ring} \\ \boxed{\left[-\frac{\hbar^{2}}{2m}\left(\frac{1}{r^{2}}\frac{\partial^{2}}{\partial \phi^{2}}\right)+\infty\right]\Psi(\phi) = E \times\Psi(\phi)}
$$

Just like the particle in a box situation, to satisfy the Schrödinger equation outside the ring, the value of the wavefunction outside the ring must be equal to zero

- Hence, we will only be focusing on solving the Schrödinger equation inside the ring

After write it in its normal form simplification, it should be apparent that the Schrödinger equation here is nothing but a second-order linear homogeneous equation with constant coefficients

$$
\frac{d^{2}\Psi(\phi)}{d\phi^{2}}+\frac{2mr^{2}E}{\hbar^{2}}
$$

- We know that the unknown function must have the form $e^{\lambda\phi}$ , where $\lambda$ is a suitable constant

$$
\Psi(\phi)=e^{\lambda\phi}
$$

- The characteristic equation of the differential equation is

$$
\lambda^{2}+(0)\lambda+\frac{2mr^{2}E}{\hbar^{2}}=0
$$

- Solving the characteristic equation will give us a pair of complex conjugate as root

$$
\lambda=\pm\sqrt{-\frac{2mr^{2}E}{\hbar^2}}=\pm i \frac{\sqrt{2mr^{2}E}}{\hbar}
$$

- Hence, the general solution is given by the linear combination

$$
\Psi(\phi)=Ae^{i \frac{\sqrt{2mr^{2}E}}{\hbar}\phi}+Be^{-i \frac{\sqrt{2mr^{2}E}}{\hbar}\phi}
$$

- To save time writing, we shall define the constant term as m_

$$
\boxed{m_{\ell}=\frac{\sqrt{2mr^{2}E}}{\hbar}} \implies \boxed{\Psi(\phi)=Ae^{i m_{\ell}\phi}+Be^{-i m_{\ell}\phi}}
$$

The values of the constant A and B in a particular solution depend on how the state of motion of the particle is prepared

- If the particle is rotating in the clockwise direction, B = 0 and A is a normalization factor
- If the particle is rotating in the counter-clockwise direction, A = 0 and B is a normalization factor

Although the wavefunction appears to be acceptable in the eyes of the Schrödinger equation, we have yet considered the restrictions on the system

- Since the particle is in circular motion, it retraces its path after 2π. The continuity and single-valued requirement forces the value of the wavefunction to match at points separated by a complete revolution

$$
\Psi(\phi)=\Psi(\phi+2π)
$$

- Plugging our newly derived wavefunction into the cyclic boundary condition gives us

$$
Ae^{i m_{\ell}\phi}+Be^{-i m_{\ell}\phi}=Ae^{i m_{\ell}\phi+2π}+Be^{-i m_{\ell}\phi+2π}
$$

- Simplifying the expression and using some exponential properties, we will arrive at

$$
\left(Ae^{i m_{\ell}\phi}+Be^{-i m_{\ell}\phi}\right)=\left(Ae^{i m_{\ell}\phi}+Be^{-i m_{\ell}\phi}\right)\times e^{i m_{\ell}2π}
$$

- If we cancel out the terms, we will be left with

$$
1=e^{i m_{\ell}2π}
$$

Using Euler's identity, we can express the exponential in terms of sine and cosine

$$
1=\cos(2πm_{\ell})+i\sin(2πm_{\ell})
$$

- Since 1 has no imaginary part to it, the sine term must be equal to zero and the cosine term must be equal to one. This will occur only when 2πmℓ is an integer multiple of 2π

$$
m_{\ell}\times 2π=0(2π) \ , \ \pm 1(2π) \ , \ \pm 2(2π) \ , \ \pm 3(2π) \ , \cdots
$$

- Hence, $m_{\ell}$ can only adopt integer values, making it a quantum number

$$
m_{\ell}=0 \ , \ \pm 1 \ , \ \pm 2 \ , \ \pm 3 \ , \cdots
$$

- Positive values of $m_{\ell}$ corresponds to rotation in a clockwise sense around the z-axis, while negative values of $m_{\ell}$ corresponds to rotation in a counter-clockwise sense around the z-axis
- The wavefunctions can therefore be written in the form $e^{im_{\ell}\phi}$, where $m_{\ell}$ is allowed to take either positive or negative values (or 0)

$$
\Psi(\phi)=Ne^{i m_{\ell}\phi}
$$

- N is the normalization constant

The determination of the wavefunction is not yet complete as it still needs to be normalized

- Due to the cyclic nature of this situation, the interval of the inner product integral will be between 0 and 2π

$$
\braket{\Psi|\Psi}=\int_{0}^{2π}{\Psi(\phi)^*\Psi(\phi)}
$$

- The norm is therefore given by

$$
|\Psi(\phi)|=\boxed{\sqrt{\int_{0}^{2π}{\left(Ne^{i m_{\ell}\phi}\right)^*\left(Ne^{i m_{\ell}\phi}\right)}}=N\sqrt{\int_{0}^{2π} {e^{-i m_{\ell}\phi}e^{i m_{\ell}\phi}}}=N\sqrt{\int_{0}^{2π}{1}}}=N\sqrt{2π}
$$

- Hence, the normalized wavefunction is

$$
\Psi(\phi)=\boxed{\frac{Ne^{i m_{\ell}\phi}}{N\sqrt{2π}}}=\frac{1}{\sqrt{2π}}e^{i m_{\ell}\phi}
$$

Both the cosine and sine part are acceptable solution to the Schrödinger equation. We can therefore interpret the cosine and sine part are wavefunctions that describe rotation in the positive and negative direction respectively

- Cosine function as an acceptable wavefunction

$$
\Psi_{+}(\phi)=\frac{1}{\sqrt{\pi}}\cos(|m_{\ell}|\phi)
$$

- Sine function as an acceptable wavefunction

$$
\Psi_{-}(\phi)=\frac{1}{\sqrt{\pi}}\sin(|m_{\ell}|\phi)
$$

The wavefunction shows that the particle will have a standing wave-like behavior when confined within the ring. But note that the case in which $m_{ℓ} = 0$ is not allowed for the sine function since the particle vanishes everywhere and is untainable

- The linear representation will be as such

![quantum_rotation_2.png|420](/images/notes/rotation/quantum_rotation_2.png)

- The cyclic representation will be as such
  
  ![quantum_rotation_3.png|420](/images/notes/rotation/quantum_rotation_3.png)
- If we are only concern with the relative sign of the wavefunction, we can represent it as such
  
  ![quantum_rotation_4.png|420](/images/notes/rotation/quantum_rotation_4.png)

### Energy of The Particle

Since the potential energy along the ring is zero, the particle's rotational kinetic energy is equal to the total energy

- We can determine the eigenvalue energy through some simple substitution

$$
\boxed{m_{\ell}=\frac{\sqrt{2mr^{2}E}}{\hbar}} \implies \boxed{E=\frac{m_{\ell}^2\hbar^2}{2mr^2}}
$$

- $mr^2$ is nothing but the moment of inertia of the system, $I$

$$
E=\frac{m_{\ell}^2\hbar^2}{2I}
$$

The expression of the eigenvalue energy has important implicantions on the meaning of the quantum number m_

- The occurence of $m_{\ell}$ as its square implies that the energy of rotation is independent of the direction of rotation ( sing of $m_{\ell}$ ). Hence, states with a non-zero value of $m_{\ell}$ are two-fold degenerate
- The state described by $m_{\ell} = 0$ is non-degenerate and has an energy equal to zero, which means that there is no zero-point energy in this situation
- This can easily be rationalized by the fact that all the sine and cosine wavefunctions of the same $m_{\ell}$ for all $m_{\ell} > 0$ have identical form. Such symmetry results in the two-fold degeneracy

### Quantization of Angular Momentum

The angular momentum operator can be determined by revisiting classical physics

- Since we are working with a particle rotating on the x-y plane, its total angular angular momentum is given by the angular momentum along the z-axis, which can be defined as such in classical physics

$$
L_{z}=xp_{y}-yp_{x}
$$

- Substituting the linear momentum and coordinate with their respective operators, and we will obtain the expression for the angular momentum operator along the z-axis

$$
\widehat{L_z}=\boxed{\widehat{x}\left(-i\hbar\frac{\partial}{\partial y}\right)-\widehat{y}\left(-i\hbar\frac{\partial}{\partial x}\right)=-i\hbar \left(\widehat{x}\frac{\partial}{\partial y}-\widehat{y}\frac{\partial}{\partial x}\right)}=-i\hbar \left(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\right)
$$

We are working in the spherical coordinates, so we should represent the angular momentum operator along the z-axis in spherical coordinates

- Recall the relevant conversion relations

$$
\begin{matrix} x=r\sin(\theta)\cos(\phi) \\\\ y=r\sin(\theta)\sin(\phi)\end{matrix}
$$

- Substituting the Cartesian coordinates with the spherical coordinates

$$
\widehat{L_z}=-i\hbar r \sin(\theta)\left(\cos(\phi)\frac{\partial}{\partial y}-\sin(\phi)\frac{\partial}{\partial x}\right)
$$

- Using the chain rule we can change the independent variable

$$
\widehat{L_z}=\boxed{-i\hbar r \sin(\theta)\left(\cos(\phi)\left[\frac{\partial}{\partial \phi}\times\frac{\partial \phi}{\partial y}\right]-\sin(\phi)\left[\frac{\partial}{\partial \phi}\times\frac{\partial \phi}{\partial x}\right]\right)}=-i\hbar\frac{\partial}{\partial\phi}
$$

Now that we have the angular momentum operator along the z-axis, we can find the angular momentum with ease

- Due to the spherical symmetry of the system, the system, and thus the Hamiltonian operator, is invariant under rotation. In other words, the Hamiltonian commutes with the angular momentum operator, $[H,L_z]=0$, and so the wavefunction is an eigenfunction of the angular momentum operator

$$
\widehat{L_z}\Psi(\phi)=L_z\Psi(\phi)
$$

- Inserting the wavefunction and angular momentum operator along the z-axis we derived into the equation will give us

$$
-i\hbar\frac{\partial}{\partial\phi}\left[\frac{1}{\sqrt{2π}}e^{i m_{\ell}\phi}\right]=L_z\left[\frac{1}{\sqrt{2π}}e^{i m_{\ell}\phi}\right]
$$

- After performing the differentiation, we are left with

$$
-i^2m_{\ell}\hbar\left[\frac{1}{\sqrt{2π}}e^{i m_{\ell}\phi}\right]=L_z\left[\frac{1}{\sqrt{2π}}e^{i m_{\ell}\phi}\right]
$$

- After some simplification, we will get the expression

$$
L_z=m_{\ell}\hbar
$$

The fact that the angular momentum is directly proportional to mℓ reinforces a few key concept

- The sign of $m_{\ell}$ determines the direction of rotation as it directly influences the sign of the angular momentum
- The speed of rotation depends on the magnitude of m_

There are some new implication now that we related angular momentum and m_

- Since $m_{\ell}$ is quantized, the angular momentum must also be quantized
- Unlike in classical physics, the quantized angular momentum does not depend on the the mass or moment of inertia
- Since the quantized values of angular momentum depend on $m_{\ell}$ , but not $m_{\ell}$^2, every wavefunction has its own characteristic value of angular momentum. Degenerates states will have the same magnitude of angular momentum, but opposite sign
- Since the number of nodes increases with $m_{\ell}$, an increase in the number of nodes is related to an increase in magnitude of the angular momentum

## Particle Rotating on a Sphere

Let us consider a particle constrained to move anywhere on the surface of a sphere with a fixed radius

![quantum_rotation_5.png|330](/images/notes/rotation/quantum_rotation_5.png)

- The sphere can be thought of as a three-dimensional stacking of rings
- The situation is similar to that of a particle in a box. The particle is free to move on the surface of the sphere since the potential energy is 0 along the path, but it cannot escape the sphere as the potential energy outside is infinite

### Wavefunction

We can construct the Schrödinger equation for this motion

- In spherical coordinates, the kinetic energy operator has the form

$$
\scriptsize \boxed{\nabla^{2}=\frac{1}{r}\frac{\partial^2}{\partial r^2} \ r+\frac{1}{r^{2}}\left(\frac{1}{\sin^{2}(\theta)}\frac{\partial^{2}}{\partial \phi^{2}}+\frac{1}{\sin(\theta)}\frac{\partial}{\partial \theta}\sin(\theta)\frac{\partial}{\partial \theta}\right)}\xRightarrow[]{ \frac{\partial^2}{\partial r^2} = 0 }\boxed{\widehat{\text{KE}} = \frac{-\hbar^{2}}{2mr^{2}}\left(\frac{1}{\sin^{2}(\theta)}\frac{\partial^{2}}{\partial \phi^{2}}+\frac{1}{\sin(\theta)}\frac{\partial}{\partial \theta}\sin(\theta)\frac{\partial}{\partial \theta}\right)}
$$

- The sphere ensures that the particle experience zero potential energy along its surface, but infinite potential energy outside of it

$$
\footnotesize\boxed{V(r,\theta,\phi)=\begin{cases}
      0 & \text{on the surface of the sphere} \\
      \infty & \text{outside of the surface of the sphere}
   \end{cases}}\implies\boxed{\widehat{V}=\begin{cases}
      0\times & \text{on the surface of the sphere} \\
      \infty\times & \text{outside of the surface of the sphere}
\end{cases}}
$$

- Hence, we will have two Schrödinger equations, one for the area on the surface of the sphere and one for the space outside the surface of the sphere

$$
\small \text{on the surface of the sphere} \\ \boxed{\left[\frac{-\hbar^{2}}{2mr^{2}}\left(\frac{1}{\sin^{2}(\theta)}\frac{\partial^{2}}{\partial \phi^{2}}+\frac{1}{\sin(\theta)}\frac{\partial}{\partial \theta}\sin(\theta)\frac{\partial}{\partial \theta}\right)+0\right]\Psi(\theta,\phi) = E \times\Psi(\theta,\phi)}
\\   \\ \text{outside of the surface of the sphere} \\ \boxed{\left[\frac{-\hbar^{2}}{2mr^{2}}\left(\frac{1}{\sin^{2}(\theta)}\frac{\partial^{2}}{\partial \phi^{2}}+\frac{1}{\sin(\theta)}\frac{\partial}{\partial \theta}\sin(\theta)\frac{\partial}{\partial \theta}\right)+\infty\right]\Psi(\theta,\phi) = E \times\Psi(\theta,\phi)}
$$

- Just like before, to satisfy the Schrödinger equation outside the ring, the value of the wavefunction outside the ring must be equal to zero. Hence, we will only be focusing on solving the Schrödinger equation inside the ring

The wavefunction only has two independent variables, $\theta$ and $\phi$. These two angles do not depend on each other, so we can separate the wavefunction

$$
\Psi(\theta,\phi)=\Theta(\theta)\times\Phi(\phi)
$$

- $\Theta(\theta)$ is a function that varies with $\theta$ only, and is independent of $\phi$
- $\Phi(\phi)$ is a function that varies with $\phi$ only, and is independent of $\theta$

We can now solve the Schrödinger equation in terms of those two newly defined functions

$$
\frac{-\hbar^{2}}{2mr^{2}}\left(\frac{1}{\sin^{2}(\theta)}\frac{\partial^{2}\Psi(\theta,\phi)}{\partial \phi^{2}}+\frac{1}{\sin(\theta)}\frac{\partial}{\partial \theta}\sin(\theta)\frac{\partial \Psi(\theta,\phi)}{\partial \theta}\right) = E \times\Psi(\theta,\phi) \\  \\ \Downarrow \\  \\ \frac{-\hbar^{2}}{2mr^{2}}\left(\frac{1}{\sin^{2}(\theta)}\frac{\partial^{2}\Theta(\theta)\Phi(\phi)}{\partial \phi^{2}}+\frac{1}{\sin(\theta)}\frac{\partial}{\partial \theta}\sin(\theta)\frac{\partial \Theta(\theta)\Phi(\phi)}{\partial \theta}\right) = E \times\Theta(\theta)\Phi(\phi)
$$

- Since $\Theta(\theta)$ and $\Phi(\phi)$ do not vary with $\phi$ and $\theta$ respectively, their partial derivatives with those variables will be zero. Using the product rule will give us

$$
\frac{-\hbar^{2}}{2mr^{2}}\left(\frac{\Theta(\theta)}{\sin^{2}(\theta)}\frac{d^{2}\Phi(\phi)}{d \phi^{2}}+\frac{\Phi(\phi)}{\sin(\theta)}\frac{d}{d \theta}\sin(\theta)\frac{d \Theta(\theta)}{d \theta}\right) = E \times\Theta(\theta)\Phi(\phi)
$$

- If we divide the whole equation by $\Psi(\theta,\phi) = \Theta(\theta)\times\Phi(\phi)$ and multiply it by $\sin^{2}(\theta)$, we can ensure each term only deals with one independent variable

$$
\frac{-\hbar^{2}}{2mr^{2}}\left(\frac{1}{\Phi(\phi)}\frac{d^{2}\Phi(\phi)}{d \phi^{2}}+\frac{\sin(\theta)}{\Theta(\theta)}\frac{d}{d \theta}\sin(\theta)\frac{d \Theta(\theta)}{d \theta}\right) = E \times \sin^{2}(\theta)
$$

- We can group the terms with the same independent variables together to see that the two groups are equal in magnitude but opposite in sign

$$
\frac{-\hbar^{2}}{2mr^{2}}\frac{1}{\Phi(\phi)}\frac{d^{2}\Phi(\phi)}{d \phi^{2}}=\frac{\hbar^{2}}{2mr^{2}}\frac{\sin(\theta)}{\Theta(\theta)}\frac{d}{d \theta}\sin(\theta)\frac{d \Theta(\theta)}{d \theta} + E \times \sin^{2}(\theta)
$$

- By acknowledging that the two sides of the equation have the same value and are constant, we obatin two simpler ordinary differential equations

$$
\text{ Differential Equation for}\ \Phi(\phi) \\ \boxed{\frac{-\hbar^{2}}{2mr^{2}}\frac{1}{\Phi(\phi)}\frac{d^{2}\Phi(\phi)}{d \phi^{2}} = \varpi}  \\  \\  \\ \text{ Differential Equation for}\ \Theta(\theta) \\
\boxed{\frac{\hbar^{2}}{2mr^{2}}\frac{\sin(\theta)}{\Theta(\theta)}\frac{d}{d \theta}\sin(\theta)\frac{d \Theta(\theta)}{d \theta} + E \times \sin^{2}(\theta) = \varpi}
$$

- $\varpi$ is a placeholder constant

We shall first solve the easier differential equation

$$
\frac{-\hbar^{2}}{2mr^{2}}\frac{1}{\Phi(\phi)}\frac{d^{2}\Phi(\phi)}{d \phi^{2}} = \varpi
$$

- A simple rearrangement reveals that this differential equation is practically identical to the Schrödinger equation for a particle in a ring

$$
\boxed{\frac{-\hbar^{2}}{2mr^{2}}\frac{d^{2}\Phi(\phi)}{d \phi^{2}} = \varpi \times \Phi(\phi)} \\  \\  \boxed{\frac{-\hbar^{2}}{2mr^{2}}\frac{d^{2}\Psi_{\text{ring}}(\phi)}{d \phi^{2}}= E_{\text{ring}} \times\Psi_{\text{ring}}(\phi)}
$$

- Simply by comparing terms, we can immediately know that $\Phi(\phi)$ and $\varpi$ are just the wavefunctions and energy of a particle in a ring

$$
\boxed{\Phi(\phi)=\frac{1}{\sqrt{2π}}e^{i m_{\ell}\phi}}  \\  \\ \boxed{\varpi=E_{\text{ring}}=\frac{m_{\ell}^2\hbar^2}{2mr^2}}
$$

Now that we know what $\varpi$ is, we can set up a differential equation to solve for $\Theta(\theta)$

$$
\frac{\hbar^{2}}{2mr^{2}}\frac{\sin(\theta)}{\Theta(\theta)}\frac{d}{d \theta}\sin(\theta)\frac{d \Theta(\theta)}{d \theta} + E \times \sin^{2}(\theta) = \varpi \\  \\ \Downarrow \\  \\ \frac{\hbar^{2}}{2mr^{2}}\frac{\sin(\theta)}{\Theta(\theta)}\frac{d}{d \theta}\sin(\theta)\frac{d \Theta(\theta)}{d \theta} + E \times \sin^{2}(\theta) = \frac{m_{\ell}^2\hbar^2}{2mr^2} \\  \\ \Downarrow \\  \\ \frac{\sin(\theta)}{\Theta(\theta)}\frac{d}{d \theta}\left[\sin(\theta)\frac{d \Theta(\theta)}{d \theta}\right] + \frac{2IE}{\hbar^2} \sin^{2}(\theta) - m_{\ell}^2=0
$$

- Our task is to find physically acceptable solutions for this equation over the range of $0 ≤ \theta ≤ \pi$. For this purpose, it is mathematically convenient to change the independent variable from $\theta$ to $\sin(\theta)$ or $\cos(\theta)$

We shall first derive the differential equations with $\sin(θ)$ as the independent variable

- Using the chain rule, we can change the independent variable of the differential operator from $θ$ to $\sin(θ)$

$$
\frac{d}{d\theta}=\boxed{\frac{d\sin(\theta)}{d\theta}\times\frac{d}{d\sin(\theta)}}=\cos(\theta)\frac{d}{d\sin(\theta)}
$$

- Rewritting the differential equation using the new differential operator

$$
\frac{\sin(\theta)\cos(\theta)}{\Theta(\theta)}\frac{d}{d \sin(\theta)}\left[\sin(\theta)\cos(\theta)\frac{d \Theta(\theta)}{d \sin(\theta)}\right]+ \frac{2IE}{\hbar^2} \sin^{2}(\theta) - m_{\ell}^2=0
$$

- Using the product rule and some simplification

$$
\small\frac{\sin(\theta)\cos(\theta)}{\Theta(\theta)}\left[\left(\cos(\theta)+\sin(\theta)\frac{d\cos(\theta)}{d \sin(\theta)}\right)\frac{d \Theta(\theta)}{d \sin(\theta)}+\sin(\theta)\cos(\theta)\frac{d^{2} \Theta(\theta)}{d \sin^{2}(\theta)}\right]+ \frac{2IE}{\hbar^2} \sin^{2}(\theta) - m_{\ell}^2=0
$$

- Using the trigonometric identity, $\sin^{2}(\theta) = 1 – \cos^{2}(\theta)$, we can determine that $\frac{d\cos(\theta)}{d \sin(\theta)}$ is just -\frac{\sin(\theta)}

$$
\small\frac{\sin(\theta)\cos(\theta)}{\Theta(\theta)}\left[\left(\cos(\theta)-\frac{\sin^{2}(\theta)}{\cos(\theta)}\right)\frac{d \Theta(\theta)}{d \sin(\theta)}+\sin(\theta)\cos(\theta)\frac{d^{2} \Theta(\theta)}{d \sin^{2}(\theta)}\right]+ \frac{2IE}{\hbar^2} \sin^{2}(\theta) - m_{\ell}^2=0
$$

- We then distribute the $\cos(\theta)$ within the bracket

$$
\small\frac{\sin(\theta)}{\Theta(\theta)}\left[\Big(\cos^{2}(\theta)-\sin^{2}(\theta)\Big)\frac{d \Theta(\theta)}{d \sin(\theta)}+\sin(\theta)\cos^{2}(\theta)\frac{d^{2} \Theta(\theta)}{d \sin^{2}(\theta)}\right]+ \frac{2IE}{\hbar^2} \sin^{2}(\theta) - m_{\ell}^2=0
$$

- Using the trigonometric identity, $\sin^{2}(\theta) = 1 – \cos^{2}(\theta)$, we make sure $sin(\theta)$ is the only independent variable in the equation

$$
\small\frac{\sin(\theta)}{\Theta(\theta)}\left[\Big(1-2\sin^{2}(\theta)\Big)\frac{d \Theta(\theta)}{d \sin(\theta)}+\sin(\theta)\Big(1-\sin^2(\theta)\Big)\frac{d^{2} \Theta(\theta)}{d \sin^{2}(\theta)}\right]+ \frac{2IE}{\hbar^2} \sin^{2}(\theta) - m_{\ell}^2=0
$$

- After some algebaric manipulation, we will arrive at our desired differential equation

$$
\left[\sin^{2}(\theta)\Big(1-\sin^{2}(\theta)\Big)\frac{d^{2} }{d \sin^{2}(\theta)}+\sin(\theta)\Big(1-2\sin^2(\theta)\Big)\frac{d }{d \sin(\theta)}+ \frac{2IE}{\hbar^2} \sin^{2}(\theta) - m_{\ell}^2\right]\Theta(\theta)=0
$$

Now that we have a differential equation with sin(θ) as the independent variable, we can proceed with the power series method

- To save time writing, we shall denote $\sin(\theta)$ as $s$ such that differential equation will become

$$
\left[s^{2}\Big(1-s^{2}\Big)\frac{d^{2} }{d s^{2}}+s\Big(1-2s^2\Big)\frac{d }{d s}+ \frac{2IE}{\hbar^2} s^{2} - m_{\ell}^2\right]\Theta(\theta)=0
$$

- Let us suppose that the function $\Theta(\theta)$ has a power series representation at the ordinary point of $s= 0$

$$
\Theta(\theta)=\sum\limits_{w=0}^{\infty}{ \varsigma_w s^{w}}
$$

- If we were to substitute the power series into the differential equation, we will obtain

$$
s^{2}\Big(1-s^{2}\Big)\sum\limits_{w=2}^{\infty}{ w(w-1)\varsigma_w s^{w-2}}
+s\Big(1-2s^2\Big)\sum\limits_{w=1}^{\infty}{ w\varsigma_w s^{w-1}}- \left( \frac{2IE}{\hbar^2} s^{2} - m_{\ell}^2\right)\sum\limits_{w=0}^{\infty}{ \varsigma_w s^{w}} =0
$$

- The first two series can start at w = 0 without changing the value of the series as the terms corresponding to "w = 0" and "w=1" are equal to zero

$$
s^{2}\Big(1-s^{2}\Big)\sum\limits_{w=0}^{\infty}{ w(w-1)\varsigma_w s^{w-2}}
+s\Big(1-2s^2\Big)\sum\limits_{w=0}^{\infty}{ w\varsigma_w s^{w-1}}- \left( \frac{2IE}{\hbar^2} s^{2} - m_{\ell}^2\right)\sum\limits_{w=0}^{\infty}{ \varsigma_w s^{w}} =0
$$

- After multiplying the coefficients into the series, we will obtain six series

$$
\small\sum\limits_{w=0}^{\infty}{ w(w-1)\varsigma_w s^{w}}-\sum\limits_{w=0}^{\infty}{ w(w-1)\varsigma_w s^{w+2}}+\sum\limits_{w=0}^{\infty}{ w\varsigma_w s^{w}}-\sum\limits_{w=0}^{\infty}{ 2w\varsigma_w s^{w+2}}+\sum\limits_{w=0}^{\infty}{ \frac{2IE}{\hbar^2}\varsigma_w s^{w+2}}-\sum\limits_{w=0}^{\infty}{ m_{\ell}^{2}\varsigma_w s^{w}}=0
$$

- We group the series with the same exponentials together

$$
\sum\limits_{w=0}^{\infty}{\varsigma_w s^{w}\big[w(w-1)+w-m_{\ell}^{2}\big]}-
\sum\limits_{w=0}^{\infty}{\varsigma_w s^{w+2}\big[w(w-1)+2w-\frac{2IE}{\hbar^2}\big]}=0
$$

- Shifting the index of the second series up by 2 such that all the exponentials are the same
- We group the series with the same exponentials together

$$
\sum\limits_{w=0}^{\infty}{\varsigma_w s^{w}\big[w(w-1)+w-m_{\ell}^{2}\big]}-
\sum\limits_{w=2}^{\infty}{\varsigma_{w-2} s^{w}\big[(w-2)(w-3)+2(w-2)-\frac{2IE}{\hbar^2}\big]}=0
$$

- We then extract the terms corresponding to "w = 0" and "w = 1" of the first series, such that it can also start from w = 2

$$
\small-m_{\ell}^{2}\varsigma_0+(1-m_{\ell}^{2})\varsigma_1s+\sum\limits_{w=2}^{\infty}{\varsigma_w s^{w}\big[w(w-1)+w-m_{\ell}^{2}\big]}-
\sum\limits_{w=2}^{\infty}{\varsigma_{w-2} s^{w}\big[(w-2)(w-3)+2(w-2)-\frac{2IE}{\hbar^2}\big]}=0
$$

- Now that the two series have the same exponential and index, we can merge the two

$$
\small-m_{\ell}^{2}\varsigma_0+(1-m_{\ell}^{2})\varsigma_1s+
\sum\limits_{w=2}^{\infty}{s^{w}\Big\{\varsigma_w\big[w(w-1)+w-m_{\ell}^{2}\big]-\varsigma_{w-2}\left[(w-2)(w-3)+2(w-2)-\frac{2IE}{\hbar^2}\right]}\Big\}=0
$$

- Since the exponentials cannot be zero, we can obtain a recurrence relation

$$
\varsigma_w\big[w(w-1)+w-m_{\ell}^{2}\big]-\varsigma_{w-2}\left[(w-2)(w-3)+2(w-2)-\frac{2IE}{\hbar^2}\right]\Big\}=0
$$

- After some algebaric manipulation, we will have

$$
\frac{\varsigma_w}{\varsigma_{w-2}}=\frac{(w-1)(w-2)-\frac{2IE}{\hbar^2}}{w^2-m_{\ell}^2}
$$

- The series we obtained is divergent and thus does not yield an acceptable wavefunction. To avoid this infinity catastrophe is to ensure the series terminate after a finite number of terms. In other words, we are assuming that there is a maximum value of $w – 2$ for which $a_{w–2} ≠ 0$ , we call this value $\ell$

$$
\boxed{(w-2)_{\text{maximum}}=\ell}\implies\boxed{\frac{\varsigma_{\ell+2}}{\varsigma_{\ell}}=\frac{\ell(\ell+1)-\frac{2IE}{\hbar^2}}{(\ell+2)^{2}-m_{\ell}^2}}
$$

- The series terminates at $\varsigma_{\ell}$, so $\varsigma_{\ell+2}$ must be equal to zero. This is only true if

$$
\boxed{\varsigma_{\ell+2}=0}\implies\boxed{\ell(\ell+1)=\frac{2IE}{\hbar^2}}
$$

- Since ℓ represents the degree of the polynomial, it can be any non-negative integers

$$
\ell=0 \ , \ 1 \ , \ 2 \ , \ 3 \ , \cdots
$$

- We have effectively introduced a new quantum number, $\ell$. Its emergence originates from the additional cyclic boundary condition that requires the wavefunction to match itself across the pole of the sphere

Now that we have obtained the new quantum number, $\ell$, we are in a position to actually solve for $\Theta(\theta)$. This can be done by deriving the other variant of the differential equation with $\cos(\theta)$ as the independent variable

- Before we change the variable, we should update our differential equation using our newly found relation

$$
\boxed{\frac{2IE}{\hbar^2}=\ell(\ell+1)}\implies\boxed{\frac{\sin(\theta)}{\Theta(\theta)}\frac{d}{d \theta}\left[\sin(\theta)\frac{d \Theta(\theta)}{d \theta}\right] + \ell(\ell+1) \sin^{2}(\theta) - m_{\ell}^2=0}
$$

- Using the chain rule, we can change the independent variable of the differential operator from $θ$ to $\cos(θ)$

$$
\frac{d}{d\theta}=\boxed{\frac{d\cos(\theta)}{d\theta}\times\frac{d}{d\cos(\theta)}}=-\sin(\theta)\frac{d}{d\cos(\theta)}
$$

- Rewritting the differential equation using the new differential operator

$$
\frac{\sin^{2}(\theta)}{\Theta(\theta)}\frac{d}{d \cos(\theta)}\left[\sin^{2}(\theta)\frac{d \Theta(\theta)}{d \cos(\theta)}\right] + \ell(\ell+1) \sin^{2}(\theta) - m_{\ell}^2=0
$$

- Using the product rule and some simplification

$$
\frac{\sin^{2}(\theta)}{\Theta(\theta)}\left[\frac{d \sin^{2}(\theta)}{d \cos(\theta)}\frac{d \Theta(\theta)}{d \cos(\theta)}+\sin^{2}(\theta)\frac{d^{2} \Theta(\theta)}{d \cos^{2}(\theta)}\right] + \ell(\ell+1) \sin^{2}(\theta) - m_{\ell}^2=0
$$

- Using the trigonometric identity, $\sin^{2}(\theta) = 1 – \cos^{2}(\theta)$, we can determine that $\frac{d \sin^{2}(\theta)}{d \cos(\theta)}$ is just $-2\cos(\theta)$

$$
\frac{\sin^{2}(\theta)}{\Theta(\theta)}\left[\Big(-2\cos(\theta)\Big)\frac{d \Theta(\theta)}{d \cos(\theta)}+\sin^{2}(\theta)\frac{d^{2} \Theta(\theta)}{d \cos^{2}(\theta)}\right] + \ell(\ell+1) \sin^{2}(\theta) - m_{\ell}^2=0
$$

- After some algebaric manipulation, we will arrive at a well studied differential equation, the Legendre's Associated Differential Equation

$$
\left[(1-\cos(\theta))^{2}\frac{d^2}{d \cos^{2}(\theta)}-2\cos(\theta)\frac{d}{d\cos(\theta)}+\ell(\ell+1)-\frac{m_{\ell}^2}{1-\cos(\theta)^2}\right]\Theta(\theta)=0
$$

Unsurprisingly, the solution of The Legendre's Associated Differential Equation is the associated Legendre polynomials $P_{\ell,m_{\ell}}$

$$
\Theta(\theta)=P_{\ell,m_{\ell}}(\cos(\theta))=\frac{(-1)^{\ell}}{2^{\ell}\ell!}\times\frac{d^{\ell-m_\ell}}{d \cos^{\ell-m_{\ell}}(\theta)}\sin^{2\ell}(\theta)
$$

- $\ell$ indicates the maximum power of $\theta$ terms and the total order of combination of $\cos(θ)$ and $\sin(θ)$ terms in the Legendre polynomials

The fact that the associated Lengendre polynomials are the solutions to the equation, it introduces a relation between the two quantum number, $m_ℓ$ and $ℓ$

- We note that the associated Lengendre polynomials are polynomials of degree "$ℓ \ – \ m_ℓ$". Therefore, we have the relation

$$
|m_{\ell}≤\ell|
$$

- The absolute value of $m_ℓ$ is always less than or equal to the value of $ℓ$ of the wavefunction
- Because $m_ℓ$ can have integer values from $–ℓ$ to $+ℓ$ ( including 0 ), there are a total of $2ℓ+1$ possible values of mℓ for each value of $ℓ$

$$
m_\ell \begin{cases}
      \ell & \ \ \text{maximum value of} \ m_{\ell} \\
      \ell-1 \\ \ell-2 \\ : \\ -\ell+2 \\ -\ell+1
      \\ -\ell & \ \ \text{minimum value of} \ m_{\ell}
   \end{cases}
$$

Now that we have the solution to both Φ(ϕ) and Θ(θ), we can multiply them together and normalize the wavefunction to get

$$
\Psi(\theta,\phi)=\sqrt{\frac{(2\ell+1)(\ell-|m_\ell|)}{4π(\ell+|m_\ell|)}}\times\frac{1}{\sqrt{2}}e^{im_\ell\phi}\times\frac{(-1)^{\ell}}{2^{\ell}\ell!}\times\frac{d^{\ell-m_\ell}}{d \cos^{\ell-m_{\ell}}(\theta)}\sin^{2\ell}(\theta)
$$

- These wavefunctions does not depend on either the mass of the particle or the radius of the sphere that defines the system
- These wavefunctions are so important in quantum mechanics that they are given the special name, spherical harmonics, and are denoted as $\Upsilon_{\ell,m_{\ell}}(\theta,\phi)$
- The reason why they are so important is due to the fact that they are fundamental description of waves on spherical surfaces

We should be familiar with the notion of harmonics, even though we have not explicitly stated it in this manner

- When we considered the case where the particle is travelling in one-dimensional, we determined that the eigenfunctions are simple trigonometric or exponential functions of $x$. The trigonometric form is identical to the harmonic amplitude of a standing wave and we can refer to these functions as "linear harmonics"
- When we considered the case where the particle is rotating in a ring, we determined that the eigenfunctions can be expressed as simple trigonometric or exponential functions of $ϕ$. By analogy with the linear motion, we can refer to these functions as "circular harmonics"
- Now, when we are considering the case where the particle is free to move on the surface of the sphere, we determined that the eigenfunctions can also be expressed in terms of trigonometric and exponential functions of $ϕ$ and $θ$. Hence, we refer to these type of functions as spherical harmonics

The spherical harmonics shows that the particle will have a standing wave-like behavior when confined on the surface of the sphere

- If we only focus on the relative position of the nodes, we will notice that the number of nodes of the wavefunction increases with the value of $ℓ$
  
  ![quantum_rotation_6.png|470](/images/notes/rotation/quantum_rotation_6.png)
- Wavefunctions with the same absolute value of $m_ℓ$ yields wavefunction of the same shape, but they are different because they are "pointing" in different directions

Although the spherical harmonics seem to have wildly different shapes, it is important to bear in mind that they are really nothing but spherical wavefunctions

- All the perculier geometries are just the result of plotting the wavefunctions on the surface of the sphere
- The lobes of the spherical harmonics are identical to the crests and troughs of a sinusodial function
- Just like any functions, spherical harmonics can have different signs or phases at different region and in between those regions are the nodes

Apart from the spherical harmonic that corresponds to $ℓ = 0$, all the spherical harmonics are highly antisotropic

- Antisotropic means that, for a given radial dependence, the probability distribution is concentrated in the vicinity of certain preferred directions and vanishes along other directions
- We shall see later that the antisotropy plays an important role in chemistry

### Energy of the particle

Since the potential energy on the surface of the sphere is zero, the particle's rotational kinetic energy is equal to the total energy

- We can determine the eigenvalue energy of the particle by using one of the relation we derived earlier

$$
\frac{2IE}{\hbar^2}=\ell(\ell+1)
$$

- After some simple rearrangements, we will obtain the expression for the eigenenergy of a particle on a sphere

$$
E=\frac{\ell(\ell+1)\hbar^2}{2I}
$$

The expression of the eigenvalue energy tells us that the energy depends on $ℓ$, but not $m_ℓ$

- This is consistent with the fact that the kinetic energy increases with the curvature of the wavefunction
- Since it is $ℓ$, not $m_ℓ$ ,that determines the number of nodes, and thus the curvature of the wavefunction, it is $ℓ$ that determines the eigenenergy, not $m_ℓ$

We can see that each value of $m_ℓ$ corresponds to one particular wavefunction, but the eigenenergy is independent of $m_ℓ$

- We can therefore conclude that the number of degeneracy depends on the number of different values of $m_ℓ$ for a given value of $ℓ$
- Since there are $2ℓ+1$ different value of $m_ℓ$, and thus $2ℓ+1$ different wavefunctions, for each value of $ℓ$, each energy level is $2ℓ+1$-fold degenerate
- The degeneracy with respect to $m_ℓ$ is due to the symmetry of the spherical harmonics

### Orbital Angular Momentum

In spherical harmonics, we can see that the particle is rotating around a center on the surface of a sphere, analogous to planetery orbit

- Therefore, we refer to this kind of angular momentum in quantum mechanics as orbital angular momentum

The total orbital angular momentum can be determined by revisiting classical physics

- In classical physics, the rotational kinetic energy can be expressed in terms of the total angular momentum

$$
\text{KE}_{\text{rotation}}=\frac{L_{\text{total}}^2}{2I}
$$

- Comparing this to the one we derived earlier

$$
\frac{\ell(\ell+1)\hbar^2}{2I}=\frac{L_{\text{total}}^2}{2I}
$$

- Simplifying the expression will give us

$$
L_{\text{total}}=\hbar\sqrt{\ell(\ell+1)}
$$

The expression we derived has two important implication

- Even though the orbital angular momentum along the z-axis depends on $m_\ell$, the total orbital angular momentum depends on $ℓ$ only
- The total orbital angular momentum is quantized since $\ell$ is a quantum number

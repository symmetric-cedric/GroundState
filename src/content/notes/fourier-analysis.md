---
title: Fourier Analysis
level: 1
order: 7
prerequisites:
  - abstract-vector-space
---

Fourier transformation allows us to convert a function with space or time as the independent variable into a function with spatial frequency or temporal frequency as the independent variable

- In other words, it decomposes the function into its frequency components

The Fourier series expansion is an intuitive and special version of the Fourier transformation

- The Fourier series allows a periodic function to be represented as an infinite sum of sinusoidal functions at definite frequency equal to multiples of the fundamental frequency
- The Fourier transform allows an aperiodic function to be expressed as an integral sum over a continuous range of frequency

A lot of the idea of Fourier transformation stems from abstract vector space, where the basis vectors are the sinusoids

- The understanding of functions as vectors is therefore crucial

## Fourier Series

### Orthogonality of Sinusoidal Functions

When working with functions, we need a basis to represent them

- The usual basis set works well due to its orthonormality
- However, it is possible to find other orthonormal basis

In Fourier analysis, we are interested in using a basis of sinusoidal functions to represents functions

![fourier_analysis_1.png|400](/images/notes/fourier-analysis/fourier_analysis_1.png)

- In other words, we are interested in constructing periodic functions as a linear combination of sine and cosine functions of different angular frequency

$$
f(x)=\sum\limits_{\omega=0}^\infty{ \big[S_\omega \sin(\omega x) + C_\omega \cos(\omega x)\big]}
$$

- We choose our basis functions to be sine and cosine functions of different angular frequency

$$
\begin{matrix} \sin(0 x) & \sin(1 x) & \sin(2 x) & \sin(3 x) & \cdots \\ \cos(0 x) & \cos(1 x) & \cos(2 x) & \cos(3 x)  & \cdots \end{matrix}
$$

- We can immediately separate out the basis set into two categories

$$
\begin{matrix} \boxed{\begin{matrix} \sin(0 x) = 0 \\ \cos(0 x)=1 \end{matrix}} & \text{and} & \boxed{\begin{matrix} \sin(1 x) & \sin(2 x) & \sin(3 x) & \cdots \\  \cos(1 x) & \cos(2 x) & \cos(3 x)  & \cdots \end{matrix}} \\ \text{Constants} & & \text{Actual Sinusoidal Functions} \end{matrix}
$$

- Hence, functions can be written as a linear combination of this form

$$
f(x)= \Big( S_0 \times 0 +C_0 \times 1 \Big) +\sum\limits_{\omega=1}^\infty{ \big[S_\omega \sin(\omega x) + C_\omega \cos(\omega x)\big]}
$$

- For the sake of simplicity, we shall write it as

$$
f(x)= \lambda\times 1 +\sum\limits_{\omega=1}^\infty{ \big[S_\omega \sin(\omega x) + C_\omega \cos(\omega x)\big]}
$$

The power of this basis stems from the fact that all the basis functions are orthogonal to each other

- Since sinusoidal functions are periodic functions, the interval of the inner product will be defined to be twice the period $\ [\  –T, +T \ ]$

$$
\braket{\ g(x)\ | \ h(x) \ }= \int_{-T}^{+T}{g(x)^* h(x) dx}
$$

- Since our chosen basis functions are all real functions, their inner product is commutative
- We shall show that this chosen basis is orthogonal by showing that the inner products between any two different basis functions must be zero

The basis function, 1, is orthogonal to all sine and cosine functions

- The inner products between 1 and the sinusoids are given by the integral

$$
\braket{\ 1 \ | \ \sin(\omega x) \ }= \int_{-T}^{+T}{1\times \sin(\omega x) dx} \\[0.9em] \braket{\ 1 \ | \ \cos(\omega x) \ }= \int_{-T}^{+T}{1\times \cos(\omega x) dx}
$$

- Performing the definite integration will give us

$$
\braket{\ 1 \ | \ \sin(\omega x) \ }= \frac{-1}{\omega}\Big[\cos(\omega T) - \cos(-\omega T) \Big] \\[0.9em] \braket{\ 1 \ | \ \cos(\omega x) \ }= \frac{+1}{\omega}\Big[\sin(\omega T)-\sin(-\omega T)\Big]
$$

- For the sinusoids to fit the interval, the angular frequencies are restricted to $\omega=\frac{n\pi}{T}$, where $n$ is a positive integer. Expressing the angular frequency in terms of the period gives

$$
\braket{\ 1 \ | \ \sin(\omega x) \ }= \frac{-1}{\omega}\Big[\cos(\frac{n\pi}{T} \times T) - \cos(-\frac{n\pi}{T} \times T) \Big] \\[0.9em] \braket{\ 1 \ | \ \cos(\omega x) \ }= \frac{+1}{\omega}\Big[\sin(\frac{n\pi}{T} \times T)-\sin(-\frac{n\pi}{T} \times T)\Big]
$$

- After some simplification with the properties of the sinusoids, we will have

$$
\braket{\ 1 \ | \ \sin(\omega x) \ }= \frac{-1}{\omega}\Big[\cos(n\pi) - \cos(n\pi) \Big] \\[0.9em] \braket{\ 1 \ | \ \cos(\omega x) \ }= \frac{+1}{\omega}\Big[\sin(n\pi)+\sin(n\pi)\Big]
$$

- The two cosine terms are identical, and since $n$ is an integer, $\sin(n\pi)=0$, so we can show that

$$
\braket{\ 1 \ | \ \sin(\omega x) \ }= \frac{-1}{\omega}\Big[0\Big]  \\[0.9em] \braket{\ 1 \ | \ \cos(\omega x) \ }= \frac{+1}{\omega}\Big[0+0\Big]
$$

- The constant function, 1 , is therefore orthogonal to sine and cosine functions of all angular frequency

$$
\braket{\ 1 \ | \ \sin(\omega x) \ }= 0 \\[0.9em] \braket{\ 1 \ | \ \cos(\omega x) \ }=0
$$

All sine and cosine functions are orthogonal to each other

- The inner product between sine and the cosine is given by the integral

$$
\braket{\ \sin(\omega_s x) \ | \ \cos(\omega_c x) \ }= \int_{-T}^{+T}{\sin(\omega_s x) \cos(\omega_c x) dx}
$$

- We shall express the sine and cosine functions using Euler's identity

$$
\braket{\ \sin(\omega_s x) \ | \ \cos(\omega_c x) \ }= \int_{-T}^{+T}{\Big(\frac{e^{i\omega_s x}-e^{-i\omega_s x}}{2i} \Big)\Big(\frac{e^{i\omega_c x}+e^{-i\omega_c x}}{2} \Big)dx}
$$

- Expanding the expression will give us

$$
\braket{\ \sin(\omega_s x) | \cos(\omega_c x) \ }= \frac{1}{4i}\int_{-T}^{+T}{\Big( e^{i (\omega_c + \omega_s)x}-e^{i (\omega_c - \omega_s)x}+e^{-i (\omega_c - \omega_s)x}-e^{-i (\omega_c + \omega_s)x}\Big)dx}
$$

- Over a symmetric interval, $e^{ikx}$ and $e^{-ikx}$ integrate to the same value, $(e^{ikT}-e^{-ikT})/ik$. Performing the integration term by term, we will obtain

$$
\begin{aligned}\braket{\ \sin(\omega_s x) \ | \ \cos(\omega_c x) \ }=\frac{1}{4i}\Bigg[&\frac{e^{i(\omega_c+\omega_s)T}-e^{-i(\omega_c+\omega_s)T}}{i(\omega_c+\omega_s)}-\frac{e^{i(\omega_c-\omega_s)T}-e^{-i(\omega_c-\omega_s)T}}{i(\omega_c-\omega_s)}\\[0.6em] &+\frac{e^{i(\omega_c-\omega_s)T}-e^{-i(\omega_c-\omega_s)T}}{i(\omega_c-\omega_s)}-\frac{e^{i(\omega_c+\omega_s)T}-e^{-i(\omega_c+\omega_s)T}}{i(\omega_c+\omega_s)}\Bigg]\end{aligned}
$$

- The first and last terms cancel, and so do the two middle terms. This holds for any pair of frequencies, even $\omega_c=\omega_s$, where the two middle integrals are both simply $2T$

- Sine and cosine functions are therefore orthogonal to each other at all angular frequency

$$
\braket{\ \sin(\omega_s x) \ | \ \cos(\omega_c x) \ }=0
$$

Sine and cosine functions are orthogonal to other sine and cosine functions of different angular frequency respectively

- The inner products between two sine functions and two cosine functions of different angular frequency are given by the integrals

$$
\braket{\ \sin(\omega_\alpha x) \ | \ \sin(\omega_\beta x) \ }= \int_{-T}^{+T}{\sin(\omega_\alpha x) \sin(\omega_\beta x) dx}  \\[0.9em] \braket{\ \cos(\omega_\alpha x) \ | \ \cos(\omega_\beta x) \ }= \int_{-T}^{+T}{\cos(\omega_\alpha x) \cos(\omega_\beta x) dx}
$$

- We shall express the sine and cosine functions using Euler's identity

$$
\braket{\ \sin(\omega_\alpha x) \ | \ \sin(\omega_\beta x) \ }= \int_{-T}^{+T}{\Big(\frac{e^{i\omega_\alpha x}-e^{-i\omega_\alpha x}}{2i} \Big) \Big(\frac{e^{i\omega_\beta x}-e^{-i\omega_\beta x}}{2i} \Big) dx}  \\[0.9em] \braket{\ \cos(\omega_\alpha x) \ | \ \cos(\omega_\beta x) \ }= \int_{-T}^{+T}{\Big(\frac{e^{i\omega_\alpha x}+e^{-i\omega_\alpha x}}{2} \Big) \Big(\frac{e^{i\omega_\beta x}+e^{-i\omega_\beta x}}{2} \Big) dx}
$$

- Expanding the expression will give us

$$
\braket{\ \sin(\omega_\alpha x) \ | \ \sin(\omega_\beta x) \ }= \frac{-1}{4}\int_{-T}^{+T}{ e^{i(\omega_\alpha+\omega_\beta)x}-e^{i(\omega_\alpha-\omega_\beta)x}-e^{-i(\omega_\alpha-\omega_\beta)x}+e^{-i(\omega_\alpha+\omega_\beta)x} dx}
\\[0.9em]
\braket{\ \cos(\omega_\alpha x) \ | \ \cos(\omega_\beta x) \ }= \frac{+1}{4}\int_{-T}^{+T}{ e^{i(\omega_\alpha+\omega_\beta)x}+e^{i(\omega_\alpha-\omega_\beta)x}+e^{-i(\omega_\alpha-\omega_\beta)x}+e^{-i(\omega_\alpha+\omega_\beta)x} dx}
$$

- If we then express the angular frequency in terms of the period of the function $(\omega_\alpha + \omega_\beta)$ and $(\omega_\alpha - \omega_\beta)$ will become $\frac{(n_\alpha +n_\beta) \pi}{T}$ and $\frac{(n_\alpha - n_\beta) \pi}{T}$ respectively. Since $e^{ikx}$ and $e^{-ikx}$ integrate to the same value over a symmetric interval, performing the integration gives

$$
\braket{\ \sin(\omega_\alpha x) \ | \ \sin(\omega_\beta x) \ }=\frac{-1}{2}\Bigg[\frac{e^{i(n_\alpha +n_\beta) \pi}-e^{-i(n_\alpha +n_\beta) \pi}}{i(\omega_\alpha + \omega_\beta)} - \frac{e^{i(n_\alpha -n_\beta) \pi}-e^{-i(n_\alpha -n_\beta) \pi}}{i(\omega_\alpha - \omega_\beta)}\Bigg] \\[0.9em]
\braket{\ \cos(\omega_\alpha x) \ | \ \cos(\omega_\beta x) \ }=\frac{+1}{2}\Bigg[\frac{e^{i(n_\alpha +n_\beta) \pi}-e^{-i(n_\alpha +n_\beta) \pi}}{i(\omega_\alpha + \omega_\beta)} + \frac{e^{i(n_\alpha -n_\beta) \pi}-e^{-i(n_\alpha -n_\beta) \pi}}{i(\omega_\alpha - \omega_\beta)}\Bigg]
$$

- If we express the exponentials back in terms of sines, each numerator becomes $2i\sin\big((n_\alpha \pm n_\beta)\pi\big)$, which is zero because $n_\alpha \pm n_\beta$ is an integer. Note that $\omega_\alpha\neq\omega_\beta$ is needed here, otherwise the second fraction is not defined

$$
\braket{\ \sin(\omega_\alpha x) \ | \ \sin(\omega_\beta x) \ }=\frac{-1}{2}\Bigg[\frac{0}{i(\omega_\alpha + \omega_\beta)} - \frac{0}{i(\omega_\alpha - \omega_\beta)}\Bigg] \\[0.9em]
\braket{\ \cos(\omega_\alpha x) \ | \ \cos(\omega_\beta x) \ }=\frac{+1}{2}\Bigg[\frac{0}{i(\omega_\alpha + \omega_\beta)} + \frac{0}{i(\omega_\alpha - \omega_\beta)}\Bigg]
$$

- Sine and cosine functions are therefore orthogonal to themselves when the angular frequency is different

$$
\braket{\ \sin(\omega_\alpha x) \ | \ \sin(\omega_\beta x) \ }= 0 \\[0.9em]
\braket{\ \cos(\omega_\alpha x) \ | \ \cos(\omega_\beta x) \ }=0
$$

### Trigonometric Representation of Periodic Functions

Although an orthogonal basis set is useful, we can go one step further and turn it into an orthonormal basis

- The above basis functions can be easily normalized by dividing each of them by the square root of their inner product

$$
\frac{1}{\sqrt{\braket{1|1}}} \\[0.9em] \frac{\sin(\omega x)}{\sqrt{\braket{\sin(\omega x)|\sin(\omega x)}}} \\[0.9em]  \frac{\cos(\omega x)}{\sqrt{\braket{\cos(\omega x)|\cos(\omega x)}}}
$$

- Expressing the inner products as definite integrals

$$
\frac{1}{\sqrt{\int_{-T}^{+T}{1\times 1 \ dx}}} \\[0.9em] \frac{\sin(\omega x)}{\sqrt{\int_{-T}^{+T}{\sin(\omega x) \sin(\omega x) \ dx}}} \\[0.9em]  \frac{\cos(\omega x)}{\sqrt{\int_{-T}^{+T}{\cos(\omega x) \cos(\omega x) \ dx}}}
$$

- After the computation, our orthonormal basis will look like such

$$
\frac{1}{\sqrt{2T}} \\[0.9em] \frac{\sin(\omega x)}{\sqrt{T}} \\[0.9em]  \frac{\cos(\omega x)}{\sqrt{T}}
$$

The implication of choosing sinusoids as the basis functions is that we can represent any periodic functions as their linear combination

$$
f(x)= \lambda\times \frac{1}{\sqrt{2T}} +\sum\limits_{\omega=1}^\infty{ \big[S_\omega \frac{\sin(\omega x)}{\sqrt{T}} + C_\omega \frac{\cos(\omega x)}{\sqrt{T}}\big]}
$$

- To find the Fourier series expansion of a function is to find the component of each basis function

The main advantage of using an orthonormal basis is that the inner products between any two orthonormal basis functions must be 0 or 1, which means that the component of each basis can be obtained by determining the inner product between the periodic function and the corresponding basis function

$$
\braket{\text{Basis i}|\text{Basis j}}=\delta_{ij}
$$

- The coefficient of the constant can be determined by finding the inner product between the function and $\frac{1}{\sqrt{2T}}$

$$
\lambda=\braket{\frac{1}{\sqrt{2T}}|f(x)}
$$

- The jth coefficient of the sine basis can be determined by finding the inner product between the function and the jth sine basis

$$
S_j=\braket{\frac{\sin(\omega_j x)}{\sqrt{T}}|f(x)}
$$

- The jth coefficient of the cosine basis can be determined by finding the inner product between the function and the jth cosine basis

$$
C_j=\braket{\frac{\cos(\omega_j x)}{\sqrt{T}}|f(x)}
$$

Having determined the expression for each of the basis, we can rewrite the linear combination

- We shall substitute the coefficients with the corresponding inner products

$$
f(x)= \frac{1}{\sqrt{2T}}\braket{\frac{1}{\sqrt{2T}}|f(x)} +\sum\limits_{\omega=1}^\infty{ \Bigg[\frac{\sin(\omega x)}{\sqrt{T}}\braket{\frac{\sin(\omega x)}{\sqrt{T}}|f(x)}  + \frac{\cos(\omega x)}{\sqrt{T}}\braket{\frac{\cos(\omega x)}{\sqrt{T}}|f(x)} \Bigg]}
$$

- Since we are working with functions, it is often more convenient to express the inner products in terms of definite integrals. We write the integration variable as $x'$ so it is not confused with the $x$ outside the integrals

$$
f(x)= \frac{1}{2T}\int_{-T}^{+T}{f(x')\,dx'} +\sum\limits_{\omega=1}^\infty{ \Bigg[\left(\frac{1}{T}\int_{-T}^{+T}{\sin(\omega x') f(x')\,dx'}\right)\sin(\omega x)+ \left(\frac{1}{T}\int_{-T}^{+T}{\cos(\omega x') f(x')\,dx'}\right)\cos(\omega x) \Bigg]}
$$

### Complex Fourier Series

The consequence of choosing the sinusoids as our orthonormal basis is that we need to compute three different types of definite integrals in order to get the coefficients of the series

- While it is very much doable, it is not efficient by any stretch of the imagination
- The mathematics become easier if we use the exponentials instead of the sinusoids

We wish to keep the orthonormal basis we chose, but change how we represent the basis functions

- Using Euler's Identity, we can rewrite the sine and cosine functions as exponentials

$$
1 \implies e^{i\times 0 x} \\[0.9em] \sin(\omega x) \implies \frac{e^{i\omega x}-e^{-i\omega x}}{2i} \\[0.9em] \cos(\omega x) \implies \frac{e^{i\omega x}+e^{-i\omega x}}{2}
$$

- We can then rewrite the periodic function as a linear combination of the exponentials

$$
f(x)= \frac{\lambda}{\sqrt{2T}}\left(e^{i\times 0 x}\right) +\sum\limits_{\omega=1}^\infty{ \left[\frac{S_\omega}{\sqrt{T}} \left(\frac{e^{i\omega x}-e^{-i\omega x}}{2i}\right) + \frac{C_\omega}{\sqrt{T}} \left(\frac{e^{i\omega x}+e^{-i\omega x}}{2}\right)\right]}
$$

- Expanding and rearranging the expression allows us to simplify the situation

$$
f(x)= \frac{\lambda}{\sqrt{2T}}\left(e^{i\times 0 x}\right)+\sum\limits_{\omega=1}^\infty{ \left[\left( \frac{C_\omega - iS_\omega}{2\sqrt{T}} \right)e^{i\omega x}+\left( \frac{C_\omega + iS_\omega}{2\sqrt{T}} \right)e^{-i\omega x}\right]}
$$

For simplicity's sake, we shall define a new coefficient $\mathscr{F}_\omega$

$$
\mathscr{F}_\omega=\frac{C_\omega + iS_\omega}{2\sqrt{T}}
$$

- The complex conjugate of $\mathscr{F}_\omega$ is therefore given by

$$
\mathscr{F}_\omega^*=\frac{C_\omega - iS_\omega}{2\sqrt{T}}
$$

- $\mathscr{F}_0$ is given by the same pattern

$$
\mathscr{F}_0=\frac{C_0 + iS_0}{2\sqrt{T}}
$$

- This is consistent with the constant term. $S_0=0$, and using the cosine formula at $\omega=0$ gives $\frac{C_0}{2\sqrt{T}}=\frac{1}{2T}\int_{-T}^{+T}{f(x)\,dx}$, which is exactly $\frac{\lambda}{\sqrt{2T}}$

We can rewrite the linear combination with the newly defined coefficients

$$
f(x)= \mathscr{F}_0 \left(e^{i\times 0 x}\right)+\sum\limits_{\omega=1}^\infty{ \left[\mathscr{F}_\omega^* e^{i\omega x}+ \mathscr{F}_\omega e^{-i\omega x}\right]}
$$

- Splitting up the summation will give us

$$
f(x)= \sum\limits_{\omega=1}^\infty{ \left[\mathscr{F}_\omega^* e^{i\omega x}\right]}+\mathscr{F}_0 \left(e^{i\times 0 x}\right)+\sum\limits_{\omega=1}^\infty{ \left[\mathscr{F}_\omega e^{-i\omega x}\right]}
$$

- We then re-index the first summation

$$
f(x)= \sum\limits_{\omega=-1}^{-\infty}{ \left[\mathscr{F}_{-\omega}^* \ e^{-i\omega x}\right]}+\mathscr{F}_0 \left(e^{i\times 0 x}\right)+\sum\limits_{\omega=1}^\infty{ \left[\mathscr{F}_\omega e^{-i\omega x}\right]}
$$

- If we define $\mathscr{F}_\omega$ for negative $\omega$'s by $\mathscr{F}_\omega = \mathscr{F}_{-\omega}^*$, then we can combine all the terms into one summation

$$
f(x)= \sum\limits_{\omega=-\infty}^\infty{ \left[\mathscr{F}_\omega e^{-i\omega x}\right]}
$$

Since we have already derived an expression for determining each $C_\omega$ and $S_\omega$, we should be able to compute $\mathscr{F}_\omega$ with relative ease

$$
\mathscr{F}_\omega=\frac{C_\omega + iS_\omega}{2\sqrt{T}}=\frac{\frac{1}{\sqrt{T}}\int_{-T}^{+T}{\cos(\omega x) f(x)dx}+\frac{i}{\sqrt{T}}\int_{-T}^{+T}{\sin(\omega x) f(x)dx}}{2\sqrt{T}}
$$

- Simplifying the expression will give us

$$
\mathscr{F}_\omega=\frac{1}{2T}\int_{-T}^{+T}{\Big[\cos(\omega x) +i \sin(\omega x)\Big]f(x) \ dx}
$$

- We can use Euler's identity to replace the sine and cosine functions

$$
\mathscr{F}_\omega=\frac{1}{2T}\int_{-T}^{+T}{e^{i\omega x}f(x) \ dx}
$$

## Fourier Transformation

### Extension to Aperiodic Functions

The Fourier series allows us to represent periodic functions in terms of sinusoids, which is often a lot easier to manipulate

- Unfortunately, most functions are aperiodic and blindly using the method above will not work
- However, we can modify the Fourier series expansion slightly such that the representation can be applied to aperiodic functions as well

Consider a simple aperiodic function

![fourier_analysis_2.png|400](/images/notes/fourier-analysis/fourier_analysis_2.png)

- If we were to apply the Fourier series expansion in the same manner we did before, we will be able to replicate its shape with sinusoids, but we will also make an infinite number of unwanted replicates
  
  ![fourier_analysis_3.png|400](/images/notes/fourier-analysis/fourier_analysis_3.png)
- One trick to prevent this is to treat the function as a periodic function, but with an infinite period such that it will never repeat again

We shall convert our aperiodic function into a periodic function of infinite period

- The conversion is only possible by taking the limit, which strongly suggests us to define a new quantity, $\Delta \omega$

$$
\Delta \omega =\boxed{ \omega_{n+1}-\omega_{n}=\frac{(n+1)\pi}{T}-\frac{(n)\pi}{T}}=\frac{\pi}{T}
$$

- We can redefine $\omega$ in terms of $\Delta \omega$

$$
\omega=\boxed{\frac{n\pi}{T}}=n\Delta \omega
$$

- We can redefine $T$ in terms of $\Delta \omega$

$$
T=\boxed{\frac{n\pi}{\omega}=\frac{n\pi}{n\Delta \omega}}=\frac{\pi}{\Delta \omega}
$$

We are now in a position to generalize the Fourier series to aperiodic functions

- For aperiodic functions, the Fourier series only works when the period approaches infinity

$$
f(x)=\lim_{T\to \infty}\sum\limits_{\omega = -\infty}^{\infty}{\mathscr{F}_\omega e^{-i\omega x}}
$$

- We can express $\mathscr{F}_\omega$ in terms of an integral

$$
f(x)=\lim_{T\to \infty}\sum\limits_{\omega = -\infty}^{\infty}{ e^{-i\omega x} \left[\frac{1}{2T}\int_{-T}^{+T}{e^{i\omega x}f(x) \ dx}\right]}
$$

- After making the appropriate substitution with our newly defined $\omega$ and $T$, we are left with

$$
f(x)=\lim_{T\to \infty}\sum\limits_{\omega = -\infty}^{\infty}{ e^{-i\omega x}\times \frac{\Delta \omega}{2π}\int_{-T}^{+T}{e^{i\omega x}f(x) \ dx}}
$$

- Rearranging the expression will allow us to see things more clearly

$$
f(x)=\lim_{T\to \infty}\sum\limits_{\omega = -\infty}^{\infty}{ e^{-i\omega x}\left(\frac{1}{2π}\int_{-T}^{+T}{e^{i\omega x'}f(x') \ dx'}\right)\Delta \omega}
$$

- Since $T$ is inversely proportional to $\Delta \omega$, applying the limit will convert the summation into an integral

$$
f(x)=\frac{1}{2π}\int_{-\infty}^{\infty}{ e^{-i\omega x}\left(\int_{-\infty}^{+\infty}{e^{i\omega x'}f(x') \ dx'}\right) d\omega}
$$

The aperiodic version of Fourier series expansion changes the nature of the coefficient

- As the limit of the period approaches infinity, the change in angular frequency, $\Delta \omega$ , will approach zero and there will be a continuous change in the angular frequency
- Hence, the coefficient, $\mathscr{F}_\omega$, is no longer discrete and will become a continuous function of $\omega$

$$
\boxed{T\to\infty} \implies \boxed{\Delta \omega \to d\omega} \implies \boxed{\mathscr{F}_\omega \to \ \mathscr{F}(\omega)}
$$

- Any function, be it periodic or otherwise, can thus be represented as

$$
f(x)=\frac{1}{2\pi}\int_{-\infty}^{\infty}{\mathscr{F}(\omega)e^{-i\omega x}d\omega}
$$

### Conversion between Domains

The Fourier Transform is much more profound than just a mathematical trick to represent aperiodic functions using the sinusoids

- The Fourier Transform "accidentally" gives us the tool to manipulate functions on a much higher level, which is why we apply the transformation to periodic functions as well

We have established the Fourier series expansion is nothing but expanding a vector in terms of its components in a basis of sinusoids

- Expansion in vector space is unique, in the sense that, only one vector possesses this set of components in that particular basis
- In other words, knowing all the coefficients for each sinusoid is the same as knowing what the function is

We can therefore represent a function, not with an infinite series of sinusoids, but with the coefficient for each angular frequency

$$
\mathscr{F}(\omega)=\int_{-\infty}^{\infty}{e^{i\omega x}f(x) \ dx}
$$

- $\mathscr{F}(\omega)$ is called the Fourier transform of $f(x)$. It is a complex function, which can be represented as the sum of a real and imaginary function
  
  ![fourier_analysis_4.png|400](/images/notes/fourier-analysis/fourier_analysis_4.png)
- The peaks corresponds to the angular frequency of sinusoids that contribute to the representing the function
- The height of the peaks corresponds to contributions or coefficients of the sinusoids of that particular angular frequency

Since $\mathscr{F}(\omega)$ contains equivalent information to that of $f(x)$ as they are just two different ways of looking at a function, we can easily convert $\mathscr{F}(\omega)$ back to $f(x)$

$$
f(x)=\frac{1}{2\pi}\int_{-\infty}^{\infty}{\mathscr{F}(\omega) e^{-i\omega x}\,d\omega}
$$

- This is called the inverse Fourier transform

$\mathscr{F}(\omega)$ and $f( x )$ are describing the same function in the same vector space, but with different basis

- We say that $f( x )$ lives in the x-domain, whereas $\mathscr{F}(\omega)$ lives in the frequency domain

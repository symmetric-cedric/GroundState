---
title: Eigenvalues and Eigenvectors
level: 1
order: 5
prerequisites:
  - determinants
  - inverse-matrix
---

## What a Transformation Leaves Unchanged

When trying to understand something complex, a useful approach is to break it down into simpler components and identify its fundamental properties. In the case of linear transformations, these properties are those that do not depend on the chosen basis. For instance, while the transformation itself is independent of the basis, its matrix representation is not, as each column reflects the transformed basis vectors.

To uncover a characteristic property of a transformation, instead of examining how an individual vector changes, we can look at the transformation's effect on the entire space. In the chapter on determinants, for example, we explored how space was scaled by the transformation, with the scaling factor serving as a key characteristic. Now, we ask: is there any subspace that remains unchanged under the transformation?

The simplest type of subspace is a line through the origin. Every vector on this line is mapped to a scalar multiple of itself, and because the transformation is linear, this scalar is the same for all vectors on the line. Therefore, the problem of finding these invariant lines reduces to identifying special vectors, called **eigenvectors**, that are scaled but not rotated by the transformation.

> [!result]
> Eigenvectors are the vectors that, when transformed, undergo only scalar multiplication, keeping their direction. The scaling factor is the **eigenvalue**:
>
> $$
> \overbrace{\hat\Omega \ \overrightarrow{\scriptsize\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}}^{\tiny\begin{matrix}\text{transformation}\\ \text{of eigenvector}\end{matrix}}
> =\underbrace{\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)\overrightarrow{\scriptsize\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}}_{\tiny\text{scalar multiplication}}
> $$

## Finding Eigenvectors

Eigenvectors satisfy the equation above. At first glance, this equation might seem counterintuitive, as it equates a linear transformation with scalar multiplication, which are typically distinct operations.

### Scalar Multiplication as a Matrix

However, we can express scalar multiplication as a linear transformation. Scalar multiplication scales every basis vector by the same factor, so its matrix has the eigenvalue along the diagonal and zeros everywhere else:

$$
\underbrace{
\begin{bmatrix}
\Omega_{11}&\Omega_{12}&\Omega_{13}&\cdots \\
\Omega_{21}&\Omega_{22}&\Omega_{23}&\cdots \\
\Omega_{31}&\Omega_{32}&\Omega_{33}&\cdots \\
\vdots&\vdots&\vdots&
\end{bmatrix}
\overrightarrow{\small\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}
}_{\large\hat\Omega \ \overrightarrow{\scriptsize\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}}
\ \ = \ \
\underbrace{
\begin{bmatrix}
\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&0&0&\cdots \\
0&\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&0&\cdots \\
0&0&\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\cdots \\
\vdots&\vdots&\vdots&
\end{bmatrix}
\overrightarrow{\small\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}
}_{\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)\overrightarrow{\scriptsize\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}}
$$

Rearranging this equation gives:

$$
\begin{bmatrix}
\Omega_{11}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{12}&\Omega_{13}&\cdots \\
\Omega_{21}&\Omega_{22}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{23}&\cdots \\
\Omega_{31}&\Omega_{32}&\Omega_{33}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\cdots \\
\vdots&\vdots&\vdots&
\end{bmatrix}
\overrightarrow{\small\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}
= \begin{bmatrix}0\\0\\0\\ \vdots\end{bmatrix}
$$

### The Characteristic Polynomial

This means that the "new matrix" transforms the eigenvector into the zero vector, which can only happen in one of two ways: either the eigenvector is the zero vector (which isn't useful), or the new matrix squashes space into a lower dimension, sending a whole line of vectors to zero. Those squashed directions are the meaningful eigenvectors.

$$
\underbrace{
\overrightarrow{\small\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}
=
\begin{bmatrix}0\\0\\0\\ \vdots\end{bmatrix}
}_{\scriptsize\begin{matrix}\text{Option 1:}\\ \text{the eigenvector is the zero vector}\end{matrix}}
\quad \text{or} \quad
\underbrace{
\begin{bmatrix}
\Omega_{11}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{12}&\Omega_{13}&\cdots \\
\Omega_{21}&\Omega_{22}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{23}&\cdots \\
\Omega_{31}&\Omega_{32}&\Omega_{33}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\cdots \\
\vdots&\vdots&\vdots&
\end{bmatrix}
}_{\scriptsize\begin{matrix}\text{Option 2:}\\ \text{this matrix squashes space into a lower dimension}\end{matrix}}
$$

A matrix that squashes space into a lower dimension must have a determinant of zero:

> [!result]
> The eigenvalues are the values that make this determinant vanish:
>
> $$
> \det\left(\begin{bmatrix} \Omega_{11}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{12}&\Omega_{13}&\cdots \\ \Omega_{21}&\Omega_{22}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{23}&\cdots \\ \Omega_{31}&\Omega_{32}&\Omega_{33}-\left({\scriptsize\begin{matrix}\text{eigen}\\\text{value}\end{matrix}}\right)&\cdots \\ \vdots&\vdots&\vdots& \end{bmatrix}\right)=0
> $$

Expanding the $n$-dimensional determinant gives an $n^{\text{th}}$-order polynomial equation in the eigenvalue, called the **characteristic polynomial**. It has $n$ roots, counting repeated roots and complex ones, so an $n$-dimensional transformation has $n$ eigenvalues.

### Solving for the Eigenvector

After solving for the eigenvalues, we can find the entries of the corresponding eigenvectors:

$$
\boxed{\overrightarrow{\small\begin{matrix}\text{eigen}\\ \text{vector}\end{matrix}}=
\begin{bmatrix}\epsilon_1 \\ \epsilon_2 \\ \epsilon_3 \\ \vdots\end{bmatrix}} \quad \Longrightarrow \quad \boxed{\epsilon_i = \ ?}
$$

We plug each solved eigenvalue back into the equation:

$$
{\scriptsize\begin{bmatrix}
\Omega_{11}-\left({\tiny\begin{matrix}\text{solved}\\\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{12}&\Omega_{13}&\cdots \\
\Omega_{21}&\Omega_{22}-\left({\tiny\begin{matrix}\text{solved}\\\text{eigen}\\\text{value}\end{matrix}}\right)&\Omega_{23}&\cdots \\
\Omega_{31}&\Omega_{32}&\Omega_{33}-\left({\tiny\begin{matrix}\text{solved}\\\text{eigen}\\\text{value}\end{matrix}}\right)&\cdots \\
\vdots&\vdots&\vdots&
\end{bmatrix}}
\begin{bmatrix}\epsilon_1 \\ \epsilon_2 \\ \epsilon_3 \\ \vdots\end{bmatrix}
= \begin{bmatrix}0\\0\\0\\ \vdots\end{bmatrix}
$$

Using the rules of matrix multiplication and comparing the entries of the vectors on both sides, we obtain a system of equations:

$$
\scriptsize\begin{array}{c}
\left(\Omega_{11}-{\tiny\begin{matrix}\text{solved}\\\text{eigen}\\\text{value}\end{matrix}}\right)\epsilon_1 + \Omega_{12}\epsilon_2 + \Omega_{13}\epsilon_3 + \cdots = 0 \\[1.2em]
\Omega_{21}\epsilon_1 + \left(\Omega_{22}-{\tiny\begin{matrix}\text{solved}\\\text{eigen}\\\text{value}\end{matrix}}\right)\epsilon_2 + \Omega_{23}\epsilon_3 + \cdots = 0 \\[1.2em]
\Omega_{31}\epsilon_1 + \Omega_{32}\epsilon_2 + \left(\Omega_{33}-{\tiny\begin{matrix}\text{solved}\\\text{eigen}\\\text{value}\end{matrix}}\right)\epsilon_3 + \cdots = 0 \\[0.4em]
\vdots
\end{array}
$$

Because the determinant of this matrix is zero, these equations are not independent: at least one of them can be built from the others. The system therefore never pins down a single answer. It fixes only the *ratios* $\epsilon_1 : \epsilon_2 : \epsilon_3 : \cdots$, that is, the direction of the eigenvector.

> [!result]
> An eigenvector is only defined up to a scalar multiple: any non-zero multiple of it is also an eigenvector with the same eigenvalue. This is exactly the invariant line we set out to find.

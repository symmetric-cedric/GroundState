---
title: Origin of Matrices
level: 1
order: 2
prerequisites:
  - vectors
---

## Linear Transformation

A transformation in linear algebra can be likened to functions in the sense that they both take an input and produce an output. In the context of linear algebra, both the input and output are vectors.

![matrix-1.svg|500](/images/notes/matrices/matrix-1.svg)

To understand the transformation as a whole, we need to consider how every possible input vector maps to the corresponding output vector

![matrix-2.svg|500](/images/notes/matrices/matrix-2.svg)

Since all possible input vectors span the entire space, observing how they transform is equivalent to understanding the transformation of the entire space itself

![matrix-3.svg|500](/images/notes/matrices/matrix-3.svg)

### Linearity

Arbitrary transformations can get very complicated and hard to predict, so we will limit ourselves to linear transformations. A transformation is linear if it satisfies two main properties:

1. **Additivity**: The transformation of the sum of two vectors is equal to the sum of their transformations.

![matrix-4.svg|500](/images/notes/matrices/matrix-4.svg)

2. **Homogeneity (or Scalar Multiplication)**: The transformation of a scalar multiple of a vector is equal to the scalar multiple of the transformation of that vector.

![matrix-5.svg|500](/images/notes/matrices/matrix-5.svg)

In simple terms, a linear transformation preserves vector addition and scalar multiplication, the two fundamental properties of vectors.

### An Array of Transformed Basis Vectors

Just like functions, we can describe a linear transformation numerically:

$$
\text{Trans}(\,\vec{V}\,)= \ \ \overrightarrow{V_{\tiny\text{transformed}}}
$$

- Our objective here is to find a meaningful mathematical representation that can take any appropriate vector as input and produce the corresponding output.

The complexity of our problem is greatly reduced when we realize we can understand the entire transformation by observing its effect on a set of basis vectors. Recall that any vector can be represented as a linear combination of the basis vectors.

$$
\vec{V}=\bm{v_{1}} \overrightarrow{\scriptsize\text{ basis 1 }}+\bm{v_{2}} \overrightarrow{\scriptsize\text{ basis 2 }}+\bm{v_{3}} \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots
$$

When the transformation is linear, we can exploit the additivity and homogeneity properties

<details>
<summary>$\overrightarrow{V_{\tiny\text{transformed}}}=\text{Trans}(\,\vec{V}\,)$</summary>

Expressing the vector as a linear combination of the basis

$$\overrightarrow{V_{\tiny\text{transformed}}}=\text{Trans}(\,\bm{v_{1}} \overrightarrow{\scriptsize\text{ basis 1 }}+\bm{v_{2}} \overrightarrow{\scriptsize\text{ basis 2 }}+\bm{v_{3}} \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots )$$

Using the property of additivity

$$\overrightarrow{V_{\tiny\text{transformed}}}=\text{Trans}(\,\bm{v_{1}} \overrightarrow{\scriptsize\text{ basis 1 }}\,)+\text{Trans}(\,\bm{v_{2}} \overrightarrow{\scriptsize\text{ basis 2 }}\,)+\text{Trans}(\,\bm{v_{3}} \overrightarrow{\scriptsize\text{ basis 3 }}\,)+\cdots$$

Using the property of homogeneity

$$\overrightarrow{V_{\tiny\text{transformed}}}=\bm{v_{1}}\cdot\text{Trans}(\, \overrightarrow{\scriptsize\text{ basis 1 }}\,)+\bm{v_{2}}\cdot\text{Trans}(\, \overrightarrow{\scriptsize\text{ basis 2 }}\,)+\bm{v_{3}}\cdot\text{Trans}(\, \overrightarrow{\scriptsize\text{ basis 3 }}\,)+\cdots$$

Hence, the transformation of the vector depends solely on the transformation of the basis

---

$$
\overrightarrow{V_{\tiny\text{transformed}}}=\bm{v_{1}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}}+\bm{v_{2}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}}+\bm{v_{3}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}}+\cdots
$$

</details>

Geometrically, this means that during a linear transformation, all vectors, including the basis vectors, experience the same type of change. Therefore, any output vector can be obtained by applying the same linear combination to the transformed basis vectors.

![matrix-6.svg|500](/images/notes/matrices/matrix-6.svg)

The fact that the set of components of the transformed vector is identical to that of the original vector means that the effect of a linear transformation can be fully described by how it transforms the basis vectors

$$
\begin{matrix}\vec{V} \\\\ \\ \overrightarrow{V_{\tiny\text{transformed}}} \end{matrix} \quad \begin{matrix}= \\\\ \\ = \end{matrix}\quad \boxed{\begin{matrix}\bf{v_1} \\\\ \\ \bf{v_1} \end{matrix}} \ \begin{matrix}\overrightarrow{\scriptsize\text{ basis 1 }} \\\\ \\ \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}} \end{matrix}\ \ \begin{matrix}+ \\\\ \\ + \end{matrix} \ \ \boxed{\begin{matrix}\bf{v_2} \\\\ \\ \bf{v_2} \end{matrix}} \ \begin{matrix}\overrightarrow{\scriptsize\text{ basis 2 }} \\\\ \\ \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}} \end{matrix}\ \ \begin{matrix}+ \\\\ \\ + \end{matrix}\ \ \boxed{\begin{matrix}\bf{v_3} \\\\ \\ \bf{v_3} \end{matrix}} \ \begin{matrix}\overrightarrow{\scriptsize\text{ basis 3 }} \\\\ \\ \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}} \end{matrix}\ \ \begin{matrix}+ \\\\ \\ + \end{matrix} \ \ \begin{matrix}\cdots \\\\ \\ \cdots \end{matrix}\quad
$$

In other words, if we know how the basis vectors transform, we can easily determine how any vector in the space will change. Having said that, by assembling all the transformed basis vectors together, this array encompasses all the information required to describe the linear transformation

$$
\underbrace{\left[ \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}} \ \ \ \ \cdots \right]}_{\text{an array containing all necessary information}}
$$

- We refer to this array as a matrix.

A matrix can be viewed as a collection of transformed basis vectors, encapsulating all the necessary information to perform a linear transformation.

![matrix-7.svg|500](/images/notes/matrices/matrix-7.svg)

- In this sense, a matrix acts as the operator for linear transformations.

### Matrix-Vector Multiplication

We can readily derive a general expression for how a matrix transforms a vector, a process known as matrix-vector multiplication. 

<details>
<summary>To execute this operation, it's essential to know the components of the transformed basis vectors and the input vector in the original basis.</summary>

$$\mathrm{\Big[\overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}} \ , \ \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}} \ , \ \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}} \ , \ \cdots\Big]\overrightarrow{V}=\overrightarrow{V_{\tiny\text{transformed}}}}$$

Expressing the transformed vector as a linear combination of the transformed basis

$$\mathrm{\Big[\overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}} \ , \ \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}} \ , \ \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}} \ , \ \cdots\Big]\overrightarrow{V}=\bm{v_{1}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}}+\bm{v_{2}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}}+\bm{v_{3}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}}+\cdots}$$

We can then write out all the vectors in their column form

$$
\left[
\begin{bmatrix}\Omega_{11} \\ \Omega_{21} \\ \Omega_{31} \\ \vdots \end{bmatrix} \ , \
\begin{bmatrix}\Omega_{12} \\ \Omega_{22} \\ \Omega_{32} \\ \vdots\end{bmatrix} \ , \
\begin{bmatrix}\Omega_{13} \\ \Omega_{23} \\ \Omega_{33} \\ \vdots\end{bmatrix}
\cdots \right]
\begin{bmatrix}v_{1} \\ v_{2} \\ v_{3} \\ \vdots\end{bmatrix}
=
v_1\begin{bmatrix}\Omega_{11} \\ \Omega_{21} \\ \Omega_{31} \\ \vdots \end{bmatrix}
+
v_2 \begin{bmatrix}\Omega_{12} \\ \Omega_{22} \\ \Omega_{32} \\ \vdots\end{bmatrix}
+
v_3 \begin{bmatrix}\Omega_{13} \\ \Omega_{23} \\ \Omega_{33} \\ \vdots\end{bmatrix}
+ \cdots
$$

As a convention, we leave out the inner brackets

---

$$
\begin{bmatrix}
\Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\
\Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\
\Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\
\vdots & \vdots & \vdots
\end{bmatrix}
\begin{bmatrix}v_{1} \\ v_{2} \\ v_{3} \\ \vdots\end{bmatrix}
=
v_1\begin{bmatrix}\Omega_{11} \\ \Omega_{21} \\ \Omega_{31} \\ \vdots \end{bmatrix}
+
v_2 \begin{bmatrix}\Omega_{12} \\ \Omega_{22} \\ \Omega_{32} \\ \vdots\end{bmatrix}
+
v_3 \begin{bmatrix}\Omega_{13} \\ \Omega_{23} \\ \Omega_{33} \\ \vdots\end{bmatrix}
+ \cdots
$$

</details>

Therefore the computation of matrix-vector multiplication can be reduced to scalar multiplication, something we are already familiar with

$$
\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix} \begin{bmatrix}  v_{1} \\ v_{2} \\ v_{3}\\ : \end{bmatrix}=\begin{bmatrix}  \sum\limits_i{v_i \Omega_{1i}} \\ \sum\limits_i{v_i \Omega_{2i}} \\ \sum\limits_i{v_i \Omega_{3i}}\\ : \end{bmatrix}
$$

## Transformations Across Dimensions

### Dimension of a Vector Space

The dimension of a vector space is defined as the number of basis vectors required to span the entire space. Consider a vector in an $n$-dimensional space. It can be expressed as a linear combination of $n$ basis vectors

$$
\vec{V}=\underbrace{\bm{v_{1}} \overrightarrow{\scriptsize\text{ basis 1 }}+\bm{v_{2}} \overrightarrow{\scriptsize\text{ basis 2 }}+\bm{v_{3}} \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+\bm{v_{n}} \overrightarrow{\scriptsize\text{ basis n }}}_{\text{n basis vectors} \ \rightarrow \ \text{n-dimensions}}
$$

- The number of basis vectors needed to represent any vector in the space determines the dimension of the vector space
- If a vector space has $n$ basis vectors, then it is $n$-dimensional.

In the column form, a vector in an $n$-dimensional space is represented by an $n$-dimensional column vector:

$$
\begin{rcases}\begin{bmatrix}  v_{1} \\ v_{2} \\ v_{3}\\ : \\ v_{n} \end{bmatrix}\end{rcases}{\text{n entries}\rightarrow \text{n-dimensions}}
$$

- Each entry is a scalar that scales the corresponding basis vector $\overrightarrow{\scriptsize\text{ basis i }}$.
- The number of entries in the column vector is equal to the number of basis vectors required to span the space. Therefore, the number of entries directly reflects the dimension of the vector space.

### Dimension of the Transformation Matrix

When performing a linear transformation, the dimensions of the input and output vectors are determined by the dimension of the transformation matrix.

> [!note]
>Suppose we want to describe the transformation of $\vec{V}$, a vector of dimension $n$; we then describe how every basis vector transforms. The corresponding matrix will thus contain $n$ columns, each representing a transformed basis vector
>
>$$\left[ \underbrace{\overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis 1}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis 2}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis 3}\end{matrix}} \ \ \ \ \cdots\quad \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis n}\end{matrix}}}_{\text{n columns} }\right]$$
>- Hence, the number of columns of a matrix corresponds to the dimension of the input vector

> [!note]
>The transformed vector is given by a linear combination of the transformed basis set
>$$ \overrightarrow{V_{\tiny\text{transformed}}} =\bm{v_{1}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}}+\bm{v_{2}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}}+\bm{v_{3}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}}+\cdots+\bm{v_{n}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis n}\end{matrix}}$$
>
> The dimension of the transformed vector thus depends on the dimension of the transformed basis vectors. Suppose the basis vectors are represented by columns of $m$ entries, then the transformed vector will be of dimension $m$ as well.
>$$\overrightarrow{V_{\tiny\text{transformed}}} =\bm{v_{1}} \begin{bmatrix} \Omega_{11} \\ \Omega_{21} \\ \Omega_{31}\\ : \\ \Omega_{m1} \end{bmatrix}+\bm{v_{2}} \begin{bmatrix} \Omega_{12} \\ \Omega_{22} \\ \Omega_{32}\\ : \\ \Omega_{m2} \end{bmatrix}+\bm{v_{3}} \begin{bmatrix} \Omega_{13} \\ \Omega_{23} \\ \Omega_{33}\\ : \\ \Omega_{m3} \end{bmatrix}+\cdots+\bm{v_{n}} \begin{bmatrix} \Omega_{1n} \\ \Omega_{2n} \\ \Omega_{3n}\\ : \\ \Omega_{mn} \end{bmatrix}$$
>
> The corresponding matrix will thus contain $m$ rows
>
> $$\begin{rcases}\left[ \begin{bmatrix} \Omega_{11} \\\ \Omega_{21} \\\ \Omega_{31}\\\ \vdots \\ \Omega_{m1} \end{bmatrix} \ \begin{bmatrix} \Omega_{12} \\\ \Omega_{22} \\\ \Omega_{32}\\\ \vdots \\ \Omega_{m2} \end{bmatrix} \ \begin{bmatrix} \Omega_{13} \\\ \Omega_{23} \\\ \Omega_{33}\\\ \vdots \\ \Omega_{m3} \end{bmatrix} \ \cdots \begin{bmatrix} \Omega_{1n} \\ \Omega_{2n} \\ \Omega_{3n}\\ \vdots \\ \Omega_{mn} \end{bmatrix} \right]\end{rcases} m \text{ rows}$$
>
>- Hence, the number of rows of a matrix corresponds to the dimension of the output vector

### The Shape of a Matrix

Linear transformations can change the dimension of vectors, meaning the dimension of the input vector and the dimension of the output vector can differ. This behaviour depends on the dimensions of the transformation matrix, which determines how vectors are transformed from one space to another.


When there are more columns than rows in a matrix, it means that the dimension of the input space is greater than that of the dimension of the output space

![matrix-8.svg|500](/images/notes/matrices/matrix-8.svg)

- In other words, the transformation squishes space into a lower dimension


When there are more rows than columns in a matrix,it means that the dimension of the input space is smaller than that of the dimension of the output space

![matrix-9.svg|500](/images/notes/matrices/matrix-9.svg)

- In other words, the transformation elevates the vector space into a higher dimension

When there are the same number of rows and columns in a matrix, the dimension of the input space is the same as that of the output space

![matrix-10.svg|500](/images/notes/matrices/matrix-10.svg)

- In other words, the transformation preserves the dimensionality of space

**Dimension Compatibility for Matrix-Vector Multiplication**

Once we understand how the shape of a matrix relates to the dimensionality of the input and output spaces, it becomes clear that there are constraints on matrix-vector multiplication.

> [!result]
> For matrix-vector multiplication to be possible, the dimension of the input vector must match the number of columns in the matrix.
> ![matrix-11.svg|500](/images/notes/matrices/matrix-11.svg)

A matrix with $m$ rows and $n$ columns is denoted as an $m\times n$ matrix. Each element in the matrix is represented by $\Omega_{ij}$, where $i$ is the row index and $j$ is the column index.

## Composite Matrix

In many situations, we encounter the need to perform a series of successive linear transformations. The fundamental principle remains constant: the final transformation can be determined by tracking the set of basis vectors. The intuitive approach to compute the final position of a vector involves multiplying the vector by the corresponding matrices one by one, in a nested fashion

![matrix-12.svg|500](/images/notes/matrices/matrix-12.svg)

- However, this method can become tedious and cumbersome, especially when dealing with numerous transformation steps.
- A more efficient approach is to find the overall effect of the successive transformations using a composite matrix.

The matrix responsible for directly transforming the input vector to the final position is known as the composite matrix.

$$
\widehat{\text{Composite Matrix}} \ \vec{V} = \overrightarrow{V^{(\text{overall})}_{\text{transformed}}}
$$

Since multiplying the vector by the composite matrix has the same effect as multiplying it by a series of individual matrices, we can establish the following equality

$$
\widehat{\text{Composite Matrix}} = \cdots \widehat{\text{Matrix 4}} \ \ \widehat{\text{Matrix 3}} \ \ \widehat{\text{Matrix 2}} \ \ \widehat{\text{Matrix 1}}
$$

- An interesting aspect to note is that matrix multiplication is performed from right to left in this context, which is analogous to the notation used for composite functions.

### Matrix-Matrix Multiplication

To understand matrix multiplication, let's delve into the transformation of basis vectors in each step

$$
\underbrace{
\begin{bmatrix}
\clubsuit_{11} & \clubsuit_{12} & \clubsuit_{13} & \cdots \\
\clubsuit_{21} & \clubsuit_{22} & \clubsuit_{23} & \cdots \\
\clubsuit_{31} & \clubsuit_{32} & \clubsuit_{33} & \cdots \\
\vdots & \vdots & \vdots & \ddots
\end{bmatrix}
}_{\text{Second transformation}}
\underbrace{
\begin{bmatrix}
\heartsuit_{11} & \heartsuit_{12} & \heartsuit_{13} & \cdots \\
\heartsuit_{21} & \heartsuit_{22} & \heartsuit_{23} & \cdots \\
\heartsuit_{31} & \heartsuit_{32} & \heartsuit_{33} & \cdots \\
\vdots & \vdots & \vdots & \ddots
\end{bmatrix}
}_{\text{First transformation}}
=
\underbrace{
\begin{bmatrix}
\diamondsuit_{11} & \diamondsuit_{12} & \diamondsuit_{13} & \cdots \\
\diamondsuit_{21} & \diamondsuit_{22} & \diamondsuit_{23} & \cdots \\
\diamondsuit_{31} & \diamondsuit_{32} & \diamondsuit_{33} & \cdots \\
\vdots & \vdots & \vdots & \ddots
\end{bmatrix}
}_{\text{Overall transformation}}.
$$

Recall that the columns of a matrix represent the transformed basis vectors. Therefore, the columns of the composite matrix represent the final transformed basis vectors

$$
\overrightarrow{\scriptsize\begin{matrix}\text{final}\\\text{transformed}\\\text{basis 1}\end{matrix}}
=
\begin{bmatrix}
\diamondsuit_{11}\\
\diamondsuit_{21}\\
\diamondsuit_{31}\\
\vdots
\end{bmatrix}
\qquad
\overrightarrow{\scriptsize\begin{matrix}\text{final}\\\text{transformed}\\\text{basis 2}\end{matrix}}
=
\begin{bmatrix}
\diamondsuit_{12}\\
\diamondsuit_{22}\\
\diamondsuit_{32}\\
\vdots
\end{bmatrix}
\qquad
\overrightarrow{\scriptsize\begin{matrix}\text{final}\\\text{transformed}\\\text{basis 3}\end{matrix}}
=
\begin{bmatrix}
\diamondsuit_{13}\\
\diamondsuit_{23}\\
\diamondsuit_{33}\\
\vdots
\end{bmatrix}
\quad \cdots
$$

Thus, to find the final transformed basis vectors, we determine how the basis vectors change after each transformation. This can be expressed through matrix-vector multiplication by applying the second transformation to the initially transformed basis vectors.

<details>
<summary>We shall focus on the journey of a given basis set and see how it transforms over the course of each operation</summary>

$$
\overrightarrow{\begin{matrix}\text{original}\\\text{basis }i\end{matrix}}=
\begin{bmatrix}0\\\vdots\\0\\1\\0\\\vdots\\0\end{bmatrix}
$$

Applying the first transformation

$$
\overrightarrow{\begin{matrix}\text{initial}\\\text{transformed}\\\text{basis }i\end{matrix}}
=
\begin{bmatrix}
\heartsuit_{11} & \heartsuit_{12} & \cdots & \heartsuit_{1i} & \cdots\\
\heartsuit_{21} & \heartsuit_{22} & \cdots & \heartsuit_{2i} & \cdots\\
\heartsuit_{31} & \heartsuit_{32} & \cdots & \heartsuit_{3i} & \cdots\\
\heartsuit_{41} & \heartsuit_{42} & \cdots & \heartsuit_{4i} & \cdots\\
\vdots & \vdots &  & \vdots & 
\end{bmatrix}
\begin{bmatrix}
0\\
\vdots\\
1\\
\vdots
\\ 0
\end{bmatrix}
=
\begin{bmatrix}
\heartsuit_{1i}\\
\heartsuit_{2i}\\
\heartsuit_{3i}\\
\heartsuit_{4i}\\
\vdots
\end{bmatrix}
$$

Applying the second transformation

$$
\overrightarrow{\begin{matrix}\text{final}\\\text{transformed}\\\text{basis }i\end{matrix}}
=
\begin{bmatrix}
\clubsuit_{11} & \clubsuit_{12} & \clubsuit_{13} & \cdots\\
\clubsuit_{21} & \clubsuit_{22} & \clubsuit_{23} & \cdots\\
\clubsuit_{31} & \clubsuit_{32} & \clubsuit_{33} & \cdots\\
\vdots & \vdots & \vdots & \ddots
\end{bmatrix}
\begin{bmatrix}
\heartsuit_{1i}\\
\heartsuit_{2i}\\
\heartsuit_{3i}\\
\vdots
\end{bmatrix}
$$

---

$$
\overrightarrow{
\begin{matrix}
\text{final}\\
\text{transformed}\\
\text{basis }i
\end{matrix}}
=
\begin{bmatrix}
\sum\limits_{k}\clubsuit_{1k}\heartsuit_{ki}\\
\sum\limits_{k}\clubsuit_{2k}\heartsuit_{ki}\\
\sum\limits_{k}\clubsuit_{3k}\heartsuit_{ki}\\
\vdots
\end{bmatrix}
$$

</details>

Therefore the computation of matrix-matrix multiplication can be reduced to matrix-vector multiplication, something we are already familiar with. The general expression for matrix-matrix multiplication is given as

$$
\small
\begin{bmatrix}
\clubsuit_{11} & \clubsuit_{12} & \clubsuit_{13} & \cdots \\
\clubsuit_{21} & \clubsuit_{22} & \clubsuit_{23} & \cdots \\
\clubsuit_{31} & \clubsuit_{32} & \clubsuit_{33} & \cdots \\
\vdots & \vdots & \vdots & \ddots
\end{bmatrix}
\begin{bmatrix}
\heartsuit_{11} & \heartsuit_{12} & \heartsuit_{13} & \cdots \\
\heartsuit_{21} & \heartsuit_{22} & \heartsuit_{23} & \cdots \\
\heartsuit_{31} & \heartsuit_{32} & \heartsuit_{33} & \cdots \\
\vdots & \vdots & \vdots & \ddots
\end{bmatrix}
=
\scriptsize
\begin{bmatrix}
\sum\limits_i \clubsuit_{1i}\heartsuit_{i1} &
\sum\limits_i \clubsuit_{1i}\heartsuit_{i2} &
\sum\limits_i \clubsuit_{1i}\heartsuit_{i3} & \cdots \\
\sum\limits_i \clubsuit_{2i}\heartsuit_{i1} &
\sum\limits_i \clubsuit_{2i}\heartsuit_{i2} &
\sum\limits_i \clubsuit_{2i}\heartsuit_{i3} & \cdots \\
\sum\limits_i \clubsuit_{3i}\heartsuit_{i1} &
\sum\limits_i \clubsuit_{3i}\heartsuit_{i2} &
\sum\limits_i \clubsuit_{3i}\heartsuit_{i3} & \cdots \\
\vdots & \vdots & \vdots & \ddots
\end{bmatrix}
$$

### Complications of the Multiplication

The sequence of transformations determines the final result because each step modifies the space or vectors, affecting subsequent steps. Each transformation changes the vectors it is applied to, and subsequent transformations operate on these altered vectors. The intermediate state produced by the first transformation becomes the input for the next, making the final result sensitive to the order of operations.

![matrix-13.svg|500](/images/notes/matrices/matrix-13.svg)

- In other words, matrix-matrix multiplication is non-commutative ( i.e. $\hat{\clubsuit}\hat{\spadesuit}≠\hat{\spadesuit}\hat{\clubsuit}$)

Matrix multiplication can be viewed as a series of matrix-vector multiplications.Therefore, the constraints that apply to matrix-vector multiplication also apply to matrix multiplication. 

![matrix-14.svg|500](/images/notes/matrices/matrix-14.svg)

- Consequently, matrix-matrix multiplication is only possible when the number of columns in the matrix on the left is equal to the number of rows in the matrix on the right

We can predict the dimension of a composite matrix by examining the dimensions of the matrices being multiplied. The composite matrix will have the same number of columns as the dimension of the input vector and the same number of rows as the dimension of the output vector. Specifically, the matrix on the right dictates the number of columns in the composite matrix, while the matrix on the left determines the number of rows.


>[!result]
>To determine if matrix multiplication is allowed and to predict the dimensions of the resulting composite matrix, use the following mnemonic:
>
>$$\underbrace{\text{Matrix } \clubsuit}_{m\times n} \quad \times \quad \underbrace{\text{Matrix } \heartsuit}_{p\times q}$$
>
> - Matrix multiplication is defined if and only if the number of columns of the first matrix equals the number of rows of the second matrix ($n \, = \, p$)
> - The composite matrix has the dimensions of the outer dimensions ($m\times q$)

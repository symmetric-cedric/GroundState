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

Suppose we want to describe the transformation of $\vec{V}$, a vector of dimension $n$; we then describe how every basis vector transforms. The corresponding matrix will thus contain $n$ columns, each representing a transformed basis vector

$$\left[ \underbrace{\overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis 1}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis 2}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis 3}\end{matrix}} \ \ \ \ \cdots\quad \overrightarrow{\scriptsize\begin{matrix}\text{transformed}\\\ \text{basis n}\end{matrix}}}_{\text{n columns} }\right]$$

Hence, the number of columns of a matrix corresponds to the dimension of the input vector

---

The transformed vector is given by a linear combination of the transformed basis set
$$ \overrightarrow{V_{\tiny\text{transformed}}} =\bm{v_{1}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 1}\end{matrix}}+\bm{v_{2}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 2}\end{matrix}}+\bm{v_{3}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis 3}\end{matrix}}+\cdots+\bm{v_{n}} \overrightarrow{\tiny\begin{matrix}\text{transformed}\\ \text{basis n}\end{matrix}}$$

The dimension of the transformed vector thus depends on the dimension of the transformed basis vectors. Suppose the basis vectors are represented by columns of $m$ entries, then the transformed vector will be of dimension $m$ as well.

$$\overrightarrow{V_{\tiny\text{transformed}}} =\bm{v_{1}} \begin{bmatrix} \Omega_{11} \\ \Omega_{21} \\ \Omega_{31}\\ : \\ \Omega_{m1} \end{bmatrix}+\bm{v_{2}} \begin{bmatrix} \Omega_{12} \\ \Omega_{22} \\ \Omega_{32}\\ : \\ \Omega_{m2} \end{bmatrix}+\bm{v_{3}} \begin{bmatrix} \Omega_{13} \\ \Omega_{23} \\ \Omega_{33}\\ : \\ \Omega_{m3} \end{bmatrix}+\cdots+\bm{v_{n}} \begin{bmatrix} \Omega_{1n} \\ \Omega_{2n} \\ \Omega_{3n}\\ : \\ \Omega_{mn} \end{bmatrix}$$

The corresponding matrix will thus contain $m$ rows

$$\begin{rcases}\left[ \begin{bmatrix} \Omega_{11} \\\ \Omega_{21} \\\ \Omega_{31}\\\ \vdots \\ \Omega_{m1} \end{bmatrix} \ \begin{bmatrix} \Omega_{12} \\\ \Omega_{22} \\\ \Omega_{32}\\\ \vdots \\ \Omega_{m2} \end{bmatrix} \ \begin{bmatrix} \Omega_{13} \\\ \Omega_{23} \\\ \Omega_{33}\\\ \vdots \\ \Omega_{m3} \end{bmatrix} \ \cdots \begin{bmatrix} \Omega_{1n} \\ \Omega_{2n} \\ \Omega_{3n}\\ \vdots \\ \Omega_{mn} \end{bmatrix} \right]\end{rcases} m \text{ rows}$$

Hence, the number of rows of a matrix corresponds to the dimension of the output vector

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



## Row Vectors

So far a matrix has been an array of column vectors, with each column recording where one basis vector lands. Rows have only appeared as a count, the number of output dimensions. This section gives rows a meaning of their own.

### The Extreme Case: Many Inputs, One Output

Take the shape rule to its extreme: $n$ input dimensions and $1$ output dimension

$$\begin{bmatrix}
\Omega_1 & \Omega_2 & \Omega_3 & \cdots & \Omega_n
\end{bmatrix}$$

- The matrix has $n$ columns, one per input basis vector
- The matrix has $1$ row, because the output space has a single dimension

The output space is a number line, so the transformation collapses the entire input space onto a line

![matrix-15.svg|500](/images/notes/matrices/matrix-15.svg)

The columns still record where the basis vectors land. On a number line, a landing place is a single number, so each column is a column vector with just one entry. Written side by side, these one-entry columns form a row vector

A row vector is not a new kind of object. It is the smallest possible matrix and corresponds to transformations that turn vectors into a numbers

Applying a row vector uses the matrix-vector multiplication we already have: a weighted sum of the columns, where each column is now a single number

$$
\begin{bmatrix} \Omega_1 & \Omega_2 & \cdots & \Omega_n \end{bmatrix}
\begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix}
= v_1 \Omega_1 + v_2 \Omega_2 + \cdots + v_n \Omega_n
$$

### Collapsing Space Is Projecting It

There is a second way to collapse a space onto a number line

![matrix-16.svg|500](/images/notes/matrices/matrix-16.svg)

1. Lay the number line inside the input space, through the origin, pointing in some direction
2. Project every point perpendicularly onto it. Each point drops straight onto the line, like a shadow
3. Read off where the shadow falls

Every point on a line (or plane) perpendicular to the number line casts its shadow on the same spot, so they all get the same reading. This is exactly the kind of collapse a row vector performs.

Which direction, and how should the readings be marked? Lay the line along the arrow built from the same numbers as the row, written as a column

$$
\vec{\Omega} = \begin{bmatrix} \Omega_1 \\ \Omega_2 \\ \vdots \\ \Omega_n \end{bmatrix}
$$

and mark the readings so that each one is the length of $\vec{r}$ times the length of the shadow (negative when the shadow falls behind the origin). This is the dot product from the chapter on vectors: $\vec{\Omega}\cdot\vec{v}$ is the length of $\vec{\Omega}$ times the length of the projection of $\vec{v}$ onto $\vec{r}$

In an orthonormal basis, the dot product is also

$$
\vec{\Omega}\cdot\vec{v} = \Omega_1 v_1 + \Omega_2 v_2 + \cdots + \Omega_n v_n
$$

which is exactly what the row vector computes. So collapsing and projecting are the same thing

$$
\boxed{
\begin{bmatrix} \Omega_1 & \Omega_2 & \cdots & \Omega_n \end{bmatrix}\vec{v} = \vec{\Omega}\cdot\vec{v}
}
$$

![Projecting the plane onto a tilted line and swinging it down reproduces the collapse; the row's entries are the coordinates of the arrow along that line|720](/images/notes/origin-of-matrices/origin-of-matrices-row-projection.svg)

Check it on a basis vector: the shadow of the $j$-th basis vector reads $\vec{r}\cdot\overrightarrow{\text{basis } j} = r_j$

- $r_j$ is where the $j$-th basis vector lands (the column view)
- $r_j$ is also the $j$-th coordinate of $\vec{r}$ (the arrow view)

Two consequences

- **Every** linear transformation onto a number line is "dot with some fixed arrow", and the arrow's entries are the row's entries
- A row vector can be pictured as an arrow in the input space, lying on its side. Strictly it is a transformation; the arrow is the direction it measures along, and its length scales the readings

This picture relies on an orthonormal basis, our default. In a skewed basis the component formula for the dot product no longer holds, so the arrow with the same entries as the row no longer measures the right thing. The row itself is still a perfectly good transformation.

### Reading a Matrix Along Its Rows

Now take a general matrix $\hat{\Omega}$ with $m$ rows and $n$ columns, where both can be bigger than $1$. The same table of numbers can be read in two directions

- **Read down a column:** where one basis vector lands
- **Read along a row:** a number-line transformation that produces one coordinate of the output

The first reading is how we built the matrix. The rest of this section is about the second.

#### Each Row Produces One Output Coordinate

Write out matrix-vector multiplication one output entry at a time

$$
\begin{aligned}
(\hat{\Omega}\vec{v})_1 &= \Omega_{11}v_1 + \Omega_{12}v_2 + \cdots + \Omega_{1n}v_n \\
(\hat{\Omega}\vec{v})_2 &= \Omega_{21}v_1 + \Omega_{22}v_2 + \cdots + \Omega_{2n}v_n \\
&\;\;\vdots \\
(\hat{\Omega}\vec{v})_m &= \Omega_{m1}v_1 + \Omega_{m2}v_2 + \cdots + \Omega_{mn}v_n
\end{aligned}
$$

- Output coordinate $k$ uses only the entries of row $k$
- Row $k$ on its own is a matrix with one row and $n$ columns: a number-line transformation, exactly as in the previous section
- So output coordinate $k$ is the reading of $\vec{v}$ on row $k$'s number line

Call the arrow whose entries are row $k$

$$
\vec{r}_k = \begin{bmatrix} \Omega_{k1} \\ \Omega_{k2} \\ \vdots \\ \Omega_{kn} \end{bmatrix}
$$

Then matrix-vector multiplication is a stack of dot products

$$
\hat{\Omega}\vec{v} =
\begin{bmatrix} \cdots & \vec{r}_1 & \cdots \\ \cdots & \vec{r}_2 & \cdots \\ & \vdots & \\ \cdots & \vec{r}_m & \cdots \end{bmatrix}\vec{v}
=
\begin{bmatrix} \vec{r}_1\cdot\vec{v} \\ \vec{r}_2\cdot\vec{v} \\ \vdots \\ \vec{r}_m\cdot\vec{v} \end{bmatrix}
$$

#### The Picture: Several Measurements at Once

Each row is a measuring direction in the input space

- Row $k$ lays its own number line along $\vec{r}_k$
- $\vec{v}$ is projected onto that line, and the reading becomes output coordinate $k$
- The output vector is all $m$ readings stacked into a column

So a matrix takes $m$ measurements of its input, each along its own direction, and the list of measurements is the output

![Each row measures the input along its own direction; the readings become the coordinates of the output|720](/images/notes/origin-of-matrices/origin-of-matrices-row-reading.svg)

The two views describe the same transformation in different words

- **Column view:** the output is a combination of the transformed basis vectors, weighted by the input's coordinates
- **Row view:** the output's coordinates are measurements of the input, one per row

#### Where Rows and Columns Live

The rows and the columns of a matrix are vectors in different spaces

- A column has $m$ entries, one per output coordinate: it is a vector in the **output space** (a transformed basis vector)
- A row has $n$ entries, one per input coordinate: it is a vector in the **input space** (a direction to measure along)

This gives the shape rule again, from the other side

- There are $n$ entries in each row because each row has to measure an $n$-dimensional input
- There are $m$ rows because the output needs $m$ coordinates

#### One Entry, Two Meanings

A single entry $\Omega_{kj}$ sits in row $k$ and column $j$, so it has a meaning in each view

- Column view: the $k$-th coordinate of where the $j$-th basis vector lands
- Row view: how much input coordinate $j$ counts towards output coordinate $k$ (the weight row $k$ puts on it)

Both are the same number, because measuring the $j$-th basis vector with row $k$ gives

$$
\vec{r}_k\cdot\overrightarrow{\text{basis } j} = \Omega_{kj}
$$

#### Matrix-Matrix Multiplication, Read Along Rows

In the composite matrix, every entry has the form

$$
\sum_i \clubsuit_{ri}\heartsuit_{ic}
= \left(\text{row } r \text{ of } \hat{\clubsuit}\right)\cdot\left(\text{column } c \text{ of } \hat{\heartsuit}\right)
$$

- Column $c$ of $\hat{\heartsuit}$ is where the $c$-th basis vector lands after the first transformation
- Row $r$ of $\hat{\clubsuit}$ measures coordinate $r$ of the final output
- So entry $(r, c)$ of the composite is coordinate $r$ of where the $c$-th basis vector finally ends up

The compatibility rule follows from this. A row of $\hat{\clubsuit}$ has as many entries as $\hat{\clubsuit}$ has columns, and it has to measure a column of $\hat{\heartsuit}$, which has as many entries as $\hat{\heartsuit}$ has rows. So the two counts must be equal.

#### When the Row View Helps

- When only one output coordinate matters: it depends on one row alone
- When asking which inputs are sent to zero: $\hat{\Omega}\vec{v}=\vec{0}$ exactly when every row reads zero, that is, when $\vec{v}$ is perpendicular to every $\vec{r}_k$
- When building a matrix to a specification: we will construct the inverse matrix row by row, by asking what each row must measure

### Row Space

The **row space** of $\hat{\Omega}$ is the span of its row arrows $\vec{r}_1, \vec{r}_2, \cdots, \vec{r}_m$: every linear combination of them. It lives in the input space.

The row space is the part of the input that the matrix can see. Split any input into a part in the row space and a part perpendicular to every row

$$
\vec{v} = \vec{v}_{\text{row}} + \vec{v}_{\perp}
$$

- Every reading of $\vec{v}_{\perp}$ is zero, so $\hat{\Omega}\vec{v}_{\perp}=\vec{0}$: the perpendicular part is squished away
- So $\hat{\Omega}\vec{v} = \hat{\Omega}\vec{v}_{\text{row}}$: only the part in the row space affects the output

Nothing inside the row space is squished. If a vector in the row space read zero on every row, it would be perpendicular to every row, and so perpendicular to itself, which only $\vec{0}$ is. So the row space lands one-to-one on everything the matrix can output (the span of its columns, the **column space**), and the two have the same number of dimensions.

### Transpose

The **transpose** $\hat{\Omega}^T$ swaps the rows and the columns of $\hat{\Omega}$

$$
\left(\hat{\Omega}^T\right)_{ij} = \Omega_{ji}
$$

- Row $k$ of $\hat{\Omega}$ becomes column $k$ of $\hat{\Omega}^T$
- A matrix with $m$ rows and $n$ columns becomes one with $n$ rows and $m$ columns
- Transposing twice gives back the original: $\left(\hat{\Omega}^T\right)^T = \hat{\Omega}$

For a column vector, the transpose is the row vector with the same entries. This makes the connection between rows and arrows precise

- Row $k$ of $\hat{\Omega}$ is $\vec{r}_k^{\,T}$
- The dot product is a matrix product: $\vec{u}\cdot\vec{v} = \vec{u}^{\,T}\vec{v}$

The transpose also has a meaning of its own. Its columns are the row arrows of $\hat{\Omega}$, so

$$
\hat{\Omega}^T\vec{u} = u_1\vec{r}_1 + u_2\vec{r}_2 + \cdots + u_m\vec{r}_m
$$

Measure the output of $\hat{\Omega}$ along some arrow $\vec{u}$ in the output space

$$
\vec{u}\cdot\left(\hat{\Omega}\vec{v}\right)
= u_1\left(\vec{r}_1\cdot\vec{v}\right) + u_2\left(\vec{r}_2\cdot\vec{v}\right) + \cdots + u_m\left(\vec{r}_m\cdot\vec{v}\right)
= \left(\hat{\Omega}^T\vec{u}\right)\cdot\vec{v}
$$

- $\hat{\Omega}^T$ turns a measuring direction in the output space into the measuring direction in the input space that gives the same reading
- The column space of $\hat{\Omega}^T$ is the row space of $\hat{\Omega}$

The transpose of a product reverses the order

$$
\left(\hat{A}\hat{B}\right)^T = \hat{B}^T\hat{A}^T
$$

- Entry $(r, c)$ of $\hat{A}\hat{B}$ is $(\text{row } r \text{ of } \hat{A})\cdot(\text{column } c \text{ of } \hat{B})$
- Transposing puts it at $(c, r)$, where it reads $(\text{row } c \text{ of } \hat{B}^T)\cdot(\text{column } r \text{ of } \hat{A}^T)$, which is entry $(c, r)$ of $\hat{B}^T\hat{A}^T$

The transpose only flips the table. Apart from special matrices (rotations and reflections), $\hat{\Omega}^T$ does not undo $\hat{\Omega}$.

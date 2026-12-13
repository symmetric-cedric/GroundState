---
title: Linear Transformations
level: 1
order: 3
prerequisites:
  - origin-of-matrices
---

## Defining Features of Inverse Matrices

To establish an expression for computing the inverse of matrices, it is crucial to gain an understanding of their fundamental properties

- By defining the inverse of a matrix as one that undoes its transformation, several immediate properties naturally emerge

### Cancellation Property

Since the transformation caused by the inverse matrix cancels the effect of the original matrix, their composite matrix will have the effect of doing nothing

$$
\hat{\Omega}^{-1}\hat{\Omega}= \ \text{Matrix That Does Nothing}
$$

- A matrix that performs no transformation has its columns as the original basis vectors. We refer to this matrix as the identity matrix, $\hat{I}$

$$
\hat{I}= \left[ \overrightarrow{\scriptsize\begin{matrix}\text{original}\\ \text{basis 1}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{original}\\ \text{basis 2}\end{matrix}} \ \ \ \ \overrightarrow{\scriptsize\begin{matrix}\text{original}\\ \text{basis 3}\end{matrix}} \ \ \ \ \cdots \right] =\begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}
$$

- The definition of the inverse matrix can therefore be summarized as

$$
\hat{\Omega}^{-1}\hat{\Omega}=\hat{I}
$$

### The Identity Matrix

Multiplying any matrix by the identity matrix gives back the same matrix

$$
\hat{\Omega}\hat{I}=\hat{I}\hat{\Omega}=\hat{\Omega}
$$

- This is because the identity matrix does not perform any transformation, so the overall effect is just the other matrix

### The Inverse of a Composite Matrix

The inverse of a composite matrix is the product of the inverse matrices in reverse order

$$
\Big(\hat{A}\hat{B}\Big)^{-1}=\Big(\hat{B}^{-1}\hat{A}^{-1}\Big)
$$

- Reversing the order of the inverse matrices corresponds to reversing the effect of the transformations
  - We can rationalize this as reversing the effect of linear transform from the last transformation to the first

### The Inverse of an Inverse

The inverse of an inverse matrix is the original matrix

$$
\Big(\hat{\Omega}^{-1}\Big)^{-1}=\hat{\Omega}
$$

- Just like how the inverse matrix cancels the effect of the original matrix, we can also say that the original matrix cancels the effect of the inverse matrix

### Order of Multiplication

The order of multiplication between a matrix and its inverse does not affect the result

$$
\hat{\Omega}\hat{\Omega}^{-1}=\hat{\Omega}^{-1}\hat{\Omega}=\hat{I}
$$

- This is because the inverse of an inverse matrix is the original matrix

### Square Matrices and Inverses

Only square matrices have inverses

- We have shown that $\hat{\Omega}\hat{\Omega}^{-1}$ and $\hat{\Omega}^{-1}\hat{\Omega}$ are both valid matrix multiplications, which is only possible when

$$
\boxed{\hat{\Omega}_{\text{column}}=\hat{\Omega}_{\text{row}}^{-1}} \ \ \ \ \text{and} \ \ \ \ \boxed{\hat{\Omega}_{\text{column}}^{-1}=\hat{\Omega}_{\text{row}}}
$$

- Moreover, both $\hat{\Omega}\hat{\Omega}^{-1}$ and $\hat{\Omega}^{-1}\hat{\Omega}$ produce the same matrix, $\hat{I}$, which means the dimensions of the two composite matrices are the same

$$
\boxed{\hat{\Omega}_{\text{row}}=\hat{\Omega}_{\text{row}}^{-1}}  \ \ \ \ \text{and} \ \ \ \ \boxed{\hat{\Omega}_{\text{column}}=\hat{\Omega}_{\text{column}}^{-1}}
$$

- This means that $\Omega_{\text{row}}=\Omega_{\text{column}}=\Omega_{\text{row}}^{-1}=\Omega_{\text{column}}^{-1}$
- In other words, only square matrices can have inverses

### Determinant and Inverses

> [!result]
> Only square matrices with a non-zero determinant have inverses; those with a determinant of zero do not.

- When the determinant of a square matrix is zero, the associated transformation compresses the space into a smaller dimension
  
  ![linear_transformation_18.png|330](/images/notes/linear-transformations/linear_transformation_18.png)
- In these cases, the transformation collapses multiple distinct input vectors into the same output vector
  
  ![linear_transformation_19.png|340](/images/notes/linear-transformations/linear_transformation_19.png)
- To reverse such a transformation, an inverse matrix would need to produce multiple output vectors for a single input vector. However, allowing multiple output vectors violates the fundamental properties of linear transformations, rendering these types of transformations ineligible for inverses
  
  ![linear_transformation_20.png|270](/images/notes/linear-transformations/linear_transformation_20.png)

## Constructing the Inverse Matrix

To compute the inverse matrix, we can derive a general expression that allows us to determine each entry of the inverse

- The inverse matrix is closely connected to the determinant, as both are defined only for square matrices, and the inverse exists only when the corresponding square matrix has a non-zero determinant
- Therefore, we would expect the formula for the inverse matrix to involve the determinant

The goal of the derivation is to find a formula that allows us to determine each entry in the inverse matrix

$$
\hat{\Omega}^{-1}=\footnotesize\begin{bmatrix} \diamondsuit_{11} & \diamondsuit_{12} & \diamondsuit_{13} & \cdots \\ \diamondsuit_{21} & \diamondsuit_{22} & \diamondsuit_{23} & \cdots \\ \diamondsuit_{31} & \diamondsuit_{32} & \diamondsuit_{33} & \cdots \\ : & : & : \end{bmatrix}
$$

- We start by observing that the product of a matrix and its inverse will produce the identity matrix regardless of the order of multiplication

$$
\hat{\Omega}\hat{\Omega}^{-1}=\hat{I} \\ \ \\ \Downarrow \\ \ \\ \scriptsize \begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix} \begin{bmatrix} \diamondsuit_{11} & \diamondsuit_{12} & \diamondsuit_{13} & \cdots \\ \diamondsuit_{21} & \diamondsuit_{22} & \diamondsuit_{23} & \cdots \\ \diamondsuit_{31} & \diamondsuit_{32} & \diamondsuit_{33} & \cdots \\ : & : & : \end{bmatrix}=\begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}
$$

- The rules of matrix multiplication allow us to express the composite matrix as such

$$
\scriptsize\begin{bmatrix} \sum\limits_i{\Omega_{1i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{1i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{1i}\diamondsuit_{i3}} & \cdots \\ \sum\limits_i{\Omega_{2i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{2i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{2i}\diamondsuit_{i3}} & \cdots \\ \sum\limits_i{\Omega_{3i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{3i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{3i}\diamondsuit_{i3}} & \cdots \\ : & : &  : \end{bmatrix} = \small\begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}
$$

- In order to bring determinant into the picture, we shall rewrite all the 1s in the identity matrix as $\frac{\det(\hat{\Omega})}{\det(\hat{\Omega})}$

$$
\footnotesize\begin{bmatrix} \sum\limits_i{\Omega_{1i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{1i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{1i}\diamondsuit_{i3}} & \cdots \\ \sum\limits_i{\Omega_{2i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{2i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{2i}\diamondsuit_{i3}} & \cdots \\ \sum\limits_i{\Omega_{3i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{3i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{3i}\diamondsuit_{i3}} & \cdots \\ : & : &  : \end{bmatrix}= \begin{bmatrix} \frac{\det(\hat{\Omega})}{\det(\hat{\Omega})} & 0 & 0 & \cdots \\ 0 & \frac{\det(\hat{\Omega})}{\det(\hat{\Omega})} & 0 & \cdots \\ 0 & 0 & \frac{\det(\hat{\Omega})}{\det(\hat{\Omega})} & \cdots \\ : & : & : \end{bmatrix}
$$

- We can write each determinant in the matrix in terms of the cofactors

$$
\footnotesize\begin{bmatrix} \sum\limits_i{\Omega_{1i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{1i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{1i}\diamondsuit_{i3}} & \cdots \\ \sum\limits_i{\Omega_{2i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{2i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{2i}\diamondsuit_{i3}} & \cdots \\ \sum\limits_i{\Omega_{3i}\diamondsuit_{i1}} & \sum\limits_i{\Omega_{3i}\diamondsuit_{i2}} & \sum\limits_i{\Omega_{3i}\diamondsuit_{i3}} & \cdots \\ : & : &  : \end{bmatrix} = \begin{bmatrix} \frac{\sum\limits_{i=1}^n{\Omega_{1i}|C_{1i}|}}{\det(\hat{\Omega})} & 0 & 0 & \cdots \\ 0 & \frac{\sum\limits_{i=1}^n{\Omega_{2i}|C_{2i}|}}{\det(\hat{\Omega})} & 0 & \cdots \\ 0 & 0 & \frac{\sum\limits_{i=1}^n{\Omega_{3i}|C_{3i}|}}{\det(\hat{\Omega})} & \cdots \\ : & : & : \end{bmatrix}
$$

- Simply by comparing the diagonal terms of the two matrices in the equation, we can find an expression for the entries of the inverse matrix

$$
\footnotesize\boxed{\sum\limits_i{\Omega_{1i}\diamondsuit_{i1}} = \frac{\sum\limits_{i=1}^n{\Omega_{1i}|C_{1i}|}}{\det(\hat{\Omega})}} \implies \boxed{\diamondsuit_{i1}=\frac{|C_{1i}|}{\det(\hat{\Omega})}} \\  \\ \boxed{\sum\limits_i{\Omega_{2i}\diamondsuit_{i2}} = \frac{\sum\limits_{i=1}^n{\Omega_{2i}|C_{2i}|}}{\det(\hat{\Omega})}} \implies \boxed{\diamondsuit_{i2}=\frac{|C_{2i}|}{\det(\hat{\Omega})}} \\  \\ \boxed{\sum\limits_i{\Omega_{3i}\diamondsuit_{i3}} = \frac{\sum\limits_{i=1}^n{\Omega_{3i}|C_{3i}|}}{\det(\hat{\Omega})}} \implies \boxed{\diamondsuit_{i3}=\frac{|C_{3i}|}{\det(\hat{\Omega})}} \\  \\ \large:
$$

Having deduced the general formula of the entries of the inverse matrix, we can easily compute the inverse of square matrices of any dimension

- Using the above equalities, we can write down the inverse matrix as

$$
\hat{\Omega}^{-1}=\begin{bmatrix} \diamondsuit_{11} & \diamondsuit_{12} & \diamondsuit_{13} & \cdots \\ \diamondsuit_{21} & \diamondsuit_{22} & \diamondsuit_{23} & \cdots \\ \diamondsuit_{31} & \diamondsuit_{32} & \diamondsuit_{33} & \cdots \\ : & : & : \end{bmatrix}=\begin{bmatrix} \frac{|C_{11}|}{\det(\hat{\Omega})} & \frac{|C_{21}|}{\det(\hat{\Omega})} & \frac{|C_{31}|}{\det(\hat{\Omega})} & \cdots \\\\ \frac{|C_{12}|}{\det(\hat{\Omega})} & \frac{|C_{22}|}{\det(\hat{\Omega})} & \frac{|C_{32}|}{\det(\hat{\Omega})} & \cdots \\\\ \frac{|C_{13}|}{\det(\hat{\Omega})} & \frac{|C_{23}|}{\det(\hat{\Omega})} & \frac{|C_{33}|}{\det(\hat{\Omega})} & \cdots \\ : & : & : \end{bmatrix}
$$

- We can then factorize out $\frac{1}{\det(\hat{\Omega})}$

> [!result]
> The inverse is the transposed matrix of cofactors divided by the determinant:
>
> $$
> \hat{\Omega}^{-1}=\footnotesize\frac{1}{\det(\hat{\Omega})}\begin{bmatrix} |C_{11}| & |C_{21}| & |C_{31}| & \cdots \\ |C_{12}| & |C_{22}| & |C_{32}| & \cdots \\ |C_{13}| & |C_{23}| & |C_{33}| & \cdots \\ : & : & : \end{bmatrix}
> $$

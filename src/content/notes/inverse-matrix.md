---
title: Inverse Matrix
level: 1
order: 5
prerequisites:
  - determinants
---

## Defining Features of Inverse Matrices

By defining the inverse of a matrix as one that undoes its transformation, several immediate properties naturally emerge

### Cancellation Property

Since the transformation caused by the inverse matrix cancels the effect of the original matrix, their composite matrix ($\hat{I}$) will have the effect of doing nothing

![inverse-matrix-1.svg](/images/notes/inverse-matrices/inverse-matrix-1.svg)

A matrix that performs no transformation has its columns as the original basis vectors. We refer to this matrix as the identity matrix, $\hat{I}$

![inverse-matrix-2.svg](/images/notes/inverse-matrices/inverse-matrix-2.svg)

The definition of the inverse matrix can therefore be summarized as

$$
\hat{\Omega}^{-1}\hat{\Omega}=\hat{I}
$$

### The Identity Matrix

Multiplying any matrix by the identity matrix gives back the same matrix

$$
\hat{\Omega}\hat{I}=\hat{I}\hat{\Omega}=\hat{\Omega}
$$

This is because the identity matrix does not perform any transformation, so the overall effect is just the other matrix

### The Inverse of a Composite Matrix

The inverse of a composite matrix is the product of the inverse matrices in reverse order

![inverse-matrix-3.svg](/images/notes/inverse-matrices/inverse-matrix-3.svg)

Reversing the order of the inverse matrices corresponds to reversing the effect of the transformations. We can rationalize this as reversing the effect of linear transform from the last transformation to the first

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

We have shown that $\hat{\Omega}\hat{\Omega}^{-1}$ and $\hat{\Omega}^{-1}\hat{\Omega}$ are both valid matrix multiplications. A product is only defined when the number of columns of the left matrix matches the number of rows of the right matrix, so this fixes the shape of $\hat{\Omega}^{-1}$ relative to $\hat{\Omega}$. Moreover, both products give the same matrix, $\hat{I}$, so they must also be the same size, which is only possible if every row count and column count involved is equal.

![inverse-matrix-4.svg](/images/notes/inverse-matrices/inverse-matrix-4.svg)

- In other words, only square matrices can have inverses

### Determinant and Inverses

When the determinant of a matrix is zero, the associated transformation compresses the space into a smaller dimension
  
![inverse-matrix-5.svg](/images/notes/inverse-matrices/inverse-matrix-5.svg)
  
In these cases, the transformation collapses multiple distinct input vectors into the same output vector. To reverse such a transformation, an inverse matrix would need to produce multiple output vectors for a single input vector. 

![inverse-matrix-6.svg](/images/notes/inverse-matrices/inverse-matrix-6.svg)

However, allowing multiple output vectors violates the fundamental properties of linear transformations, rendering these types of transformations ineligible for inverses

> [!result]
> Only square matrices with a non-zero determinant have inverses; those with a determinant of zero do not.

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
\footnotesize\boxed{\sum\limits_i{\Omega_{1i}\diamondsuit_{i1}} = \frac{\sum\limits_{i=1}^n{\Omega_{1i}|C_{1i}|}}{\det(\hat{\Omega})}} \implies \boxed{\diamondsuit_{i1}=\frac{|C_{1i}|}{\det(\hat{\Omega})}} \\[0.9em] \boxed{\sum\limits_i{\Omega_{2i}\diamondsuit_{i2}} = \frac{\sum\limits_{i=1}^n{\Omega_{2i}|C_{2i}|}}{\det(\hat{\Omega})}} \implies \boxed{\diamondsuit_{i2}=\frac{|C_{2i}|}{\det(\hat{\Omega})}} \\[0.9em] \boxed{\sum\limits_i{\Omega_{3i}\diamondsuit_{i3}} = \frac{\sum\limits_{i=1}^n{\Omega_{3i}|C_{3i}|}}{\det(\hat{\Omega})}} \implies \boxed{\diamondsuit_{i3}=\frac{|C_{3i}|}{\det(\hat{\Omega})}} \\[0.9em] \large:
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

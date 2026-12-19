---
title: Vectors
level: 1
order: 1
prerequisites: []
---

## Fundamentals of Vectors

A vector can be represented by an arrow that is pointing from the origin

![vector-1.svg|350](/images/notes/vectors/vector-1.svg)

An arrow vector has two properties

- The length of the arrow vector
- The orientation of the arrow vector

To indicate that a symbol represents a vector in the form of an arrow, we will place an arrow above the symbol

$$
\overrightarrow{\text{vector}}
$$

- This style of notation is only relevant when we want to emphasize that the vector should be treated as arrows
- As you progress further, you will encounter a broader understanding of vectors that goes beyond the concept of arrows. Consequently, a more generalized notation will be employed.

All vectors can undergo two basic arithmetic operations

1. Vector Addition
2. Scalar Multiplication

### Vector Addition

Vector addition is the operation of adding two or more vectors together

$$
\color{#FF0000}\overrightarrow{\text{vector}}\color{currentcolor}+\color{#1BB7EA}\overrightarrow{\text{vector}}\color{currentcolor}=\color{#269326}\overrightarrow{\text{ vector sum}}
$$

Geometrically, we can use the head-to-tail method to determine the vector sum. To add two arbitrary vectors, place the tail of one vector at the head of the other and draw an arrow from the tail of the first vector to the head of the last.
  
  ![vector-2.svg|400](/images/notes/vectors/vector-2.svg)

One way to conceptualize vector addition like this is to view each vector as representing the length and direction of a step that needs to be taken. By adding the vectors together, we obtain a new vector that represents the cumulative effect of following the steps described by each individual vector.

It is not hard to show that which vector's tail is touching which vector's head is irrelevant. In other words, vector addition is commutative

![vector-3.svg|400](/images/notes/vectors/vector-3.svg)
 

### Scalar Multiplication

Scalar multiplication is the operation of multiplying a vector by a number

$$
{\color{#FF99FF}\text{scalar}}\ \cdot \ {\color{#FF9900}\overrightarrow{\text{vector}}}=\color{#B56CDA}\overrightarrow{\text{scaled vector}}
$$

To find the scaled vector, multiply its original length by the scaling factor to produce a new vector with the same orientation but a different length.

![vector-4.svg|400](/images/notes/vectors/vector-4.svg)

- Multiplying a vector by a number scales the vector, so these numbers are called scalars.

There are two aspects to scalar multiplication

![vector-5.svg|400](/images/notes/vectors/vector-5.svg)

1. The sign of the scalar determines the direction of the new vector: positive scalars keep the direction unchanged, while negative scalars reverse it
2. The magnitude of the scalar affects the vector's length: $|\lambda| > 1$ stretches the vector, $0 < |\lambda| < 1$ squishes it, and $|\lambda| = 1$ leaves the length unchanged
   
It should be noted that although scalar multiplication can change the direction and length of the vector, the vector will always remain on the same line. We can reach every point on this line through scalar multiplication alone, but anywhere beyond the line is unreachable simply by scaling the vector

## Linear Combination and Basis Vectors

Suppose we have a set of known vectors and want to express an arbitrary vector in terms of these vectors.

![vector-6.svg|450](/images/notes/vectors/vector-6.svg)

Vector addition and scalar multiplication allow us to express vectors in terms of others, but neither operation alone is usually sufficient to fully represent an arbitrary vector
  
  ![vector-7.svg|450](/images/notes/vectors/vector-7.svg)
However, by combining both operations, we gain the flexibility needed to express the arbitrary vector in terms of the given set.

![vector-8.svg|400](/images/notes/vectors/vector-8.svg)

Formally, a linear combination creates new vectors by simultaneously applying vector addition and scalar multiplication:

$$
\lambda_1 \overrightarrow{V_1}+\lambda_2 \overrightarrow{V_2}+\lambda_3 \overrightarrow{V_3}+\cdots+ \lambda_n \overrightarrow{V_n}
$$

- The power of linear combinations lies in their ability to construct new dimensions
- Each additional vector in the set can potentially unlock a new dimension, expanding the span of the space.
- In an $n$-dimensional space, a set of $n$ vectors can span that space if the vectors are linearly independent. This means any vector in the space can be expressed as a linear combination of the $n$ vectors.

However, if the vectors are linearly dependent, some vectors can be written as combinations of other members of the set, reducing the number of vectors needed to span the entire space.

- This redundancy occurs when the vectors do not contribute to new dimensions. For example, in a set of two vectors, the vectors are linearly dependent if they lie along the same line. In a set of three vectors, the set is linearly dependent if all three vectors lie in the same plane or if any two of them lie along the same line.

This concept of linear combinations directly ties into the idea of basis vectors.

- In any $n$-dimensional space, a set of $n$ linearly independent vectors forms a basis.
- The basis serves as a framework for representing any vector in that space.

Once a basis is chosen, any vector can be expressed as a linear combination of the basis vectors:
$$
\overrightarrow{V}=v_1 \overrightarrow{\footnotesize\text{ basis 1 }}+v_2 \overrightarrow{\footnotesize\text{ basis 2 }}+v_3 \overrightarrow{\footnotesize\text{ basis 3 }}+\cdots+ v_n \overrightarrow{\footnotesize\text{ basis n }}
$$

- $\overrightarrow{V}$ is the vector we want to express in terms of the basis vectors
- $\{\overrightarrow{\footnotesize\text{ basis 1 }} , \overrightarrow{\footnotesize\text{ basis 2 }} , \overrightarrow{\footnotesize\text{ basis 3 }} ,  \cdots  , \overrightarrow{\footnotesize\text{ basis n }} \}$ is the set of known vectors
- $\{v_1,v_2,v_3,\cdots,v_n\}$ are the scalars, known as the components, that determine how much of each basis vector is needed to construct the arbitrary vector

If the choice of basis vectors is known, this simplifies the representation of vectors. For convenience, we often denote the vector $\overrightarrow{V}$ as a column of its components in the chosen basis:

$$
\overrightarrow{V}=\begin{bmatrix} v_1 \\\ v_2 \\\  v_3 \\\ : \\\ v_n \end{bmatrix}
$$

- This notation is effective only when the choice of basis is clearly defined or implicitly understood.

## Vector Arithmetic with Basis Vectors

With the introduction of basis vectors, performing vector operations becomes more streamlined. We can redefine operations like vector addition and scalar multiplication in terms of the components relative to the chosen basis.

### Vector Addition

Previously, we defined vector addition geometrically using the tip-to-tail method. We can now observe that the result is consistent when each vector is expressed as a linear combination of basis vectors.

![vector-9.svg|450](/images/notes/vectors/vector-9.svg)

Mathematically, this means vector addition can be simplified to adding the corresponding components of the vectors together

$$
\begin{array}{rl}
\overrightarrow{U}+\overrightarrow{W} &=
\scriptsize(u_1 \overrightarrow{\scriptsize\text{ basis 1 }}+u_2 \overrightarrow{\scriptsize\text{ basis 2 }}+u_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ u_n \overrightarrow{\scriptsize\text{ basis n }})+\scriptsize(w_1 \overrightarrow{\scriptsize\text{ basis 1 }}+w_2 \overrightarrow{\scriptsize\text{ basis 2 }}+w_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ w_n \overrightarrow{\scriptsize\text{ basis n }})

\\\\
&=(u_1+w_1) \overrightarrow{\footnotesize\text{ basis 1 }}+(u_2+w_2) \overrightarrow{\footnotesize\text{ basis 2 }}+(u_3+w_3) \overrightarrow{\footnotesize\text{ basis 3 }}+\cdots+ (u_n+w_n) \overrightarrow{\footnotesize\text{ basis n }}
\end{array}
$$

If the choice of basis is implicit, then we can write it as

$$
\overrightarrow{U}+\overrightarrow{W}=\begin{bmatrix} u_1 \\ u_2 \\  u_3 \\ : \\ u_n \end{bmatrix}+\begin{bmatrix} w_1 \\ w_2 \\  w_3 \\ : \\ w_n \end{bmatrix} =\begin{bmatrix} u_1+w_1 \\ u_2+w_2 \\  u_3+w_3 \\ : \\ u_n+w_n \end{bmatrix}
$$

### Scalar Multiplication

Previously, we defined scalar multiplication as changing a vector's length while maintaining its orientation. When using a linear combination of basis vectors, all basis vectors are scaled equally to preserve this orientation.

![vector-10.svg|400](/images/notes/vectors/vector-10.svg)

Mathematically, this means scalar multiplication can be simplified to multiplying each of the component by the scalar

$$
\begin{array}{rl}
\lambda \overrightarrow{V} &=
\lambda(v_1 \overrightarrow{\scriptsize\text{ basis 1 }}+v_2 \overrightarrow{\scriptsize\text{ basis 2 }}+v_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ v_n \overrightarrow{\scriptsize\text{ basis n }})
\\\\
&=(\lambda\cdot v_1) \ \overrightarrow{\scriptsize\text{ basis 1 }}+(\lambda\cdot v_2) \ \overrightarrow{\scriptsize\text{ basis 2 }}+(\lambda\cdot v_3) \ \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ (\lambda\cdot v_n) \ \overrightarrow{\scriptsize\text{ basis n }}
\end{array}
$$

If the choice of basis is implicit, then we can write it as

$$
\lambda \overrightarrow{V}=\lambda\begin{bmatrix} v_1 \\ v_2 \\  v_3 \\ : \\v_n \end{bmatrix}=\begin{bmatrix} \lambda\cdot v_1 \\\lambda\cdot  v_2 \\  \lambda\cdot v_3 \\ : \\\lambda\cdot v_n \end{bmatrix}
$$


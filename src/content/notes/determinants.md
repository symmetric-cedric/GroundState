---
title: Determinants
level: 1
order: 3
prerequisites:
  - origin-of-matrices
---

## Scaling Factor of Space

Linear transformations are mathematical operations that change vectors and affect the space in which these vectors exist. To understand how space changes during a linear transformation, we need a parameter that quantifies the distortion or warping of the space.

- One commonly used and intuitive parameter is the scaling factor of the $n$-dimensional space on which the transformation is applied.
- This scaling factor represents how much the space expands or contracts in different directions.

To determine the scaling factor of space caused by a linear transformation, we introduce a function called the determinant:

$$
\det\left(\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix}\right)
$$

- The argument of this function is a matrix that characterizes the linear transformation
- The output is the scaling factor associated with the transformation, which is a scalar.

An alternative notation is denoted using vertical bars, with the entries being the same as those in the square matrix

$$
\scriptsize\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{vmatrix}
$$

Note that determinants are defined only for linear transformations that do not result in a change in dimension.

- This is because the scaling factor of orientation and volume across different dimensions does not have a meaningful interpretation.
- Hence, only linear transformations characterised by square matrices can have a corresponding determinant.

### Sign and Magnitude

The scaling factor of space encompasses two important aspects: magnitude and sign, providing insights into changes in both the size and orientation of space resulting from a linear transformation.

**Magnitude**

![determinant_1.gif](/images/notes/determinants/determinant_1.gif)

- The magnitude of the scaling factor indicates the change in the size of space.
- Specifically, it represents the ratio between the original volume of the space and the volume of the transformed space.

**Sign**

The sign of the scaling factor reflects changes in the orientation of space. Altering the orientation of space is akin to transforming it into its mirror image. Regardless of the dimension of the space, there are only two possible configurations for the orientation:

![determinant_2.gif](/images/notes/determinants/determinant_2.gif)

- Positive Orientation: Preserves the original orientation.
- Negative Orientation: Results in a mirror image of the original orientation.

Transformations that result in mirror images have a negative scaling factor, while transformations that preserve the orientation have a positive scaling factor.

## Fundamental Properties of Determinants

Before deriving an expression for the determinant, it's essential to grasp its defining characteristics, many of which can be intuitively understood through geometry. Three key points to keep in mind are:

1. Each column in a matrix represents a transformed basis vector.

$$
\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{vmatrix} \equiv \small\left|\begin{bmatrix} \Omega_{11} \\ \Omega_{21} \\ \Omega_{31}\\ \Omega_{41} \\ : \end{bmatrix} \ \begin{bmatrix} \Omega_{12} \\ \Omega_{22} \\ \Omega_{32}\\ \Omega_{42} \\ : \end{bmatrix} \ \begin{bmatrix} \Omega_{13} \\ \Omega_{23} \\ \Omega_{33}\\ \Omega_{43}\\ : \end{bmatrix} \cdots  \right| \equiv \left|\overrightarrow{\tiny\begin{matrix} \text{transformed}\\ \text{basis 1}\end{matrix}} \quad \quad \overrightarrow{\tiny\begin{matrix} \text{transformed}\\ \text{basis 2}\end{matrix}} \quad \quad \overrightarrow{\tiny\begin{matrix} \text{transformed}\\ \text{basis 3}\end{matrix}} \quad \cdots\right|
$$

2. Each transformed basis vector defines a side of the parallelotope
3. The magnitude of the determinant is the volume of the parallelotope formed by the transformed basis vectors.

### Column Scaling

When you scale a side of a parallelotope by a constant, its volume will also be scaled by the same amount

![determinant_3.gif|300](/images/notes/determinants/determinant_3.gif)

Therefore, when you scale all the entries in a single column of a determinant by a constant factor, the determinant will also be scaled by the same factor

$$
\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & {\bf \lambda}\cdot \Omega_{1i} &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & {\bf \lambda}\cdot \Omega_{2i} &  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & {\bf \lambda}\cdot \Omega_{3i} &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & {\bf \lambda}\cdot \Omega_{4i} &  \cdots \\ : & : & : & &  : \end{vmatrix}=\lambda\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots &  \Omega_{1i} &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots &  \Omega_{2i} &  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots &  \Omega_{3i} &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots &  \Omega_{4i} &  \cdots \\ : & : & : & &  : \end{vmatrix}
$$

### Invariance Under Shearing

Shearing refers to a transformation that slants the shape of an n-dimensional parallelotope while preserving its volume.

![determinant_4.gif|300](/images/notes/determinants/determinant_4.gif)

- In this transformation, one or more of the faces of the parallelotope are displaced along directions parallel to other faces, resulting in a skewed but volume-preserving deformation.

Shearing can be achieved by adding a vector in the direction of one of the basis vectors that defines the parallelotope to another basis vector within the matrix

![determinant_5.gif|300](/images/notes/determinants/determinant_5.gif)

Since the parallelotope and its sheared counterpart have the same volume, their corresponding determinants should also yield the same value.

$$
\footnotesize\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & \bm{\Omega_{1i}}& \cdots& \bm{\Omega_{1j}} &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & \bm{\Omega_{2i}}& \cdots& \bm{\Omega_{2j}} &  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & \bm{\Omega_{3i}}& \cdots& \bm{\Omega_{3j}} &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & \bm{\Omega_{4i}}& \cdots& \bm{\Omega_{4j}} &  \cdots \\ \ \ : & \ \ : & \ : & &  : & &: \end{vmatrix}=\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & \bm{\Omega_{1i}}+\lambda \ \bm{\Omega_{1j}}& \cdots& \bm{\Omega_{1j}} &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & \bm{\Omega_{2i}}+\lambda \ \bm{\Omega_{2j}}& \cdots& \bm{\Omega_{2j}} &  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & \bm{\Omega_{3i}}+\lambda \ \bm{\Omega_{3j}}& \cdots& \bm{\Omega_{3j}} &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & \bm{\Omega_{4i}}+\lambda \ \bm{\Omega_{4j}}& \cdots& \bm{\Omega_{4j}} &  \cdots \\ \ \ : & \ \ : & \ : & & \ : \end{vmatrix}
$$

### Column of Sums

When we distort or move a parallel side of a parallelotope by the same amount, the resulting volume remains unchanged because the overall "base" area and the height of the parallelotope stay constant.

![determinant_6.gif|200](/images/notes/determinants/determinant_6.gif)

This distortion can be achieved if the vector defining the side of the parallelotope is broken down into a sum of vectors.

![determinant_7.png|400](/images/notes/determinants/determinant_7.png)

The volume of a parallelotope, where one of its sides is defined by the sum of two vectors, is equal to the sum of the volumes of the parallelotopes formed by each of those individual vectors.

![determinant_8.png|400](/images/notes/determinants/determinant_8.png)

Expressing this in terms of determinants, when one of the columns (a transformed basis vector) can be written as a sum of two other vectors, the determinant can also be written as a sum of two determinants

$$
\scriptsize\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & \clubsuit_1+\spadesuit_1 &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & \clubsuit_2+\spadesuit_2&  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & \clubsuit_3+\spadesuit_3 &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & \clubsuit_4+\spadesuit_4&  \cdots \\ \ \ : & \ \ : & \ : & &  :  \end{vmatrix}=\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & \clubsuit_1 &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & \clubsuit_2&  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & \clubsuit_3 &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & \clubsuit_4&  \cdots \\ \ \ : & \ \ : & \ : & &  :  \end{vmatrix} + \begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & \spadesuit_1 &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & \spadesuit_2&  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & \spadesuit_3 &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & \spadesuit_4&  \cdots \\ \ \ : & \ \ : & \ : & &  :  \end{vmatrix}
$$

### Antisymmetry of Determinants

The order of the vectors that define the parallelotope is crucial because it determines the shape's orientation.

- If you swap the positions of two arrows, it's like flipping the shape over to its mirror image.
- The arrangement of these basis vectors determines whether a transformation will convert the parallelotope into its mirror image.

![determinant_9.png|400](/images/notes/determinants/determinant_9.png)

- Specifically, when two basis vectors in the determinant are swapped, the parallelotope undergoes a mirror image transformation.

The antisymmetry property of determinants shows that swapping two vectors changes its orientation.

$$
\scriptsize\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & \bm{\Omega_{1i}}& \cdots& \bm{\Omega_{1j}} &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & \bm{\Omega_{2i}}& \cdots& \bm{\Omega_{2j}} &  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & \bm{\Omega_{3i}}& \cdots& \bm{\Omega_{3j}} &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & \bm{\Omega_{4i}}& \cdots& \bm{\Omega_{4j}} &  \cdots \\ \ \ : & \ \ : & \ : & &  : & &: \end{vmatrix}=-1\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots & \bm{\Omega_{1j}}& \cdots& \bm{\Omega_{1i}} &  \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots & \bm{\Omega_{2j}}& \cdots& \bm{\Omega_{2i}} &  \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots & \bm{\Omega_{3j}}& \cdots& \bm{\Omega_{3i}} &  \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots & \bm{\Omega_{4j}}& \cdots& \bm{\Omega_{4i}} &  \cdots \\ \ \ : & \ \ : & \ : & &  : & &: \end{vmatrix}
$$

- Mathematically, this is the same as multiplying the determinant by $-1$

## Constructing the Determinant

After understanding the properties that make the determinant unique, we can construct a mathematical expression to compute it. To simplify the determinant's expression, remember that its columns represent the transformed basis vectors

$$
\footnotesize\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots &\Omega_{1i} & \cdots\\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots &\Omega_{2i} & \cdots\\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots &\Omega_{3i} & \cdots \\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots &\Omega_{4i} & \cdots\\ : & : & : & & :\end{vmatrix}
$$

Focusing on an arbitrary transformed basis vector, we can decompose it into its components:

$$
\footnotesize\small\begin{bmatrix}
\Omega_{1i} \\
\Omega_{2i} \\
\Omega_{3i} \\
\Omega_{4i} \\
:
\end{bmatrix} =
\begin{bmatrix}
\Omega_{1i} \\
0 \\
0 \\
0 \\
:
\end{bmatrix} +
\begin{bmatrix}
0 \\
\Omega_{2i} \\
0 \\
0 \\
:
\end{bmatrix} +
\begin{bmatrix}
0 \\
0 \\
\Omega_{3i} \\ 0 \\
:
\end{bmatrix}
+
\begin{bmatrix}
0 \\
0  \\ 0 \\
\Omega_{4i}
\\ :
\end{bmatrix} + \cdots
$$

Using the **Column of Sums** property of determinants, we can split the determinant into multiple determinants, effectively subdividing the $n$-dimensional volume:

![determinant_10.gif|700](/images/notes/determinants/determinant_10.gif)

Using the **Column Scaling** property, we can extract coefficients from each determinant:

![determinant_11.gif|700](/images/notes/determinants/determinant_11.gif)

Using the **Invariance Under Shearing** property, we can simplify each determinant by turning the other entries in those rows to zero.

![determinant_12.gif|700](/images/notes/determinants/determinant_12.gif)

Although we can express the total volume of a parallelotope as a sum of other parallelotopes, we must consider their orientations.

- Half of the fragmented parallelotopes may lie in the positive space, while the other half are in the negative space.
- Adding parallelotopes from different spaces directly is not feasible. To perform the addition, we need to ensure all fragmented parallelotopes are aligned within the positive space.
- This involves rearranging their orientations by aligning the normalized vectors to the corresponding columns:

$$
\footnotesize
  \begin{bmatrix}
  1 \\
  0 \\
  0 \\ 0
  \end{bmatrix} \Rightarrow 1^\text{st}\text{ Column} \ \quad
  \begin{bmatrix}
  0 \\
  1 \\
  0  \\ 0
  \end{bmatrix} \Rightarrow 2^\text{nd}\text{ Column} \ \quad
  \begin{bmatrix}
  0 \\
  0 \\
  1 \\ 0
  \end{bmatrix} \Rightarrow 3^\text{rd}\text{ Column} \ \quad
  \begin{bmatrix}
  0 \\
  0 \\
  0 \\ 1
\end{bmatrix} \Rightarrow 4^\text{th}\text{ Column} \ \cdots
$$

The **Antisymmetry** property dictates that interchanging any two columns changes the sign of the determinant, producing an alternating pattern of positive and negative signs

$$
\tiny\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots &\Omega_{1i} & \cdots\\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots &\Omega_{2i} & \cdots\\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots &\Omega_{3i} & \cdots\\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots &\Omega_{4i} & \cdots\\ : & : & : & & :\end{vmatrix}=
  \pm\Omega_{1i}
  \begin{vmatrix}
  1 & 0 & 0 & 0 & \cdots \\
  0 & \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\
  0 & \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\
0 & \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots \\
  : & : & : & :
  \end{vmatrix}
  \mp\Omega_{2i}
  \begin{vmatrix}
  \Omega_{11} & 0 & \Omega_{12} & \Omega_{13} & \cdots  \\
  0 & 1 & 0 & 0 & \cdots \\
  \Omega_{31} & 0 & \Omega_{32} & \Omega_{33} & \cdots \\
\Omega_{41} & 0 & \Omega_{42} & \Omega_{43} & \cdots \\
  : & : & : & :
  \end{vmatrix}
  \pm\Omega_{3i}
  \begin{vmatrix}
  \Omega_{11} & \Omega_{12} & 0 & \Omega_{13} & \cdots \\
  \Omega_{21} & \Omega_{22} & 0 & \Omega_{23} & \cdots \\
  0 & 0 & 1 & 0 & \cdots \\
\Omega_{41} & \Omega_{42} & 0 & \Omega_{43} & \cdots \\
  : & : & : & :
  \end{vmatrix}
\mp\Omega_{4i}
  \begin{vmatrix}
  \Omega_{11} & \Omega_{12} & \Omega_{13} & 0 &\cdots  \\
  \Omega_{21} & \Omega_{22} & \Omega_{23} & 0 & \cdots \\
  \Omega_{31} & \Omega_{32} & \Omega_{33} & 0 &\cdots \\
0 & 0 & 0 & 1 & \cdots \\
  : & : & : & :
  \end{vmatrix}
\pm \cdots
$$

The simplification of the determinant not only streamlines the expression but also offers valuable insights into the geometric structure of the problem. Examining the determinant expression reveals that each fragmented determinant can be decomposed into two distinct parts:

$$
\tiny\pm\Omega_{1i}\left|\color{#FF6060} \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \\ : \end{bmatrix}\color{#0090FF}\begin{bmatrix} 0 \\ \Omega_{21} \\ \Omega_{31}\\ \Omega_{41}\\: \end{bmatrix}  \begin{bmatrix} 0 \\ \Omega_{22} \\ \Omega_{32} \\ \Omega_{42}\\: \end{bmatrix}  \begin{bmatrix} 0 \\ \Omega_{23} \\ \Omega_{33}\\ \Omega_{43}\\: \end{bmatrix} \color{currentcolor}\cdots\right|\mp\Omega_{2i}\left|\color{#0090FF}\begin{bmatrix} \Omega_{11} \\ 0 \\ \Omega_{31}\\ \Omega_{41}\\: \end{bmatrix} \color{#FF6060} \begin{bmatrix} 0 \\ 1 \\ 0 \\ 0 \\: \end{bmatrix} \color{#0090FF} \begin{bmatrix} \Omega_{12} \\ 0 \\ \Omega_{32} \\ \Omega_{42}\\: \end{bmatrix} \begin{bmatrix} \Omega_{13} \\ 0 \\ \Omega_{33}\\ \Omega_{43}\\: \end{bmatrix} \color{currentcolor}\cdots\right|\pm\Omega_{3i}\left|\color{#0090FF}\begin{bmatrix} \Omega_{11} \\ \Omega_{21} \\ 0 \\ \Omega_{41}\\: \end{bmatrix} \begin{bmatrix} \Omega_{12} \\ \Omega_{22} \\ 0 \\ \Omega_{42}\\: \end{bmatrix} \color{#FF6060} \begin{bmatrix} 0 \\ 0 \\ 1 \\ 0\\: \end{bmatrix} \color{#0090FF} \begin{bmatrix} \Omega_{13} \\ \Omega_{23} \\ 0\\ \Omega_{43}\\: \end{bmatrix} \color{currentcolor}\cdots\right|\mp\Omega_{4i}\left|\color{#0090FF}\begin{bmatrix} \Omega_{11} \\ \Omega_{21} \\ \Omega_{31} \\ 0\\: \end{bmatrix} \begin{bmatrix} \Omega_{12} \\ \Omega_{22} \\ \Omega_{32} \\ 0\\: \end{bmatrix} \begin{bmatrix} \Omega_{13} \\ \Omega_{23} \\ \Omega_{33}\\ 0\\: \end{bmatrix} \color{#FF6060} \begin{bmatrix} 0 \\ 0 \\ 0 \\ 1\\: \end{bmatrix}\color{currentcolor}\cdots\right|\pm\cdots
$$

The group of vectors without a component in one of the basis directions forms a parallelotope of dimension $n-1$. The remaining normalized vector, which has a component only in the specific basis direction, is orthogonal to this $(n-1)$-dimensional parallelotope.

The volume of an $n$-dimensional parallelotope is found by multiplying the $(n-1)$-dimensional volume of its cross-sections by the height, which is the length of the basis-aligned normalized vector:

$$
\small \begin{array}{rl}\text{n-dimensional volume} &= \text{(n – 1)-dimensional volume} \times \text{height} \\\\
&= \text{(n – 1)-dimensional volume} \times \text{length of normalized vector}
\\\\ &= \text{(n – 1)-dimensional volume} \times 1 \\\\ &=\text{(n – 1)-dimensional volume}
\end{array}
$$

This equivalence means that the $n$-dimensional determinants can be expressed in terms of $(n-1)$-dimensional determinants.

$$
\tiny\begin{array}{rl}
\begin{vmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots &\Omega_{1i} & \cdots\\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots &\Omega_{2i} & \cdots\\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots &\Omega_{3i} & \cdots\\ \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots &\Omega_{4i} & \cdots\\ : & : & : & & :\end{vmatrix}
&=\pm\Omega_{1i}
  \begin{vmatrix}
  1 & 0 & 0 & 0 & \cdots \\
  0 & \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\
  0 & \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\
0 & \Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots \\
  : & : & : & :
  \end{vmatrix}
  \mp\Omega_{2i}
  \begin{vmatrix}
  \Omega_{11} & 0 & \Omega_{12} & \Omega_{13} & \cdots  \\
  0 & 1 & 0 & 0 & \cdots \\
  \Omega_{31} & 0 & \Omega_{32} & \Omega_{33} & \cdots \\
\Omega_{41} & 0 & \Omega_{42} & \Omega_{43} & \cdots \\
  : & : & : & :
  \end{vmatrix}
  \pm\Omega_{3i}
  \begin{vmatrix}
  \Omega_{11} & \Omega_{12} & 0 & \Omega_{13} & \cdots \\
  \Omega_{21} & \Omega_{22} & 0 & \Omega_{23} & \cdots \\
  0 & 0 & 1 & 0 & \cdots \\
\Omega_{41} & \Omega_{42} & 0 & \Omega_{43} & \cdots \\
  : & : & : & :
  \end{vmatrix}
\mp\Omega_{4i}
  \begin{vmatrix}
  \Omega_{11} & \Omega_{12} & \Omega_{13} & 0 &\cdots  \\
  \Omega_{21} & \Omega_{22} & \Omega_{23} & 0 & \cdots \\
  \Omega_{31} & \Omega_{32} & \Omega_{33} & 0 &\cdots \\
0 & 0 & 0 & 1 & \cdots \\
  : & : & : & :
  \end{vmatrix}
  \pm \cdots
\\
\\\\
&= \pm\Omega_{1i}
  \begin{vmatrix}
  \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\
  \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\
\Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots \\
  : & : & :
  \end{vmatrix}
  \mp\Omega_{2i}
  \begin{vmatrix}
  \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots  \\
  \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\
\Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots \\
  : & : & :
  \end{vmatrix}
  \pm\Omega_{3i}
  \begin{vmatrix}
  \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\
  \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\
\Omega_{41} & \Omega_{42} & \Omega_{43} & \cdots \\
  : & : & :
  \end{vmatrix}
\mp\Omega_{4i}
  \begin{vmatrix}
  \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots  \\
  \Omega_{21} & \Omega_{22} & \Omega_{23} &  \cdots \\
  \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\
  : & : & :
  \end{vmatrix}
  \pm \cdots

\end{array}
$$

This recursive process may initially seem endless, but it converges because the determinant dimensions decrease progressively:

$$
\scriptsize\text{n-dimensional determinant}

  \\

  \Downarrow

  \\

  \text{(n – 1)-dimensional determinant}

  \\

  \Downarrow

  \\

  \text{(n – 2)-dimensional determinant}

  \\

  \Downarrow

  \\
  : \\ :
\\
\text{3-dimensional determinant}

  \\

  \Downarrow

  \\

  \text{2-dimensional determinant}

  \\

  \Downarrow \\
\text{1-dimensional determinant}
$$

- Regardless of the starting point, any determinant can be expressed in terms of $1$-dimensional determinants.

A $1$-dimensional determinant represents the oriented $1$-dimensional volume. For a $1$-dimensional determinant, this corresponds to the oriented length of the vector.

> [!result]
> A $1$-dimensional determinant is just its single entry:
>
> $$
> \det([\Omega_{ij}]) = \Omega_{ij}
> $$

- A $1$-dimensional determinant involves only a single vector and has a single entry.
- This entry reflects the oriented length of the vector, so the determinant's value is equal to this entry.

By defining $1$-dimensional determinants in this way, we can build up to higher-dimensional determinants, capturing the oriented volumes of $n$-dimensional parallelotopes recursively.

### Practical Computation

In practice, the recursive definition of the determinant can be simplified into the following steps:

1. **Choose a column:** select any column of the determinant.

2. **Express the determinant:** the $n$-dimensional determinant is expressed as a sum of $(n-1)$-dimensional determinants derived from the chosen column. Each term in this sum is the product of an entry from the column, an associated sign, and the corresponding minor:

> [!result]
> Expanding along column $i$:
>
> $$
> \underbrace{\scriptsize\begin{vmatrix}  & : & : & :& \\
> \cdots & \Omega_{(j-1)(i-1)} & \Omega_{(j-1)i}& \Omega_{(j-1)(i+1)} & \cdots
> \\ \\
> \cdots & \Omega_{j(i-1)} & \Omega_{ji}& \Omega_{j(i+1)} & \cdots
> \\ \\
> \cdots & \Omega_{(j+1)(i-1)} & \Omega_{(j+1)i}& \Omega_{(j+1)(i+1)} & \cdots \\
> & : & : & :
> \end{vmatrix}}_{\text{n-dimensional}}
> ={\large\sum\limits_j} \,
> \underbrace{(-1)^{i+j}}_{\text{sign}} \cdot
> \overbrace{\Omega_{ji}}^{\text{entry}}
> \underbrace{\scriptsize\begin{vmatrix}  & : & : &  \\
> \cdots & \Omega_{(j-1)(i-1)} & \Omega_{(j-1)(i+1)} & \cdots
> \\ \\
> \cdots & \Omega_{(j+1)(i-1)} & \Omega_{(j+1)(i+1)} & \cdots \\
> & : & :
> \end{vmatrix}}_{\text{(n–1)-dimensional}}
> $$

- **Indices** : $i$ is the chosen column and $j$ is the index for each row
- **Entry** : The entries $\Omega_{ji}$ are selected from the chosen column.
- **Sign** : Due to the antisymmetry property of determinants, each term is multiplied by a sign, $(-1)^{i+j}$, which follows an alternating pattern:

$$
\begin{bmatrix} + & - & + & \cdots \\

     - & + & - & \cdots \\

     + & - & + & \cdots \\

     : & : & : &

\end{bmatrix}
$$

- $\bf (n–1)$**-dimensional determinant** : Each of these smaller determinants is obtained by removing the $j^{\text{th}}$ row and $i^{\text{th}}$ column from the original matrix. Each resulting determinant is referred to as a Minor

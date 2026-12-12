---
title: Vectors
subtitle: Arrows, the two operations that define them, and the dot product.
level: 1
order: 1
buildsOn: []
assumptions:
  - "When no basis is stated, it is taken to be orthonormal"
author: Cedric Poon
status: written
updated: 2024-10-16
---

## Fundamentals of Vectors

A vector can be represented by an arrow that is pointing from the origin

![vector_1.png|300](/images/notes/vectors/vector_1.png)

An arrow vector has two properties

- The length of the arrow vector
- The orientation of the arrow vector

To indicate that a symbol represents a vector in the form of an arrow, we will place an arrow above the symbol

$$
\overrightarrow{\text{vector}}
$$

- This style of notation is only relevant when we want to emphasize that the vector should be treated as arrows
- As you progress further, you will encounter a broader understanding of vectors that goes beyond the concept of arrows. Consequently, a more generalized notation will be employed.

Vectors are typically considered as one-dimensional entities.

- However, it is important to note that vectors can reside in spaces of any dimension.
- It is worth mentioning that vectors can only interact or operate with other vectors of the same dimension.

All vectors can undergo two basic arithmetic operations

1. Vector Addition
2. Scalar Multiplication

### Vector Addition

Vector addition is the operation of adding two or more vectors together

$$
\color{#FF0000}\overrightarrow{\text{vector}}\color{currentcolor}+\color{#1BB7EA}\overrightarrow{\text{vector}}\color{currentcolor}=\color{#269326}\overrightarrow{\text{ vector sum}}
$$

Geometrically, we can use the head-to-tail method to determine the vector sum

- To add two arbitrary vectors, place the tail of one vector at the head of the other and draw an arrow from the tail of the first vector to the head of the last.
  
  ![vector_2.gif|300](/images/notes/vectors/vector_2.gif)

One way to conceptualize vector addition like this is to view each vector as representing the length and direction of a step that needs to be taken.

- By adding the vectors together, we obtain a new vector that represents the cumulative effect of following the steps described by each individual vector.

It is not hard to show that which vector's tail is touching which vector's head is irrelevant

![vector_3.gif|300](/images/notes/vectors/vector_3.gif)

- In other words, vector addition is commutative

### Scalar Multiplication

Scalar multiplication is the operation of multiplying a vector by a number

$$
{\color{#FF99FF}\text{scalar}}\ \cdot \ {\color{#FF9900}\overrightarrow{\text{vector}}}=\color{#B56CDA}\overrightarrow{\text{scaled vector}}
$$

To find the scaled vector, multiply its original length by the scaling factor to produce a new vector with the same orientation but a different length.

![vector_4.gif|300](/images/notes/vectors/vector_4.gif)

- Multiplying a vector by a number scales the vector, so these numbers are called scalars.

There are two aspects to scalar multiplication

![vector_5.gif|300](/images/notes/vectors/vector_5.gif)

- The sign of the scalar determines the direction of the new vector: positive scalars keep the direction unchanged, while negative scalars reverse it

- The magnitude of the scalar affects the vector's length: $|\lambda| > 1$ stretches the vector, $0 < |\lambda| < 1$ squishes it, and $|\lambda| = 1$ leaves the length unchanged
- It should be noted that although scalar multiplication can change the direction and length of the vector, the vector will always remain on the same line

We can reach every point on this line through scalar multiplication alone, but anywhere beyond the line is unreachable simply by scaling the vector

## Linear Combination and Basis Vectors

Suppose we have a set of known vectors and want to express an arbitrary vector in terms of these vectors.

![vector_6.png|450](/images/notes/vectors/vector_6.png)

- Vector addition and scalar multiplication allow us to express vectors in terms of others, but neither operation alone is usually sufficient to fully represent an arbitrary vector
  
  ![vector_7.gif|450](/images/notes/vectors/vector_7.gif)
- However, by combining both operations—adding vectors and multiplying them by scalars—we gain the flexibility needed to express the arbitrary vector in terms of the given set.

![vector_8.gif|300](/images/notes/vectors/vector_8.gif)

Formally, a linear combination creates new vectors by simultaneously applying vector addition and scalar multiplication:

$$
\lambda_1 \overrightarrow{V_1}+\lambda_2 \overrightarrow{V_2}+\lambda_3 \overrightarrow{V_3}+\cdots+ \lambda_n \overrightarrow{V_n}
$$

- The power of linear combinations lies in their ability to construct new dimensions
- Each additional vector in the set can potentially unlock a new dimension, expanding the span of the space.
- In an $n$-dimensional space, a set of $n$ vectors can span that space if the vectors are linearly independent. This means any vector in the space can be expressed as a linear combination of the $n$ vectors.

However, if the vectors are linearly dependent, some vectors can be written as combinations of other members of the set, reducing the number of vectors needed to span the entire space.

- This redundancy occurs when the vectors do not contribute to new dimensions. For example, in a set of two vectors, the vectors are linearly dependent if they lie along the same line.
- In a set of three vectors, the set is linearly dependent if all three vectors lie in the same plane or if any two of them lie along the same line.

This concept of linear combinations directly ties into the idea of basis vectors.

- In any $n$-dimensional space, a set of $n$ linearly independent vectors forms a basis.
- The basis serves as a framework for representing any vector in that space.
- Once a basis is chosen, any vector can be expressed as a linear combination of the basis vectors:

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

![vector_9.gif|450](/images/notes/vectors/vector_9.gif)

Mathematically, this means vector addition can be simplified to adding the corresponding components of the vectors together

$$
\begin{array}{rl}
\overrightarrow{U}+\overrightarrow{W} &=
\scriptsize(u_1 \overrightarrow{\scriptsize\text{ basis 1 }}+u_2 \overrightarrow{\scriptsize\text{ basis 2 }}+u_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ u_n \overrightarrow{\scriptsize\text{ basis n }})+\scriptsize(w_1 \overrightarrow{\scriptsize\text{ basis 1 }}+w_2 \overrightarrow{\scriptsize\text{ basis 2 }}+w_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ w_n \overrightarrow{\scriptsize\text{ basis n }})

\\\\
&=(u_1+w_1) \overrightarrow{\footnotesize\text{ basis 1 }}+(u_2+w_2) \overrightarrow{\footnotesize\text{ basis 2 }}+(u_3+w_3) \overrightarrow{\footnotesize\text{ basis 3 }}+\cdots+ (u_n+w_n) \overrightarrow{\footnotesize\text{ basis n }}
\end{array}
$$

- If the choice of basis is implicit, then we can write it as

$$
\overrightarrow{U}+\overrightarrow{W}=\begin{bmatrix} u_1 \\ u_2 \\  u_3 \\ : \\ u_n \end{bmatrix}+\begin{bmatrix} w_1 \\ w_2 \\  w_3 \\ : \\ w_n \end{bmatrix} =\begin{bmatrix} u_1+w_1 \\ u_2+w_2 \\  u_3+w_3 \\ : \\ u_n+w_n \end{bmatrix}
$$

### Scalar Multiplication

Previously, we defined scalar multiplication as changing a vector's length while maintaining its orientation. When using a linear combination of basis vectors, all basis vectors are scaled equally to preserve this orientation.

![vector_10.gif|300](/images/notes/vectors/vector_10.gif)

Mathematically, this means scalar multiplication can be simplified to multiplying each of the component by the scalar

$$
\begin{array}{rl}
\lambda \overrightarrow{V} &=
\lambda(v_1 \overrightarrow{\scriptsize\text{ basis 1 }}+v_2 \overrightarrow{\scriptsize\text{ basis 2 }}+v_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ v_n \overrightarrow{\scriptsize\text{ basis n }})
\\\\
&=(\lambda\cdot v_1) \ \overrightarrow{\scriptsize\text{ basis 1 }}+(\lambda\cdot v_2) \ \overrightarrow{\scriptsize\text{ basis 2 }}+(\lambda\cdot v_3) \ \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ (\lambda\cdot v_n) \ \overrightarrow{\scriptsize\text{ basis n }}
\end{array}
$$

- If the choice of basis is implicit, then we can write it as

$$
\lambda \overrightarrow{V}=\lambda\begin{bmatrix} v_1 \\ v_2 \\  v_3 \\ : \\v_n \end{bmatrix}=\begin{bmatrix} \lambda\cdot v_1 \\\lambda\cdot  v_2 \\  \lambda\cdot v_3 \\ : \\\lambda\cdot v_n \end{bmatrix}
$$

## Dot Product

Having introduced the two fundamental vector operations, we now proceed to explore an operation that is not fundamental, but extremely useful

- This operation is called the "Dot product" and it is a vector operation that takes in two vectors and output a scalar

$$
\color{#FF0000}\overrightarrow{\text{vector}}\color{currentcolor} \ \ \bullet  \ \ \color{#1BB7EA}\overrightarrow{\text{vector}}\color{currentcolor}=\lambda
$$

The dot product tells us how much two vectors point in the same direction and there are two factors that will affect the value of the dot product

1. The longer the two vectors are, the larger the magnitude of the dot product is

- The length of the vector is given by the magnitude or modulus of the vector, $||\overrightarrow{\text{vector}}||$
- The magnitude of the dot product is directly proportional to the product of the length of the vectors

$$
\Big( \overrightarrow{U} \ \ \bullet  \ \ \overrightarrow{W} \Big) \propto  \Big( ||\overrightarrow{U}|| \times ||\overrightarrow{W}|| \Big)
$$

2. The more the two vectors point in the same direction, the larger the value of the dot product is

- The dot product is the largest and positive when they are pointing in the same direction
- The dot product is the smallest and negative when they are pointing in opposite directions
- Between the two extreme where the vectors are perpendicular to each other, the dot product has a value of 0

To understand how we can apply the dot product in the general cases, we start by looking at three special cases

- When the two vectors are scalar multiples of each other and are pointing in the same direction
  
  ![geometric_vectors_19.png|340](/images/notes/vectors/geometric_vectors_19.png)
- When the two vectors are scalar multiples of each other and are pointing in the opposite direction
  
  ![geometric_vectors_20.png|340](/images/notes/vectors/geometric_vectors_20.png)
- When the two vectors are perpendicular to each other
  
  ![geometric_vectors_21.png|340](/images/notes/vectors/geometric_vectors_21.png)

Having established the three special cases, we can find the dot product of any two vectors by simply relating them back to those three cases

- Most of the time, vectors are not completely aligned or perpendicular to each other
  
  ![geometric_vectors_22.png|340](/images/notes/vectors/geometric_vectors_22.png)
- In these situations, we can split one of the vector into a sum of two vectors, where one of the vector is aligned with the vector we are dotting, and the other vector is perpendicular to the vector we are dotting with
  
  ![geometric_vectors_23.png|440](/images/notes/vectors/geometric_vectors_23.png)
- We then distribute the dot product

![geometric_vectors_24.png|340](/images/notes/vectors/geometric_vectors_24.png)

- This simplifies the situation into the two of the three special cases
  
  ![geometric_vectors_25.png|420](/images/notes/vectors/geometric_vectors_25.png)
- Since the dot product between the pairs of perpendicular vectors is zero, the overall dot product is just given by the dot product of the pairs of parallel vectors
  
  ![geometric_vectors_26.png|420](/images/notes/vectors/geometric_vectors_26.png)
- This means that the dot product can be found by multiplying the length of one vector by the length of the projection of the other vector on itself

One interesting property arises when we compute the dot product of the same vector

$$
\overrightarrow{\text{vector}} \ \ \bullet  \ \ \overrightarrow{\text{vector}}
$$

- Since a vector must be pointing in the same direction with itself, the dot product of the same vector amounts to squaring the length of said vector

$$
\overrightarrow{\text{vector}} \ \ \bullet  \ \ \overrightarrow{\text{vector}}=||\overrightarrow{\text{vector}}||\times||\overrightarrow{\text{vector}}||=||\overrightarrow{\text{vector}}||^2
$$

- In fact, given the dot product, we can find the corresponding length of the vector

$$
||\overrightarrow{\text{vector}}||=\sqrt{\overrightarrow{\text{vector}} \ \ \bullet  \ \ \overrightarrow{\text{vector}}}
$$

> [!result]
> The length of a vector can be defined through the dot product: $||\overrightarrow{V}|| = \sqrt{\overrightarrow{V} \bullet \overrightarrow{V}}$

### Orthonormal Basis

Just like the previous two vector operations, we can describe the dot product mathematically by using a basis

- Doing so allows us to compute it without having to draw the diagrams

We can define the dot product using basis vectors

$$
\overrightarrow{U} \ \ \bullet  \ \ \overrightarrow{W}
$$

- We first expand the two vectors in terms of the same basis

$$
\scriptsize(u_1 \overrightarrow{\scriptsize\text{ basis 1 }}+u_2 \overrightarrow{\scriptsize\text{ basis 2 }}+u_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ u_n \overrightarrow{\scriptsize\text{ basis n }}) \ \bullet  \ \scriptsize(w_1 \overrightarrow{\scriptsize\text{ basis 1 }}+w_2 \overrightarrow{\scriptsize\text{ basis 2 }}+w_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ w_n \overrightarrow{\scriptsize\text{ basis n }})
$$

- Distributing the dot product will give us

<details>
<summary>All n² terms of the expansion</summary>

$$
\scriptsize u_{1}w_{1}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{1}w_{2}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{1}w_{3}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{1}w_{n}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
\\ + \\ \scriptsize u_{2}w_{1}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{2}w_{2}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{2}w_{3}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{2}w_{n}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }}) \\ + \\ \scriptsize u_{3}w_{1}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{3}w_{2}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{3}w_{3}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{3}w_{n}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }}) \\ + \\ : \\ + \\
\scriptsize u_{n}w_{1}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{n}w_{2}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{n}w_{3}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{n}w_{n}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
$$

</details>

- Our expansion complicated the situation from determining the dot product of two vectors to determining the dot product between the n basis vectors

The issue with our initial attempt is that we tried to express the dot product in terms of the dot product of basis vectors, but we have no idea what the dot product between the basis vectors should be

- We can improve the expansion if we choose a basis where the dot products between the basis vectors can be known without doing any calculation
- Any two basis vectors in this chosen basis set must fall into one of the three special cases of dot product
  
  ![geometric_vectors_27.png|420](/images/notes/vectors/geometric_vectors_27.png)
- By definition, a basis set must be linearly independent, so no two basis vectors can be pointing in the same or opposite direction
  
  ![geometric_vectors_28.png|420](/images/notes/vectors/geometric_vectors_28.png)
- This leaves us with choosing a basis set where all the basis vectors are perpendicular to each other

A basis set where all the vectors are perpendicular to each other is called an orthogonal basis

- Despite having the same meaning, we usually use the word, orthogonal, instead of perpendicular in maths
- It should go without saying that the dot product between any of two different orthogonal basis vectors must be 0

$$
\underbrace{\overrightarrow{\scriptsize\text{ basis i }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis j }}}_{i≠j}=0
$$

- Choosing an orthogonal basis to compute dot product will therefore greatly simplify the expansion

$$
u_{1}w_{1}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{1}w_{2}(0)+u_{1}w_{3}(0)+\cdots+u_{1}w_{n}(0)
\\  \\ + \\  \\ u_{2}w_{1}(0)+u_{2}w_{2}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{2}w_{3}(0)+\cdots+u_{2}w_{n}(0) \\  \\ + \\   \\ u_{3}w_{1}(0)+u_{3}w_{2}(0)+u_{3}w_{3}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{3}w_{n}(0) \\  \\ + \\ : \\ : \\ + \\   \\
u_{n}w_{1}(0)+u_{n}w_{2}(0)+u_{n}w_{3}(0)+\cdots+u_{n}w_{n}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
$$

- We have effectively reduced the number of terms from $n^2$ to $n$

$$
\scriptsize u_{1}w_{1}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{2}w_{2}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{3}w_{3}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{n}w_{n}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
$$

- Since a vector must be pointing in the same direction with itself, the dot product of the same vector amounts to squaring the length of said vector

$$
u_{1}w_{1}||\overrightarrow{\scriptsize\text{ basis 1 }}||^2+u_{2}w_{2}||\overrightarrow{\scriptsize\text{ basis 2 }}||^2+u_{3}w_{3}||\overrightarrow{\scriptsize\text{ basis 3 }}||^2+\cdots+u_{n}w_{n}||\overrightarrow{\scriptsize\text{ basis n }}||^2
$$

- Hence, when the length of each basis is known, the dot product between the two vectors will also be known

We can be even more ambitious and choose a basis that simplifies the above expression even further by controlling the length of the basis vectors as well

- To make all the $||\overrightarrow{\scriptsize\text{ basis i }}||^2$ disappear, we simply have to choose orthogonal basis vectors with a length of 1

$$
u_{1}w_{1}\times 1+u_{2}w_{2}\times 1+u_{3}w_{3}\times 1+\cdots+u_{n}w_{n}\times 1
$$

- This choice simplifies the computation to one where we simply have to add and multiply the corresponding components of the two vectors

$$
u_{1}w_{1}+u_{2}w_{2}+u_{3}w_{3}+\cdots+u_{n}w_{n}
$$

- The basis set where all the basis vectors are not only orthogonal to each other, but also of a length of 1, is called an orthonormal basis

An orthonormal basis is far too convenient to use, so in most situations, it is the default choice of basis

- Hence, whenever a vector is presented in its column form without specifying the basis, we can be quite sure that the implied basis is an orthonormal one
- In fact, we usually express the dot product in an orthonormal basis using the column vectors

> [!result]
> In an orthonormal basis, the dot product is the sum of the products of matching components:
>
> $$
> \overrightarrow{U} \bullet \overrightarrow{W} = \begin{bmatrix} u_1 \\ u_2 \\ \vdots \\ u_n \end{bmatrix} \bullet \begin{bmatrix} w_1 \\ w_2 \\ \vdots \\ w_n \end{bmatrix} = u_{1}w_{1}+u_{2}w_{2}+\cdots+u_{n}w_{n}
> $$

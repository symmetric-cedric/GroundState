---
title: Abstract Vector Spaces
level: 1
order: 6
prerequisites:
  - inverse-matrix
---

Despite our fluency in the language of linear algebra, we have yet to truly grasp the essence of what a vector is

- Thus far, we have treated vectors as either arrows or lists of numbers or coordinates, but these representations are not inherent to the nature of vectors themselves

The question of what exactly a vector is turns out to be more abstract and less significant than we initially anticipated

- Rather than fixating on the question of "what is a vector", it is more fruitful to ask "what can vectors do"
- In its most general sense, a vector can be conceptualized as anything that exhibits a meaningful notion of vector addition and scalar multiplication. The ability to combine vectors through addition and scale them by a number forms the fundamental framework for working with vectors in linear algebra

When working with Euclidean vectors, we commonly employ two representations: arrows and columns of numbers. It is crucial to recognize that these representations are merely tools used to aid our understanding

- Arrows serve as visual depictions of vectors, offering an intuitive way to grasp their properties. However, as we progress to complex numbers and higher dimensions, the visual representation of arrows becomes less practical and provides limited assistance
- Representing vectors as columns of numbers provides a numerical representation that facilitates mathematical manipulations. These numerical representations enable us to easily perform operations and calculations involving vectors, making them a valuable asset in our studies

## The Cornerstones of Linear Algebra

At the core of linear algebra lie two fundamental operations that allow us to construct new vectors from existing ones

- These two operations are vector addition and scalar multiplication
- In fact, we can consider all other concepts and ideas in linear algebra as different ways of formalizing and organizing these two fundamental operations

Vector addition and scalar multiplication are so fundamental that we can argue that the entirety of linear algebra originates from them

- Consequently, we can extend the definitions and principles of linear algebra to other fields of mathematics as long as they adhere to the rules of vector addition and scalar multiplication
- In simpler terms, anything that can undergo these two operations can be considered a vector

### The Axioms of Vector Spaces

To generalize the concepts in linear algebra, the concept of a vector space is introduced

- A vector space is defined as a set whose elements, called vectors, can undergo the operations of vector addition and scalar multiplication

In order to determine whether something can be considered a vector, a set of rules, collectively known as the axioms of vector space, is established

- These axioms govern the operations of vector addition and scalar multiplication
- The goal is to abstract from these operations a set of basic axioms and state that any set of objects that adhere to these axioms form a linear vector space

A linear vector space, denoted as $\mathbb{V}$, is a collection of vectors for which there exists a definite rule for forming vector sums and scalar multiplications

- An abstract vector can be denoted as such

$$
\ket{\text{vector}}
$$

- Hence, vector addition and scalar multiplication are denoted as

$$
\underbrace{\ket{U}+\ket{W}}_{\text{vector addition}} \ \ \ \ \ \ \ \ \underbrace{\lambda\ket{V}}_{\text{scalar multiplication}}
$$

**Axioms Regarding Vector Addition**

1. Vector addition is commutative

$$
\ket{U}+\ket{W}=\ket{W}+\ket{U}
$$

2. Vector addition is associative

$$
\ket{U}+\Big(\ket{W}+\ket{V}\Big)=\Big(\ket{U}+\ket{W}\Big)+\ket{V}
$$

3. There exists a null vector 0, such that adding it to any arbitrary vector yields the same vector

$$
\ket{V}+\ket{0}=\ket{V}
$$

4. Given any arbitrary vector, there must also exist an inverse vector in the same vector space such that their addition will give the null vector

$$
\ket{V}+\ket{-V}=\ket{0}
$$

**Axioms Regarding Scalar Multiplication**

The rules regarding scalar multiplication are as follows

1. Scalar multiplication is distributive over vector addition

$$
\lambda\Big(\ket{U}+\ket{W}\Big)=\lambda\ket{U}+\lambda\ket{W}
$$

2. Scalar multiplication is distributive over scalar addition

$$
(\gamma+\delta)\ket{V}=\gamma\ket{V}+\delta\ket{V}
$$

3. Scalar multiplication is associative

$$
\gamma\Big(\delta\ket{V}\Big)=(\gamma \times \delta)\ket{V}
$$

4. The scalar multiplication of any vector by 1 will always yield the same vector

$$
1\ket{V}=\ket{V}
$$

**Axioms Regarding Closure**

In addition to the rules governing the two fundamental operations, there are two additional rules that state that the result of any vector addition or scalar multiplication operation within the space will always yield a vector that also belongs to the same vector space

- The closure property guarantees that the set of vectors within a space remains consistent and forms a self-contained structure
- $\ket{\text{vector}}\in\mathbb{V}$ means that the $\ket{\text{vector}}$ lies within the vector space, $\mathbb{V}$

1. Adding vectors from the same vector space will yield a new vector in the same vector space

$$
\boxed{\ket{U} \in \mathbb{V} \ \ \text{and} \ \ \ket{W} \in \mathbb{V}} \ \ \ \ \ \ \implies \ \ \ \ \ \ \boxed{\ket{U}+\ket{W} \in \mathbb{V}}
$$

2. Scaling vectors will yield a new vector in the same vector space

$$
\boxed{\ket{V} \in \mathbb{V}} \ \ \ \ \ \ \implies \ \ \ \ \ \ \boxed{\lambda\ket{V}\in \mathbb{V}}
$$

With all ten axioms laid out, the refined definition of a vector space is as follows

- A vector space, $\mathbb{V}$, is a nonempty set with two operations, vector addition and scalar multiplication, that obeys the ten axioms described above

### Basis

Since we have defined abstract vectors using vector addition and scalar multiplication, it is natural to extend our understanding by introducing the concept of linear combination

$$
\sum\limits_{j=1}^{n}{\lambda_j\ket{V_j}}
$$

- The existence of linear combinations implies that sets of abstract vectors should possess the property of linear dependency

$$
\sum\limits_{j}{\lambda_j\ket{V_j}}=\ket{0}\footnotesize\begin{cases}\text{all } \lambda_j=0 & \implies & \{ \ket{V_1} , \ket{V_2} , \ket{V_3} , \cdots \}\text{ is a set of linearly independent vectors} \\\\ \text{not all } \lambda_j=0 & \implies & \{ \ket{V_1} , \ket{V_2} , \ket{V_3} , \cdots \}\text{ is a set of linearly dependent vectors} \end{cases}
$$

- Moreover, we define the dimension as the maximum number of linearly independent vectors that the vector space can contain

The introduction of basis vectors for geometric vectors was motivated by the desire to replace drawings with computational methods. However, the significance of basis vectors becomes even more pronounced when working with abstract vectors

- In an $n$-dimensional space, we have the freedom to choose any set of $n$ linearly independent vectors as the basis set

$$
\big\{\  \ket{\footnotesize\text{basis 1}} \ , \ket{\footnotesize\text{basis 2}} \ , \ \ket{\footnotesize\text{basis 3}} \ , \ \cdots \ , \ \ket{\footnotesize\text{basis n}} \ \big\}
$$

- Any vector in said $n$-dimensional vector space can be expressed as a linear combination of the basis vectors

$$
\ket{V}=v_{1}\ket{\footnotesize\text{basis 1}}+v_{2}\ket{\footnotesize\text{basis 2}}+v_{3}\ket{\footnotesize\text{basis 3}}+\cdots+v_{n}\ket{\footnotesize\text{basis n}}=\sum\limits_{i=1}^{n}{v_{i}\ket{\footnotesize\text{basis i}}}
$$

- Once the choice of basis is known, any vector can be denoted as a column of entries

$$
\ket{V}=\begin{bmatrix} v_1 \\ v_2 \\  v_3 \\ : \\ v_n \end{bmatrix}
$$

### Linear Operators

An operator , $\hat{\Omega}$ , is a mathematical entity that instructs the transformation of an input vector into an output vector

$$
\widehat{\Omega}\ket{V}=\ket{V_{\text{transformed}}}
$$

- While the transformation carried out by an operator can become complex, we will focus our attention on linear operators

A linear operator induces a linear transformation, which satisfies two fundamental properties known as additivity and scaling

- **Additivity:** Applying the operator to the sum of vectors yields the same result as adding the transformed vectors individually

$$
\widehat{\Omega}\big(\ \ket{U}+\ket{W}\ \big)=\widehat{\Omega}\ket{U}+\widehat{\Omega}\ket{W}
$$

- **Scaling:** Applying the operator to a scaled vector is equivalent to scaling the resulting transformed vector

$$
\widehat{\Omega}\big( \ {\lambda\ket{V}} \ \big)=\lambda \big( \ \widehat{\Omega} \ket{V} \big)
$$

One highly advantageous property of linear operators is that once we know their action on the basis vectors, we can easily deduce their action on any other vector within the same vector space

$$
\widehat{\Omega}\ket{V}
$$

- To understand this, let's express the input vector as a linear combination of the basis vectors

$$
\widehat{\Omega}\ket{V}=\widehat{\Omega}\left(\sum\limits_i^n{v_i\ket{\footnotesize\text{basis i}}}\right)
$$

- By applying the additivity property of linear transformations, we can insert the operator into the summation

$$
\widehat{\Omega}\ket{V}=\sum\limits_i^n{\widehat{\Omega}\Big(v_i\ket{\footnotesize\text{basis i}}\Big)}
$$

- Furthermore, using the scaling property of linear transformations, we have

$$
\widehat{\Omega}\ket{V}=\sum\limits_i^n{v_i \ \widehat{\Omega}\ket{\footnotesize\text{basis i}}}
$$

- Hence, if we know how the basis vectors are transformed, we can determine the transformed representation of any vector in that vector space

$$
\widehat{\Omega}\ket{V}=\sum\limits_i^n{v_i\ket{\tiny\begin{matrix}\text{transformed}\\ \text{basis i}\end{matrix}}}
$$

- In fact, this expression is what allows us to define matrix-vector multiplication in the first place

Given that we can represent a vector as a column vector, it is natural to associate operations with matrices

- All linear operators can be represented as matrices, just like how all abstract vectors can be represented as a column of numbers
- The matrix representation of a linear operator is basis-dependent just like how the components of a column vector depend on the basis chosen

## Subspace

Anything that satisfies all the axioms defined above can be considered as a vector space. As a result, we can have vector spaces within vector space

- We refer to these contained vector space as subspaces, $\mathbb{S}$ , of the vector space, $\mathbb{V}$ ,

A subset of vectors, $\mathbb{S}$ , taken from a vector space, $\mathbb{V}$, can form a subspace if they satisfy the following conditions

1. The subset of vectors must satisfy closure with respect to vector addition and scalar multiplication
2. The null vector is part of the subset

- We only need to verify these two points because the other axioms are automatically fulfilled for the subspace $\mathbb{S}$ because they hold on the larger vector space $\mathbb{V}$

### Dimensions

The dimension of a vector space is defined as the maximum number of linearly independent vectors that the vector space can accommodate

$$
\underbrace{\dim\mathbb{V}}_{\text{dimension of }\mathbb{V}}
$$

- In other words, it represents the size or capacity of the vector space in terms of independent directions or degrees of freedom

When considering subspaces within a larger vector space, it's important to note that subspaces may only contain a subset of vectors from the parent space

- This means that a subspace may not include all the basis vectors that span the larger vector space
- Consequently, the subspace will have a smaller number of linearly independent vectors compared to the original vector space. As a result, the dimension of the subspace will be smaller than the dimension of the vector space it resides in
- This reduction in dimension indicates that the subspace is confined to a more restricted set of vectors within the larger vector space
- Note that a vector space is considered its own subspace, which makes it the only case where the subspace shares the same dimension as the vector space

Subspaces are intimately related to dimensions since we can form smaller subspaces from larger vector spaces simply by removing dimensions

- Removing a dimension can be understood as removing a basis vector from the set of linearly independent basis vectors that span the vector space

$$
\footnotesize\{\  \ket{\scriptsize\text{basis 1}} , \ket{\scriptsize\text{basis 2}} , \ket{\scriptsize\text{basis 3}} , \cdots , \ket{\scriptsize\text{basis i}} , \cdots , \ket{\scriptsize\text{basis n}} \} \xRightarrow[i^{\text{th}}\text{ dimension}]{\text{remove the}} \footnotesize\{\  \ket{\scriptsize\text{basis 1}} , \ket{\scriptsize\text{basis 2}} , \ket{\scriptsize\text{basis 3}}, \cdots , \ket{\scriptsize\text{basis n}} \}
$$

- This removal of a dimension corresponds to plugging in a 0 for the component corresponding to the removed basis vector in all the vectors within the vector space

$$
\begin{bmatrix}v_1 \\ v_2 \\ v_3 \\ : \\ v_i \\ : \\ v_n\end{bmatrix}\xRightarrow[i^{\text{th}}\text{ dimension}]{\text{remove the}}\begin{bmatrix}v_1 \\ v_2 \\ v_3 \\ : \\ 0 \\ : \\ v_n\end{bmatrix}
$$

- By removing dimensions or replacing rows with zeros, we can form smaller subspaces within the original vector space

Subspace can be thought of as different combinations of different dimensions within the larger vector space

- Each dimension corresponds to a unique direction or degree of freedom that the vectors within that space can span
- By combining different combinations of dimensions, we can construct subspaces of varying sizes and configurations within the original vector space

**Overlapping Subspaces and Intersections**

Vectors can belong to multiple distinct subspaces, and this occurs when these subspaces have overlapping dimensions

- When the dimensions of the subspaces overlap, it means that there are shared basis vectors between them
- These common basis vectors serve as a bridge between the subspaces, allowing vectors to be expressed as linear combinations that satisfy the requirements of both subspaces

The vectors that belong to multiple subspaces reside in the intersection of those subspaces

- The intersection of set $\mathcal{U}$ and set $\mathcal{W}$ is defined as the set composed of all elements that belong to both sets and is denoted as $\mathcal{U}\cap\mathcal{W}$
- Geometrically, this intersection corresponds to the region where the different dimensions of the subspaces overlap

The intersection between subspaces is itself a subspace

The dimensionality of the intersection region corresponds to the number of overlapping dimensions between the subspaces

Interestingly, all subspaces must intersect with one another

- This is because the null vector exists in all subspaces, and the origin acts as the common point of intersection for all subspaces
- In other words, all subspaces have an intersection of at least dimensionality $0$ at the origin

### The Sum of Subspaces

We define the sum of subspaces to be a subset of vectors that contain all combinations of vector sums that can be formed by taking one vector from each subspace

- Let's consider two subspaces, $\mathbb{U}$ and $\mathbb{W}$, both belonging to vector space $\mathbb{V}$

$$
\mathbb{U}=\Big\{ \ \ket{0} \ , \ \ket{U_1} \ , \ \ket{U_2} \ , \ \ket{U_3} \ , \ \cdots\Big\} \ \ \ \ \ \ \ \ \ \ \ \ \ \mathbb{W}=\Big\{ \ \ket{0} \ , \ \ket{W_1} \ , \ \ket{W_2} \ , \ \ket{W_3} \ , \ \cdots\Big\}
$$

The sum of the two subspaces, $\mathbb{U} + \mathbb{W}$, is the set of vectors obtained by taking the sum of each vector from $\mathbb{U}$ with each vector from $\mathbb{W}$

$$
\footnotesize\mathbb{U} + \mathbb{W} = \left\{ \begin{matrix} \ket{0}+\ket{0} & , & \ket{0}+\ket{W_1} & , & \ket{0}+\ket{W_2} & , & \ket{0}+\ket{W_3} & , & \cdots & , \\\\ \ket{U_1}+\ket{0} & , & \ket{U_1}+\ket{W_1} & , & \ket{U_1}+\ket{W_2} & , & \ket{U_1}+\ket{W_3} & , & \cdots & , \\\\ \ket{U_2}+\ket{0} & , & \ket{U_2}+\ket{W_1} & , & \ket{U_2}+\ket{W_2} & , & \ket{U_2}+\ket{W_3} & , & \cdots & , \\\\ \ket{U_3}+\ket{0} & , & \ket{U_3}+\ket{W_1} & , & \ket{U_3}+\ket{W_2} & , & \ket{U_3}+\ket{W_3} & , & \cdots & , \\\\ : && : && : && : \end{matrix}\right\}
$$

- Since adding the null vector to any vector yields the vector itself, we can simplify the expression as follows

$$
\footnotesize\mathbb{U} + \mathbb{W} = \left\{ \begin{matrix} \ket{0} & , & \ket{W_1} & , & \ket{W_2} & , & \ket{W_3} & , & \cdots & , \\\\ \ket{U_1} & , & \ket{U_1}+\ket{W_1} & , & \ket{U_1}+\ket{W_2} & , & \ket{U_1}+\ket{W_3} & , & \cdots & , \\\\ \ket{U_2} & , & \ket{U_2}+\ket{W_1} & , & \ket{U_2}+\ket{W_2} & , & \ket{U_2}+\ket{W_3} & , & \cdots & , \\\\ \ket{U_3} & , & \ket{U_3}+\ket{W_1} & , & \ket{U_3}+\ket{W_2} & , & \ket{U_3}+\ket{W_3} & , & \cdots & , \\\\ : && : && : && : \end{matrix}\right\}
$$

- As we can see, the set $\mathbb{U} + \mathbb{W}$ contains not only the vectors from $\mathbb{U}$ and $\mathbb{W}$ but also additional vector sums formed by combining vectors from both subspaces

$$
\mathbb{U} + \mathbb{W}= \Big\{ \ \mathbb{U} \ , \ \mathbb{W} \ , \ {\footnotesize\text{all combinations of } \ket{U_i} + \ket{W_j}} \  \Big\}
$$

The sum of subspaces can also be understood in terms of combining basis sets

- Let's consider two subspaces, $\mathbb{U}$ and $\mathbb{W}$, both belonging to the vector space $\mathbb{V}$. Their basis sets are given as follows

$$
\underbrace{\footnotesize\{ \ket{\scriptsize\text{basis 1}} , \ket{\scriptsize\text{basis 2}} , \ket{\scriptsize\text{basis 3}} , \cdots , \ket{\scriptsize\text{basis i}}, \ket{\scriptsize\text{basis i+1}} , \ket{\scriptsize\text{basis i+2}} ,\cdots , \ket{\scriptsize\text{basis j}}, \ket{\scriptsize\text{basis j+1}} , \ket{\scriptsize\text{basis j+2}} ,\cdots  , \ket{\scriptsize\text{basis n}} \}}_{\text{basis set of }\mathbb{V}} \\ \ \\ \ \\ \underbrace{\footnotesize\{\  \ket{\scriptsize\text{basis i}} , \ket{\scriptsize\text{basis i+1}} , \ket{\scriptsize\text{basis i+2}} , \cdots \}}_{\text{basis set of }\mathbb{U}} \ \ \ \ \ \ \underbrace{\footnotesize\{\  \ket{\scriptsize\text{basis j}} , \ket{\scriptsize\text{basis j+1}} , \ket{\scriptsize\text{basis j+2}} , \cdots \}}_{\text{basis set of }\mathbb{W}}
$$

- Any vector within each subspace can be written as a linear combination of their respective basis set

$$
\begin{matrix}\ket{U} & = & u_{\text{i}}\ket{\scriptsize\text{basis i}} & + & u_{\text{i+1}}\ket{\scriptsize\text{basis i+1}} & + & u_{\text{i+2}}\ket{\scriptsize\text{basis i+2}} & + & \cdots \\\\ \ket{W} & = & w_{\text{j}}\ket{\scriptsize\text{basis j}} & + & w_{\text{j+1}}\ket{\scriptsize\text{basis j+1}} & + & w_{\text{j+2}}\ket{\scriptsize\text{basis j+2}} & + & \cdots \end{matrix}
$$

- We can then express the sum of the vectors from each basis set by combining their basis vectors

$$
\scriptsize\ket{U}+\ket{W}=u_{\text{i}}\ket{\scriptsize\text{basis i}}+u_{\text{i+1}}\ket{\scriptsize\text{basis i+1}}+u_{\text{i+2}}\ket{\scriptsize\text{basis i+2}}+\cdots+w_{\text{j}}\ket{\scriptsize\text{basis j}}+w_{\text{j+1}}\ket{\scriptsize\text{basis j+1}}+w_{\text{j+2}}\ket{\scriptsize\text{basis j+2}}+\cdots
$$

- In other words, the sum of subspaces is obtained by combining the basis vectors from each subspace into a single basis set

$$
\underbrace{\footnotesize\{ \ket{\scriptsize\text{basis i}}, \ket{\scriptsize\text{basis i+1}} , \ket{\scriptsize\text{basis i+2}} ,\cdots , \ket{\scriptsize\text{basis j}}, \ket{\scriptsize\text{basis j+1}} , \ket{\scriptsize\text{basis j+2}} ,\cdots \}}_{\text{basis set of }\mathbb{U}+\mathbb{W}}
$$

- Since the number of basis vectors in a subspace is directly related to its dimensionality, summing subspaces is equivalent to combining their respective dimensions
- By summing subspaces, we are expanding the possibilities for vector combinations and extending the degree of freedom of vectors within the resulting sum subspace

**Direct Sum**

The dimension of the sum of subspaces may not necessarily simply be the sum of the dimensions of each subspace

- This is because the subspaces may have overlapping dimensions, and those overlapping dimensions should not be counted twice in the sum subspace
- As a result, the dimension of the sum subspace will be smaller than the sum of the dimensions of each subspace when the dimensionality of intersection is greater than $0$

In the special case where the dimension of the sum of subspaces is equal to the sum of the dimensions of each subspace, we refer to it as a direct sum

- Instead of using the "$+$" symbol, we use the direct sum symbol "$\oplus$" to denote this relationship

$$
\mathbb{U}\oplus\mathbb{W}
$$

- The direct sum indicates that the subspaces have non-overlapping dimensions, and the sum subspace encompasses all the dimensions of the individual subspaces without any duplication

There are two equivalent definitions of a direct sum

1. The sum of subspaces is a direct sum when the only vector common to all subspaces is the null vector

- In other words, the intersection of the subspaces is reduced to just the zero vector
- This implies that there are no non-zero vectors shared by all the subspaces

2. The sum of subspaces will be a direct sum when every vector combination between the subspace produce a new and unique vector

- This means that for any vector in the sum subspace, there is a unique way to express it as a linear combination of vectors from each subspace
- There are no redundant or overlapping representations of vectors in the sum subspace

We can understand the concept of a direct sum in terms of combining basis sets

- Since the subspaces involved in a direct sum do not have overlapping dimensions, they do not share any common basis vectors
- The number of basis vectors in a direct sum subspace is simply the sum of the number of basis vectors in each subspace

Every vector space can be written as a direct sum of subspaces

- The basis set of a subspace is only a subset of the basis vectors of the larger vector space

$$
\underbrace{\footnotesize\{ \ket{\scriptsize\text{basis 1}} , \ket{\scriptsize\text{basis 2}} , \ket{\scriptsize\text{basis 3}} , \cdots , \ket{\scriptsize\text{basis s}}, \ket{\scriptsize\text{basis s+1}} , \ket{\scriptsize\text{basis s+2}} ,\cdots  , \ket{\scriptsize\text{basis s+}\sigma} , \cdots , \ket{\scriptsize\text{basis n}} \}}_{\text{basis set of }\mathbb{V}} \\ \ \\ \ \\  \underbrace{\footnotesize\{ \ket{\scriptsize\text{basis s}}, \ket{\scriptsize\text{basis s+1}} , \ket{\scriptsize\text{basis s+2}} ,\cdots , \ket{\scriptsize\text{basis s+}\sigma} \}}_{\text{basis set of }\mathbb{S}}
$$

- The remaining subset of basis vectors can form the basis set of another subspace

$$
\underbrace{\footnotesize\{ \ket{\scriptsize\text{basis 1}} , \ket{\scriptsize\text{basis 2}} , \ket{\scriptsize\text{basis 3}} ,\cdots  , \ket{\scriptsize\text{basis s – 1}} , \ket{\scriptsize\text{basis s+}\sigma\text{+1}} , \cdots ,\ket{\scriptsize\text{basis n}} \}}_{\text{basis set of }\mathbb{Q}}
$$

- Therefore, the larger vector space can be expressed as the direct sum of these two subspaces

$$
\mathbb{V}=\mathbb{S}\oplus\mathbb{Q}
$$

## Inner Product

The concept of an inner product is a generalization of the dot product from arrow vectors to more abstract vector spaces

- In the case of dot products between arrow vectors, we use a dot symbol to represent the operation

$$
\overrightarrow{U} \ \ \bullet  \ \ \overrightarrow{W}
$$

- However, when it comes to inner products, we use a different notation

$$
\braket{U|W}
$$

- Within the context of inner product, the vector on the right, $\ket{W}$ is referred to as a ket, while the vector on the left, $\bra{U}$ , is referred to as a bra. The significance of this notation will become clearer in subsequent discussions

It is important to recognize that not all vector spaces are equipped with an inner product

- Vector spaces that do have an inner product defined on them are referred to as inner product spaces

### Linear Transformations and Dot Products

To generalize the dot product into the inner product, we need to develop a deeper understanding of the dot product

- Now that we have explored the concept of linear transformation, we can aim to establish a connection between these seemingly different concepts
- Although it may initially appear as an unnecessary detour, bridging this gap serves as a significant stepping stone for further progress

The disparity between the two operations becomes apparent when considering their outputs

- Dot products yield scalars, while linear transformations yield vectors
- To reconcile these ideas, we shall treat one-dimensional vectors as scalars. This leap is not too drastic because one-dimensional vectors inhabit a one-dimensional line, just like scalars exist on the number line

The dot product can be interpreted as a projection transformation between vectors

- Specifically, it projects one vector onto the line defined by the other vector

$$
\underbrace{\overrightarrow{U}}_{\tiny\begin{matrix}\text{the vector}\\ \text{that defines}\\ \text{the line of}\\ \text{projection}\end{matrix}} \ \bullet  \ \underbrace{\overrightarrow{W}}_{\tiny\begin{matrix}\text{the vector}\\ \text{that is being}\\ \text{transformed}\end{matrix}}
$$

This projection transformation can be expressed using a matrix, where the columns represent the transformed basis vectors

$$
\left[\overrightarrow{\tiny\begin{matrix}\text{projected}\\ \text{basis 1}\end{matrix}} \ \ \ \ \ \ \overrightarrow{\tiny\begin{matrix}\text{projected}\\ \text{basis 2}\end{matrix}} \ \ \ \ \ \ \overrightarrow{\tiny\begin{matrix}\text{projected}\\ \text{basis 3}\end{matrix}} \ \ \ \ \cdots \right]
$$

- Since the projection is onto a one-dimensional line, the transformed basis vectors are one-dimensional, resulting in a $1 \times n$ dimensional matrix. Each entry of the matrix represents the dot product between the corresponding basis vector and the vector being projected

$$
\left[ \ \ \ \left( \ \footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \ \overrightarrow{U} \ \right) \ \ \ \ \ \ \left( \ \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \ \overrightarrow{U} \ \right) \ \ \ \ \ \ \left( \ \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \ \overrightarrow{U} \ \right) \ \ \ \ \cdots \ \ \right]
$$

- By expressing the vector $\overrightarrow{U}$ as a linear combination of the same set of basis vectors, we can rewrite the dot products

$$
\footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \ \overrightarrow{U}= \footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \ \big(u_1 \ \overrightarrow{\scriptsize\text{basis 1}}+u_2 \ \overrightarrow{\scriptsize\text{basis 2}}+u_3 \ \overrightarrow{\scriptsize\text{basis 3}}+\cdots\big) \\ \ \\ \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \ \overrightarrow{U}= \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \ \big(u_1 \ \overrightarrow{\scriptsize\text{basis 1}}+u_2 \ \overrightarrow{\scriptsize\text{basis 2}}+u_3 \ \overrightarrow{\scriptsize\text{basis 3}}+\cdots\big) \\ \ \\ \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \ \overrightarrow{U}= \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \ \big(u_1 \ \overrightarrow{\scriptsize\text{basis 1}}+u_2 \ \overrightarrow{\scriptsize\text{basis 2}}+u_3 \ \overrightarrow{\scriptsize\text{basis 3}}+\cdots\big) \\ \ \\ \Large :
$$

- Utilizing the linearity of the dot product, each dot product can be expanded into a sum of dot products between the basis vectors

$$
\footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \ \overrightarrow{U}=u_1 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 1}} \ \big)+u_2 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 2}} \ \big)+u_3 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 3}} \ \big)+\cdots \\ \ \\ \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \ \overrightarrow{U}= u_1 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 1}} \ \big)+u_2 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 2}} \ \big)+u_3 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 3}} \ \big)+\cdots \\ \ \\ \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \ \overrightarrow{U}= u_1 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 1}} \ \big)+u_2 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 2}} \ \big)+u_3 \big( \ \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \  \overrightarrow{\scriptsize\text{basis 3}} \ \big)+\cdots \\ \ \\ \Large :
$$

- This expansion may seem to have complicated matters, but recall that if the basis set is **orthonormal**, we can easily eliminate most of the terms, leaving only the corresponding vector component in each dot product

$$
\footnotesize\overrightarrow{\scriptsize\text{basis 1}} \ \ \ \bullet  \ \ \ \overrightarrow{U}=u_1 ( 1 )+u_2 ( 0 )+u_3 ( 0 )+\cdots=u_1 \\ \ \\ \footnotesize\overrightarrow{\scriptsize\text{basis 2}} \ \ \ \bullet  \ \ \ \overrightarrow{U}= u_1 ( 0 )+u_2 ( 1 )+u_3 ( 0 )+\cdots=u_2 \\ \ \\ \footnotesize\overrightarrow{\scriptsize\text{basis 3}} \ \ \ \bullet  \ \ \ \overrightarrow{U}= u_1 ( 0 )+u_2( 0 )+u_3 ( 1 )+\cdots=u_3 \\ \ \\ \Large :
$$

- The projection matrix in an orthonormal basis will therefore take the form

$$
\begin{bmatrix} u_1 & u_2 & u_3 & \cdots\end{bmatrix}
$$

The dot product can therefore be expressed as a matrix-vector multiplication

$$
\begin{bmatrix} u_{1} \\ u_{2} \\ u_{3} \\ : \end{bmatrix} \ \bullet  \ \begin{bmatrix} w_{1} \\ w_{2} \\ w_{3} \\ : \end{bmatrix}=\begin{bmatrix} u_1 & u_2 & u_3 & \cdots \end{bmatrix} \begin{bmatrix} w_{1} \\ w_{2} \\ w_{3} \\ : \end{bmatrix}
$$

- After performing the matrix-vector multiplication, the resulting definition is equivalent to the previous definition of the dot product as the sum of the products of corresponding components

$$
\begin{bmatrix} u_1 & u_2 & u_3 & \cdots \end{bmatrix} \begin{bmatrix} w_{1} \\ w_{2} \\ w_{3} \\ : \end{bmatrix}=u_{1}w_{1}+u_{2}w_{2}+u_{3}w_{3}+\cdots
$$

- It is important to note that while we have focused on the case of an orthonormal basis set, it is possible to derive a projection matrix for other basis sets as well. However, determining the entries of the projection matrix becomes more challenging in such cases

### Constructing the Inner Product

At this stage, we still don't know how to compute the inner product, but we have a sense of its expected behavior and the defining features it should possess

- To make progress, we need to reconsider the fundamental characteristics that define the dot product and find a way to generalize these features to apply them to abstract vectors
- By abstracting these defining features, we can naturally uncover a method for computing the inner product while adhering to these principles

**Defining Features**

*Skew-Symmetry*

- Although we have expanded our discussion beyond arrow vectors, considering the magnitude of the vector as its length remains valuable
- We have established that the square root of the dot product of a vector with itself gives the vector's length. We expect a similar concept for the inner product

$$
\bm{||}\vec{V}\bm{||}=\sqrt{\vec{V} \ \ \bullet  \ \ \vec{V}} \ \ \ \ \xRightarrow[]{ \ \ \text{ generalization } \ \ } \ \ \ \ \bm{||}\ket{V}\bm{||} =\sqrt{\braket{V|V}}
$$

- As length is a real number, the inner product of a vector with itself must also be a real number. Consequently, it must be equal to its own complex conjugate

$$
\footnotesize\text{length is a real number}\implies\footnotesize\left(\sqrt{\braket{V|V}}\right)=\left(\sqrt{\braket{V|V}}\right)^*\implies\footnotesize\braket{V|V}=\braket{V|V}^*
$$

- Moreover, in a more general context, interchanging the order of the inner product results in the complex conjugate

$$
\boxed{\bm{\braket{U|W}=\braket{W|U}^*}}\\ {\small\textbf{skew-symmetry}}
$$

*Linearity and Antilinearity*

- The interpretation of the dot product as a linear transformation extends to the inner product, where the vector on the right undergoes the transformation

$$
\vec{U} \ \ \ \ \bullet   \underbrace{\vec{W}}_{\tiny\text{transformed}} \xRightarrow[]{ \ \ \text{ generalization } \ \ } \braket{ \ \ \ U \ \ |\underbrace{W}_{\tiny\text{transformed}}}
$$

- We have established that linear transformations satisfy linearity, which means the vector on the right must obey the properties of additivity and scaling

$$
\boxed{\bm{\bra{V}\big(\gamma\ket{U}+\delta\ket{W}\big)=\gamma\braket{V|U}+\delta\braket{V|W}}}\\ {\small\textbf{linearity in ket}}
$$

- Using the skew-symmetry of inner product and the linearity in ket, we can see that the vector on the left expresses antilinearity

$$
\boxed{\bm{\big(\gamma\bra{U}+\delta\bra{W}\big)\ket{V} =\gamma^*\braket{U|V}+\delta^*\braket{W|V}}}\\ {\small\textbf{antilinearity in bra}}
$$

**Computing Inner Product in an Orthonormal Basis**

Suppose we want to compute the inner product of two arbitrary vectors

$$
\braket{U|W}
$$

- To compute this inner product, let us first expand both vectors in the same basis

$$
\braket{U|W}=\Big\langle\ \sum\limits_i{u_i\,{\footnotesize\text{basis i}}}\ \Big|\ \sum\limits_j{w_j\,{\footnotesize\text{basis j}}}\ \Big\rangle
$$

- Using the linearity and antilinearity properties, we can combine the summations

$$
\braket{U|W}=\sum\limits_i\sum\limits_j{u_i^*w_j\braket{\footnotesize\text{basis i}|\footnotesize\text{basis j}}}
$$

To proceed, we need to determine the values of each $\braket{\footnotesize\text{basis i}|\footnotesize\text{basis j}}$

- These values depend on the chosen basis set, and the only thing we know for sure is that they are linearly independent
- However, if we use an orthonormal basis, only the inner products of the same basis vectors will have non-zero values

$$
\braket{ \ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix} \ |\ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix} \ }=\delta_{ij}=\begin{cases}1 & \text{for }i=j\\0 & \text{for }i≠j \end{cases}
$$

- Here, $\delta_{ij}$ represents the Kronecker delta, which is equal to $1$ if $i=j$ and $0$ if $i\neq j$

When an orthonormal basis is employed, the computation of the inner product becomes very simple, resembling that of the dot product

- By substituting $\delta_{ij}$ into the equation, we can collapse the double sum into a single one

$$
\begin{aligned}\braket{U|W}&=\sum\limits_i\sum\limits_j{u_i^*w_j\braket{ \ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix} \ |\ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix} \ }} \\\\ &=\sum\limits_i\sum\limits_j{u_i^*w_j\delta_{ij}}\\\\ &=\sum\limits_i{u_i^*w_i}\end{aligned}
$$

- Thus, in an orthonormal basis, the inner product is obtained by computing a single sum of the products of the complex conjugates of the corresponding components of the vectors

### Representations in an Orthonormal Basis

**Component in an Orthonormal Basis**

To determine the components of a vector in an orthonormal basis, we can utilize the inner product

- Let's consider an arbitrary abstract vector, $\ket{V}$, and our objective is to represent it in terms of an orthonormal basis

$$
\ \ \ \ {\scriptsize\text{unknown}}\\ \ \ \ \ \ \downarrow\\\ket{V}=\sum\limits_j{v_j\ket{ \ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix} \ }}
$$

If we want to find the component of $\ket{V}$ along the $i^{th}$ basis vector, we can take the inner product between the $i^{th}$ basis vector and the abstract vector

$$
\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ | V }
$$

- Expanding $\ket{V}$ in terms of the same orthonormal basis, we have

$$
\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ | V }=\bra{\ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix} \ }\Big(\sum\limits_j{v_j\ket{ \ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix} \ }}\Big)
$$

- Since the inner product is linear in the ket, we can expand it as a sum of inner products:

$$
\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ | V }=\sum\limits_j{v_j\braket{ \ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix} \ |\ \scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix} \ }}
$$

- As previously established, the inner product between two orthonormal basis vectors is given by $\delta_{ij}$

$$
\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ | V }=\sum\limits_j{v_j\delta_{ij}}
$$

- The Kronecker delta is zero unless $j=i$, which simplifies the sum to a single term

$$
\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ | V }=v_1(0)+v_2(0)+v_3(0)+\cdots+v_i(1)+\cdots
$$

- Thus, the inner product of the vector with the $i$-th basis vector gives us the value of the $i^{th}$ component of the vector in that basis

$$
\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ | V }=v_i
$$

- Using this result, we can even express the vector $\ket{V}$ in terms of vector notation only

$$
\ket{V}=\sum\limits_j{v_j\ket{\ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ }}=\sum\limits_j{\braket{\ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V}\ket{\ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ }}
$$

The process of finding the component of a vector by taking the inner product with the basis vector can be understood in terms of projection

- Just like the dot product, the inner product measures the overlap between vectors
- The component of each basis vector is found by determining how much the vector $\ket{V}$ overlaps with each basis vector

**Transition between Orthonormal Bases**

There are an infinite distinct set of orthonormal basis vectors we can choose from and we often encounter situations where we need to convert the components of a vector from one orthonormal basis to another

$$
\ket{V}=\sum\limits_j{v_{j}^{\tiny\text{old}}\ket{\ {\scriptsize\begin{matrix}\text{old ortho}\\ \text{basis j}\end{matrix}} \ }} \xRightarrow[\text{One Orthonormal Basis to Another}]{\text{Changing from }} \ket{V}=\sum\limits_j{v_{j}^{\tiny\text{new}}\ket{\ {\scriptsize\begin{matrix}\text{new ortho}\\ \text{basis j}\end{matrix}} \ }}
$$

- Our goal is to change the basis and express $\ket{V}$ in terms of a different orthonormal basis

The process of converting from one orthonormal basis to another boils down to finding the new components of the vector

$$
v_{i}^{\tiny\text{new}}= \ ?
$$

- We know that the component of the vector in each orthonormal basis can be obtained by taking the inner product of the vector with each basis vector

$$
v_{i}^{\tiny\text{new}}=\braket{\ {\scriptsize\begin{matrix}\text{new ortho}\\ \text{basis i}\end{matrix}} \ |V}
$$

- Expanding the vector $\ket{V}$ in terms of its original basis, we get

$$
v_{i}^{\tiny\text{new}}=\bra{\ {\scriptsize\begin{matrix}\text{new ortho}\\ \text{basis i}\end{matrix}} \ }\Big(\sum\limits_j{v_{j}^{\tiny\text{old}}\ket{\ {\scriptsize\begin{matrix}\text{old ortho}\\ \text{basis j}\end{matrix}} \ }}\Big)
$$

- Using the linearity property of the inner product, we can expand it as a sum of inner products

$$
v_{i}^{\tiny\text{new}}=\sum\limits_j{v_{j}^{\tiny\text{old}}\braket{ \ {\scriptsize\begin{matrix}\text{new ortho}\\ \text{basis i}\end{matrix}} \ | \ {\scriptsize\begin{matrix}\text{old ortho}\\ \text{basis j}\end{matrix}} \ }}
$$

- This can be interpreted as the projection of one orthonormal basis onto another, allowing us to determine how much they overlap or align with each other

**Gram-Schmidt Orthogonalization**

Gram-Schmidt Orthogonalization is a procedure used to convert an arbitrary linearly independent basis into an orthonormal basis

- It allows us to construct a new set of vectors that are orthogonal to each other and have unit length

The procedure can be summarized as follows

1. Choose a reference vector from the given basis and rescale it to have unit length. This normalized vector becomes the first "refined" vector in the new basis
2. For each subsequent vector in the original basis, subtract its projection onto the already "refined" vectors from itself. This ensures that the new vector is orthogonal to the previous "refined" vectors. Then, rescale the resulting vector to have unit length, and it becomes part of the new orthonormal basis

In Gram-Schmidt Orthogonalization, two basic operations are used

- To normalize a vector, we divide it by its magnitude

$$
\ket{\ {\scriptsize\begin{matrix}\text{unit}\\ \text{vector}\end{matrix}} \ }=\frac{\ket{\ {\scriptsize \text{vector}} \ }}{\bm{||}\ket{\ {\scriptsize \text{vector}} \ }\bm{||}}
$$

- To orthogonalize a vector, subtract its projections onto the other refined vectors. This eliminates the vector's component in the direction of the refined vectors, ensuring orthogonality

$$
\ket{\ {\scriptsize\begin{matrix}\text{ortho}\\ \text{vector}\end{matrix}} \ }=\ket{\ {\scriptsize \text{vector}} \ }-\sum\limits_i\braket{ \ \scriptsize\begin{matrix}\text{refined}\\ \text{vector i}\end{matrix} \ | \ \text{vector} \ }\ket{ \ \scriptsize\begin{matrix}\text{refined}\\ \text{vector i}\end{matrix} \ }
$$

### Operators and Inner Product

**The Bra**

Previously, we established a connection between the dot product and linear transformations. This connection not only remains when we generalize the dot product but also provides a deeper understanding of the bra vector

- In an orthonormal basis, the dot product can be expressed as a matrix-vector multiplication, where the vector on the left is transposed

$$
\vec{U} \ \ \ \bullet  \ \ \ \vec{W}=\begin{bmatrix} u_1 & u_2 & u_3 & \cdots \end{bmatrix} \begin{bmatrix} w_{1} \\ w_{2} \\ w_{3} \\ : \end{bmatrix}=\sum\limits_i{u_iw_i}
$$

- Similarly, the inner product can also be written as a matrix-vector multiplication in an orthonormal basis, where the vector on the left is transposed and each entry is complex conjugated

$$
\braket{U|W}=\begin{bmatrix} u_1^* & u_2^* & u_3^* & \cdots \end{bmatrix} \begin{bmatrix} w_{1} \\ w_{2} \\ w_{3} \\ : \end{bmatrix}=\sum\limits_i{u_i^*w_i}
$$

In an orthonormal basis, what the inner product truly does is transpose the first vector, take the complex conjugate of each entry, and then multiply it with the second vector

- This combined operation is known as the Hermitian transpose, denoted by $\ ^H$

$$
\braket{U|W}=\ket{U}^{H} \ket{W}=\begin{bmatrix} u_{1} \\ u_{2} \\ u_{3} \\ : \end{bmatrix}^H\begin{bmatrix} w_{1} \\ w_{2} \\ w_{3} \\ : \end{bmatrix}=\begin{bmatrix} u_1^* & u_2^* & u_3^* & \cdots \end{bmatrix}\begin{bmatrix} w_{1} \\ w_{2} \\ w_{3} \\ : \end{bmatrix}
$$

- We can therefore conclude that in an orthonormal basis, taking the Hermitian transpose of a ket vector gives us the bra vector

$$
\bra{V}=\begin{bmatrix} v_{1} \\ v_{2} \\ v_{3} \\ : \end{bmatrix}^H=\ket{V}^H
$$

**Outer Product and Linear Operators**

When working with bras and kets in an orthonormal basis, we can perform a multiplication in the opposite direction known as the outer product

$$
\ket{U}\bra{W}=\begin{bmatrix} u_1 \\ u_2 \\ u_3 \\ : \end{bmatrix}\begin{bmatrix} w_1^* & w_2^* & w_3^* & \cdots \end{bmatrix}
$$

- According to the rules of matrix-matrix multiplication, this operation results in an $n\times n$ matrix

$$
\ket{U}\bra{W}=\begin{bmatrix} u_1w_1^* & u_1w_2^* & u_1w_3^* & \cdots  \\ u_2w_1^* & u_2w_2^* & u_2w_3^* & \cdots \\ u_3w_1^* & u_3w_2^* & u_3w_3^* & \cdots \\ : & : & : \end{bmatrix}
$$

- We know that all linear operators can be represented as matrices, so multiplying the bra and ket vectors in this fashion gives us an operator

**Representations of Linear Operators**

Matrices serve as representations of linear operators and their entries depend on the chosen basis

- Matrices can be treated as abstract vectors since they encompass the notions of vector addition and scalar multiplication

$$
\small\widehat{\Omega}=\begin{bmatrix} \Omega_{11}&\Omega_{12}&\Omega_{13}& \cdots \\ \Omega_{21}& \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\:&:&:& \end{bmatrix}
$$

- A matrix can be expressed as a linear combination of a set of basis matrices

$$
\widehat{\Omega} \ = \ \begin{matrix}\scriptsize+\Omega_{11}\begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ : & : & : \end{bmatrix}+\Omega_{12}\begin{bmatrix} 0 & 1 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ : & : & : \end{bmatrix}+\Omega_{13}\begin{bmatrix} 0 & 0 & 1 & \cdots \\ 0 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ : & : & : \end{bmatrix} +\cdots \\\\ \scriptsize+\Omega_{21}\begin{bmatrix} 0 & 0 & 0 & \cdots \\ 1 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ : & : & : \end{bmatrix}+\Omega_{22}\begin{bmatrix} 0 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ : & : & : \end{bmatrix}+\Omega_{23}\begin{bmatrix} 0 & 0 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ 0 & 0 & 0 & \cdots \\ : & : & : \end{bmatrix}+\cdots \\\\ \scriptsize+\Omega_{31}\begin{bmatrix} 0 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ 1 & 0 & 0 & \cdots \\ : & : & : \end{bmatrix}+\Omega_{32}\begin{bmatrix} 0 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ : & : & : \end{bmatrix}+\Omega_{33}\begin{bmatrix} 0 & 0 & 0 & \cdots \\ 0 & 0 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}+\cdots \\\\ \large : \end{matrix}
$$

- These basis matrices can be formed by taking the outer product of the basis vectors

$$
\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ }=\footnotesize\begin{bmatrix} : \\ 0 \\ 0 \\ 1 \\ 0 \\ 0 \\ : \end{bmatrix}\begin{bmatrix} \cdots & 0 & 0 & 1 & 0 & 0 & \cdots \end{bmatrix}=\begin{bmatrix} 0 & 0 & \cdots & 0 & \cdots & 0 \\ 0 & 0 & \cdots & 0 & \cdots & 0 \\ : & : & & : & & : \\ 0 & 0 & \cdots & 1 & \cdots & 0 \\ : & : & & : & & : \\ 0 & 0 & \cdots & 0 & \cdots & 0 \\ : & : && : && : \end{bmatrix}
$$

- Hence, any matrix can be written as the linear combination of the outer product of the basis vectors

$$
\widehat{\Omega}=\sum\limits_{i}\sum\limits_{j}{\Omega_{ij}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ }}
$$

The derived expression above becomes meaningful when we determine the values of each $\Omega_{ij}$

- We begin with a generic expression of an operator acting on a vector

$$
\widehat{\Omega}\ket{V}=\ket{V_{\tiny\text{transformed}}}
$$

- We can substitute the operator with the expression we just derived

$$
\sum\limits_{i}\sum\limits_{j}{\Omega_{ij}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V} }=\ket{V_{\tiny\text{transformed}}}
$$

- Next, we can expand the transformed vector as a linear combination

$$
\sum\limits_{i}\sum\limits_{j}{\Omega_{ij}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V} }=\sum\limits_{i}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ |V_{\tiny\text{transformed}} }
$$

- Now, we can express the transformed vector in terms of the operator and the input vector

$$
\sum\limits_{i}\sum\limits_{j}{\Omega_{ij}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V} }=\sum\limits_{i}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\widehat{\Omega}\ket{V}
$$

- Similarly, we can expand the input vector as a linear combination

$$
\sum\limits_{i}\sum\limits_{j}{\Omega_{ij}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V} }=\sum\limits_{i}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\widehat{\Omega}\Big(\sum\limits_{j}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V }\Big)
$$

- We then rearrange the expression so that both sides of the equation take a similar form

$$
\sum\limits_{i}\sum\limits_{j}{\Omega_{ij}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V} }=\sum\limits_{i}\sum\limits_{j}\bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ }\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\braket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ |V }
$$

- By comparing terms, we can conclude that the entries within a matrix can be written as an inner product with the corresponding basis vectors

$$
\Omega_{ij}=\bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis i}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis j}\end{matrix}} \ }
$$

- Hence, a matrix can be written as

$$
\begin{bmatrix} \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 1}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 1}\end{matrix}} \ } & \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 1}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 2}\end{matrix}} \ } & \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 1}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 3}\end{matrix}} \ } & \cdots \\\\ \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 2}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 1}\end{matrix}} \ } & \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 2}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 2}\end{matrix}} \ } & \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 2}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 3}\end{matrix}} \ } & \cdots \\\\ \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 3}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 1}\end{matrix}} \ } & \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 3}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 2}\end{matrix}} \ } & \bra{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 3}\end{matrix}} \ }\widehat{\Omega}\ket{ \ {\scriptsize\begin{matrix}\text{ortho}\\ \text{basis 3}\end{matrix}} \ } & \cdots \\\\ : & : & : \end{bmatrix}
$$

## Change of Basis

We have established that vectors exist independently of the basis we choose for them

- This means that the same vector can have multiple representations depending on the basis we assign to it. Therefore, we are interested in knowing how we can translate from one representation to another
- Previously, we explored a similar topic when discussing the inner product, but we limited ourselves to transitioning from one orthonormal basis to another. Now, we will learn the more general case where no assumption is made about the nature of the bases

Our goal here is to find the new component of the vector in the new basis

$$
\ket{V}=\sum\limits_j{v_{j}^{\tiny\text{old}}\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis j}\end{matrix}} \ }} \xRightarrow[\text{One Basis to Another}]{\text{Changing from }} \ket{V}=\sum\limits_j{v_{j}^{\tiny\text{new}}\ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis j}\end{matrix}} \ }}
$$

- This can be achieved if we know how to express each of the original basis vectors as a linear combination of the new basis set

$$
\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ }=\varepsilon_{11} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ }+\varepsilon_{21} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ }+\varepsilon_{31} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 3}\end{matrix}} \ }+\cdots=\sum\limits_j \varepsilon_{j1} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis j}\end{matrix}} \ }  \\ \ \\ \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ }=\varepsilon_{12} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ }+\varepsilon_{22} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ }+\varepsilon_{32} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 3}\end{matrix}} \ }+\cdots=\sum\limits_j \varepsilon_{j2} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis j}\end{matrix}} \ } \\ \ \\
\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 3}\end{matrix}} \ }=\varepsilon_{13} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ }+\varepsilon_{23} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ }+\varepsilon_{33} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 3}\end{matrix}} \ }+\cdots=\sum\limits_j \varepsilon_{j3} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis j}\end{matrix}} \ } \\ \large:
$$

- Now, to translate from one basis to another, we simply have to substitute each of the old basis vectors in terms of the new ones and perform some rearrangements

$$
\begin{aligned}\ket{V}&=\sum\limits_i v_{i}^{\tiny\text{old}} \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis i}\end{matrix}} \ } \\\\ & = \sum\limits_i v_{i}^{\tiny\text{old}}\Big(\sum\limits_j \varepsilon_{ji} \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis j}\end{matrix}} \ }\Big) \\\\ &= \sum\limits_j\underbrace{\Big(\sum\limits_i v_{i}^{\tiny\text{old}}\varepsilon_{ji}\Big)}_{v_{j}^{\tiny\text{new}}}\ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis j}\end{matrix}} \ }\end{aligned}
$$

### Change of Basis Matrix

The action of changing the basis can be interpreted as a linear transformation, which allows us to represent it using a change of basis matrix

- Since we are not actually transforming the vector, we consider the original basis vectors as the columns of the matrix

$$
\left[ \ \ \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ } \ \ \ \ \ \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ }  \ \ \ \ \ \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 3}\end{matrix}} \ } \ \ \ \cdots \ \right]
$$

- However, we express these basis vectors in terms of the new basis

$$
\begin{bmatrix} \begin{bmatrix} \varepsilon_{11} \\ \varepsilon_{21} \\ \varepsilon_{31}\\ : \end{bmatrix}& \begin{bmatrix} \varepsilon_{12} \\ \varepsilon_{22} \\ \varepsilon_{32}\\ : \end{bmatrix} & \begin{bmatrix} \varepsilon_{13} \\ \varepsilon_{23} \\ \varepsilon_{33}\\ : \end{bmatrix}& \cdots \end{bmatrix}
$$

To perform the change of basis, we multiply the vector in question by the change of basis matrix

$$
\begin{bmatrix}v_{1}^{\tiny\text{old}}\\v_{2}^{\tiny\text{old}}\\v_{3}^{\tiny\text{old}}\\:\end{bmatrix}\xRightarrow[\text{change of basis}]{ \ \ \ \ \scriptsize\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}  \ \ \ \ }\begin{bmatrix}v_{1}^{\tiny\text{new}}\\v_{2}^{\tiny\text{new}}\\v_{3}^{\tiny\text{new}}\\:\end{bmatrix}
$$

- Performing the matrix-vector multiplication gives us

$$
\large\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}\begin{bmatrix}v_{1}^{\tiny\text{old}}\\v_{2}^{\tiny\text{old}}\\v_{3}^{\tiny\text{old}}\\:\end{bmatrix}=\small\begin{bmatrix}\sum\limits_i v_{i}^{\tiny\text{old}}\varepsilon_{1i}\\\sum\limits_i v_{i}^{\tiny\text{old}}\varepsilon_{2i}\\\sum\limits_i v_{i}^{\tiny\text{old}}\varepsilon_{3i}\\:\end{bmatrix}
$$

- We can observe that the result is the same as the one we derived above

Thinking of the change of basis as a linear transformation allows us to deduce the reverse transformation easily

- If the change of basis matrix transforms the old basis to the new one

$$
\{\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ },\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ },\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 3}\end{matrix}} \ },\cdots\}\xRightarrow{\scriptsize\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}}\{\ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ }, \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ },\ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 3}\end{matrix}} \ },\cdots\}
$$

- Then the inverse of the change of basis matrix will transform the new basis back to the old one

$$
\{\ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ }, \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ },\ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 3}\end{matrix}} \ },\cdots\}\xRightarrow{\scriptsize\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}^{-1}}\{\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ },\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ },\ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 3}\end{matrix}} \ },\cdots\}
$$

### Similarity Transformation

Linear transformations exist independently of the basis chosen to represent them

- However, when we represent them using matrices, the matrices become basis-dependent
- Similarity transformations allow us to change the basis representation of matrices while preserving the underlying linear transformation

In the context of vectors and matrices, similarity transformations are necessary when vectors and matrices are represented in different bases

$$
\underbrace{\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix}}_{ \big\{ \ \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\scriptsize\begin{matrix}\text{new}\\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \big\} } \ \ \ \ \ \ \ \ \ \ \ \ \ \underbrace{\begin{bmatrix}  v_1 \\  v_2 \\  v_3 \\ : \end{bmatrix}}_{ \big\{ \ \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\scriptsize\begin{matrix}\text{old}\\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \big\} }
$$

- The goal is to determine how the linear transformation affects the input vector and express the output vector in the old basis

To perform the computation, we need to carry out a series of change of basis operations

- First, we start with an input vector expressed in the old basis

$$
\underbrace{\begin{bmatrix}  v_1 \\  v_2 \\  v_3 \\ : \end{bmatrix}}_{\text{Input Vector in the } \normalsize\{ \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old} \\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \normalsize\} \\ \scriptsize\text{ Basis} }
$$

- We then multiply the input vector by the change of basis matrix to bring it into the new basis

$$
\underbrace{\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}\begin{bmatrix}  v_1 \\  v_2 \\  v_3 \\ : \end{bmatrix}}_{\text{Input Vector in the } \normalsize\{ \ \ket{\ {\tiny\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{new} \\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \normalsize\} \\ \scriptsize\text{ Basis} }
$$

- Now that the input vector is expressed in the same basis as the transformation matrix, we can multiply them to obtain the output vector

$$
\underbrace{\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix}\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}\begin{bmatrix}  v_1 \\  v_2 \\  v_3 \\ : \end{bmatrix}}_{\text{Output Vector in the } \normalsize\{ \ \ket{\ {\tiny\begin{matrix}\text{new}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{new}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{new} \\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \normalsize\} \\ \scriptsize\text{ Basis} }
$$

- To express the output vector in the old basis, we multiply it by the inverse of the change of basis matrix

$$
\underbrace{\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}^{-1}\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix}\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}\begin{bmatrix}  v_1 \\  v_2 \\  v_3 \\ : \end{bmatrix}}_{\text{Output Vector in the } \normalsize\{ \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old} \\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \normalsize\} \\ \scriptsize\text{ Basis} }
$$

In a deeper interpretation, we can view this computation as obtaining the transformation matrix in the old basis by composing three matrices

$$
\underbrace{\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}^{-1}\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix}\begin{bmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}&\cdots \\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}&\cdots \\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}&\cdots \\ : & : & :\end{bmatrix}}_{\text{Linear Transformation in the } \normalsize\{ \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old} \\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \normalsize\} \\ \scriptsize\text{ Basis} }
$$

- By performing these computations, we are able to shift the perspective of the linear transformation and observe its effects in different bases

The composition of linear operators in the fashion of $\widehat{X}^{-1}\widehat{A}\widehat{X}$ is called a similarity transformation

- Suppose $\widehat{B}=\widehat{X}^{-1}\widehat{A}\widehat{X}$, then we will call $\widehat{B}$ and $\widehat{A}$ conjugate operators

## Eigen

To delve deeper into comprehending linear transformations, an effective strategy involves deconstructing the transformation process itself

- Rather than envisioning the transformation as a whole for the entire vector space, a productive perspective is to explore how the transformation operates within the subspaces that collectively form the complete vector space
- The rationale behind breaking down the transformation lies in simplification, analogous to how we decompose integers into prime factors to facilitate more insightful analysis

As we embark on this journey, a critical query emerges: which of these subspaces possess distinct significance in relation to the transformation process?

- The answer is not straightforward, as akin to the countless ways numbers can be expressed as multiples of others, transformations can be dissected in multiple manners
- The importance of this deconstruction becomes apparent through its capacity to streamline our analysis, this only happens when the resulting smaller components behave independently under the transformation

This leads us to a pivotal question: What precisely does it mean for subspaces to remain independent from each other during the transformation?

The solution lies in the fact that, during the transformation process, the basis vectors of each distinct subspace are not combined

- In simpler terms, each subspace experiences a transformation limited to scaling alone

### Eigenvalues and Eigenvectors

The one-dimensional subspaces that a transformation only scales are spanned by special vectors called eigenvectors

- An eigenvector of an operator $\widehat{\Omega}$ is a non-zero vector that the operator only scales. The scaling factor is its eigenvalue

$$
\widehat{\Omega}\ket{\scriptsize\text{eigen i}}=({\scriptsize\text{ eigenvalue i }})\ket{\scriptsize\text{eigen i}}
$$

- Each eigenvector spans a line that the transformation maps onto itself, which is exactly the kind of independent piece we were looking for

To find the eigenvalues, we write the scaling on the right as an operator too

- Scaling by a number is the same as acting with that number times the identity operator, so we can move everything to one side

$$
\Big(\widehat{\Omega}-({\scriptsize\text{ eigenvalue i }})\,\widehat{I}\Big)\ket{\scriptsize\text{eigen i}}=\ket{0}
$$

- The operator in brackets sends a non-zero vector to the null vector, so it squashes space into a lower dimension and cannot have an inverse
- An operator has no inverse exactly when its determinant is zero, so the eigenvalues are the roots of

$$
\det\Big(\widehat{\Omega}-({\scriptsize\text{ eigenvalue }})\,\widehat{I}\Big)=0
$$

- Expanding this determinant for an $n$-dimensional operator gives a polynomial of degree $n$ in the eigenvalue, called the characteristic polynomial. Each root, substituted back into the equation above, gives the eigenvectors that belong to it

### Degeneracy and Eigenspace

The phenomenon of a single eigenvalue representing more than one eigenvector is called degeneracy

- It corresponds to repeated roots for the characteristic polynomial

The immediate consequence of degeneracy is the emergence of eigenspace

- Suppose $({\scriptsize\text{ eigenvalue i }})$ is the eigenvalue for the following eigenvectors such that

$$
\widehat{\Omega}\ket{\scriptsize\text{eigen i ; 1 }}=({\scriptsize\text{ eigenvalue i }})\ket{\scriptsize\text{eigen i ; 1 }} \\ \ \\ \widehat{\Omega}\ket{\scriptsize\text{eigen i ; 2 }}=({\scriptsize\text{ eigenvalue i }})\ket{\scriptsize\text{eigen i ; 2 }} \\ \ \\ \widehat{\Omega}\ket{\scriptsize\text{eigen i ; 3 }}=({\scriptsize\text{ eigenvalue i }})\ket{\scriptsize\text{eigen i ; 3 }} \\ \ \\ {\large :} \\ \ \\ \widehat{\Omega}\ket{\scriptsize\text{eigen i ; k }}=({\scriptsize\text{ eigenvalue i }})\ket{\scriptsize\text{eigen i ; k }} \\ \ \\
$$

- It follows that any linear combination of these degenerate eigenvectors will also be an eigenvector with the same eigenvalue due to the linearity of the operator

$$
\begin{aligned}\widehat{\Omega}\Big(\sum\limits_{j=1}^{k}\lambda_j\ket{\scriptsize\text{eigen i ; j }}\Big)&=\sum\limits_{j=1}^{k}\widehat{\Omega}\Big(\lambda_j\ket{\scriptsize\text{eigen i ; j }}\Big) \\\\ &=\sum\limits_{j=1}^{k}\lambda_j\Big(\widehat{\Omega}\ket{\scriptsize\text{eigen i ; j }}\Big) \\\\ &=\sum\limits_{j=1}^{k}\lambda_j\Big(({\scriptsize\text{ eigenvalue i }})\ket{\scriptsize\text{eigen i ; j }}\Big) \\\\ &=({\scriptsize\text{ eigenvalue i }})\Big(\sum\limits_{j=1}^{k}\lambda_j\ket{\scriptsize\text{eigen i ; j }}\Big)\end{aligned}
$$

- Since these eigenvectors are linearly independent, their linear combinations span a whole $k$-dimensional subspace where all vectors within it are eigenvectors of $\widehat{\Omega}$ with $({\scriptsize\text{ eigenvalue i }})$ as the eigenvalue
- We refer to this subspace as an eigenspace of $\widehat{\Omega}$

### Commuting Operators

Two operators commute when the order in which they act does not matter

$$
\widehat{\Omega}\widehat{\Lambda}=\widehat{\Lambda}\widehat{\Omega} \ \ \ \ \iff \ \ \ \ \big[\widehat{\Omega},\widehat{\Lambda}\big]\equiv\widehat{\Omega}\widehat{\Lambda}-\widehat{\Lambda}\widehat{\Omega}=0
$$

- Most pairs of operators do not commute, just as most pairs of matrices do not
- $\big[\widehat{\Omega},\widehat{\Lambda}\big]$ is called the commutator

Commuting operators leave each other's eigenspaces intact

- Suppose $\ket{\scriptsize\text{eigen i}}$ is an eigenvector of $\widehat{\Omega}$. Act on it with $\widehat{\Lambda}$ first, and then ask what $\widehat{\Omega}$ does to the result

$$
\widehat{\Omega}\Big(\widehat{\Lambda}\ket{\scriptsize\text{eigen i}}\Big)=\widehat{\Lambda}\Big(\widehat{\Omega}\ket{\scriptsize\text{eigen i}}\Big)=\widehat{\Lambda}\Big(({\scriptsize\text{ eigenvalue i }})\ket{\scriptsize\text{eigen i}}\Big)=({\scriptsize\text{ eigenvalue i }})\Big(\widehat{\Lambda}\ket{\scriptsize\text{eigen i}}\Big)
$$

- So $\widehat{\Lambda}\ket{\scriptsize\text{eigen i}}$ is again an eigenvector of $\widehat{\Omega}$ with the same eigenvalue (or the null vector). In other words, $\widehat{\Lambda}$ never moves a vector out of an eigenspace of $\widehat{\Omega}$

If the eigenvalue is non-degenerate, its eigenspace is a single line

- The only vectors on that line are multiples of $\ket{\scriptsize\text{eigen i}}$, so all $\widehat{\Lambda}$ can do is scale it

$$
\widehat{\Lambda}\ket{\scriptsize\text{eigen i}}=\lambda\ket{\scriptsize\text{eigen i}}
$$

- Every non-degenerate eigenvector of $\widehat{\Omega}$ is therefore automatically an eigenvector of $\widehat{\Lambda}$ as well

If the eigenvalue is degenerate, $\widehat{\Lambda}$ can mix the degenerate eigenvectors with each other, but only within their eigenspace

- Restricted to that eigenspace, $\widehat{\Lambda}$ is just a linear operator on a smaller vector space, so we can look for its eigenvectors there
- Any eigenvector of $\widehat{\Lambda}$ found inside the eigenspace is still an eigenvector of $\widehat{\Omega}$, because every vector in that eigenspace is

This is the link between commutation and shared eigenvectors: commuting operators preserve each other's eigenspaces

### Diagonalization

Diagonalization is a powerful mathematical technique that simplifies the representation of matrices by utilizing eigenvectors

- By choosing a basis composed of eigenvectors, we can transform a linear transformation into a diagonal matrix, making computations more straightforward and revealing important properties of the transformation

When a linear transformation possesses linearly independent eigenvectors that span the entire vector space, it is convenient to use these eigenvectors as the basis for representing the transformation

- This basis, known as the eigenbasis, allows us to express each eigenvector as a column vector with $1$s and $0$s in the eigenbasis

$$
\ket{\text{eigen }1}=\begin{bmatrix} 1 \\ 0 \\ 0 \\ :\end{bmatrix} \ \ \ \ \ \ \ket{\text{eigen }2}=\begin{bmatrix} 0 \\ 1\\ 0 \\ :\end{bmatrix} \ \ \ \ \ \ \ket{\text{eigen }3}=\begin{bmatrix} 0 \\ 0\\ 1 \\ :\end{bmatrix} \Large \ \ \ \ \ \cdots
$$

- The defining property of eigenvectors is that the associated linear transformation only scales them by their corresponding eigenvalues

$$
\boxed{\ket{\text{eigen }1}=\begin{bmatrix} 1 \\ 0 \\ 0 \\ :\end{bmatrix}}\xRightarrow{\text{ linear transformation }}\boxed{({\scriptsize\text{eigenvalue }1})\ket{\text{eigen }1}=\begin{bmatrix} ({\scriptsize\text{eigenvalue }1}) \\ 0 \\ 0 \\ :\end{bmatrix}} \\ \ \\ \boxed{\ket{\text{eigen }2}=\begin{bmatrix} 0 \\ 1 \\ 0 \\ :\end{bmatrix}}\xRightarrow{\text{ linear transformation }}\boxed{({\scriptsize\text{eigenvalue }2})\ket{\text{eigen } 2}=\begin{bmatrix} 0 \\ ({\scriptsize\text{eigenvalue }2}) \\ 0 \\ :\end{bmatrix}}  \\ \ \\  \boxed{\ket{\text{eigen }3}=\begin{bmatrix} 0 \\ 0 \\ 1 \\ :\end{bmatrix}}\xRightarrow{\text{ linear transformation }}\boxed{({\scriptsize\text{eigenvalue }3})\ket{\text{eigen }3}=\begin{bmatrix} 0 \\ 0 \\ ({\scriptsize\text{eigenvalue }3}) \\ :\end{bmatrix}} \\ \ \\ \Large:
$$

- Hence, when represented in its eigenbasis, the transformation matrix becomes a diagonal matrix

$$
\begin{bmatrix} ({\scriptsize\text{eigenvalue }1}) & 0 & 0 & \cdots \\ 0 & ({\scriptsize\text{eigenvalue }2}) & 0 & \cdots \\ 0 & 0 & ({\scriptsize\text{eigenvalue }3}) & \cdots \\ : & : & : \end{bmatrix}
$$

- Notice that all the eigenvalues associated with this linear transformation sit on the diagonal of the matrix and every other entry is zero. We call these matrices, diagonal matrices

**Diagonalization Process**

Although diagonal matrices are desirable, it is unlikely that the chosen basis vectors will coincide with the eigenvectors of the desired linear transformation. We therefore have to diagonalize it by utilizing a change of basis matrix

- Suppose we have a square matrix and we know what it and its eigenvectors look like in the same basis

$$
\underbrace{\footnotesize\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix}}_{\text{Matrix in the } \normalsize\{ \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old} \\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \normalsize\} \\ \scriptsize\text{ Basis} } \\ \ \\ \ \\ \underbrace{\footnotesize\begin{bmatrix} \clubsuit_{11} \\ \clubsuit_{21}\\ \clubsuit_{31} \\ : \end{bmatrix} \ \ \ \begin{bmatrix} \clubsuit_{12} \\ \clubsuit_{22}\\ \clubsuit_{32} \\ : \end{bmatrix} \ \ \ \begin{bmatrix} \clubsuit_{13} \\ \clubsuit_{23}\\ \clubsuit_{33} \\ : \end{bmatrix}}_{\text{Eigenvectors in the } \normalsize\{ \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 1}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old}\\ \text{basis 2}\end{matrix}} \ } \ , \ \ket{\ {\tiny\begin{matrix}\text{old} \\ \text{basis 3}\end{matrix}} \ } \ , \ \cdots \ \normalsize\} \\ \scriptsize\text{ Basis} }
$$

- If we want to change the representation from the old basis to the eigenbasis, the change of basis matrix's column will just be the eigenvectors expressed in the old basis

$$
\begin{bmatrix} \clubsuit_{11} & \clubsuit_{12} & \clubsuit_{13} & \cdots \\ \clubsuit_{21} & \clubsuit_{22} & \clubsuit_{23} & \cdots \\ \clubsuit_{31} & \clubsuit_{32} & \clubsuit_{33} & \cdots \\ : & : & : \end{bmatrix}
$$

- By performing the similarity transformation, we achieve diagonalization

$$
\footnotesize\begin{bmatrix} \clubsuit_{11} & \clubsuit_{12} & \clubsuit_{13} & \cdots \\ \clubsuit_{21} & \clubsuit_{22} & \clubsuit_{23} & \cdots \\ \clubsuit_{31} & \clubsuit_{32} & \clubsuit_{33} & \cdots \\ : & : & : \end{bmatrix}^{-1}\begin{bmatrix} \Omega_{11} & \Omega_{12} & \Omega_{13} & \cdots \\ \Omega_{21} & \Omega_{22} & \Omega_{23} & \cdots \\ \Omega_{31} & \Omega_{32} & \Omega_{33} & \cdots \\ : & : & : \end{bmatrix}\begin{bmatrix} \clubsuit_{11} & \clubsuit_{12} & \clubsuit_{13} & \cdots \\ \clubsuit_{21} & \clubsuit_{22} & \clubsuit_{23} & \cdots \\ \clubsuit_{31} & \clubsuit_{32} & \clubsuit_{33} & \cdots \\ : & : & : \end{bmatrix} \\[0.9em] {\large\Downarrow} \\[0.9em] \begin{bmatrix} ({\scriptsize\text{eigenvalue }1}) & 0 & 0 & \cdots \\ 0 & ({\scriptsize\text{eigenvalue }2}) & 0 & \cdots \\ 0 & 0 & ({\scriptsize\text{eigenvalue }3}) & \cdots \\ : & : & : \end{bmatrix}
$$

**Simplifying Computations**

Working with diagonalized matrices simplifies computations significantly

- When one of the matrix is diagonal, matrix-multiplication can be achieved by simply multiplying the diagonal elements along the row or column, depending on the order of multiplication

$$
\begin{bmatrix} a_{11} & 0 & 0 & \cdots \\ 0 & a_{22} & 0 & \cdots \\ 0 & 0 & a_{33} & \cdots \\ : & : & : \end{bmatrix}\begin{bmatrix} b_{11} & b_{12} & b_{13} & \cdots \\ b_{21} & b_{22} & b_{23} & \cdots \\ b_{31} & b_{32} & b_{33} & \cdots \\ : & : & : \end{bmatrix}=\begin{bmatrix} a_{11}b_{11} & a_{11}b_{12} & a_{11}b_{13} & \cdots \\ a_{22}b_{21} & a_{22}b_{22} & a_{22}b_{23} & \cdots \\ a_{33}b_{31} & a_{33}b_{32} & a_{33}b_{33} & \cdots \\ : & : & : \end{bmatrix} \\[0.9em] \begin{bmatrix} b_{11} & b_{12} & b_{13} & \cdots \\ b_{21} & b_{22} & b_{23} & \cdots \\ b_{31} & b_{32} & b_{33} & \cdots \\ : & : & : \end{bmatrix}\begin{bmatrix} a_{11} & 0 & 0 & \cdots \\ 0 & a_{22} & 0 & \cdots \\ 0 & 0 & a_{33} & \cdots \\ : & : & : \end{bmatrix}=\begin{bmatrix} a_{11}b_{11} & a_{22}b_{12} & a_{33}b_{13} & \cdots \\ a_{11}b_{21} & a_{22}b_{22} & a_{33}b_{23} & \cdots \\ a_{11}b_{31} & a_{22}b_{32} & a_{33}b_{33} & \cdots \\ : & : & : \end{bmatrix}
$$

- Determining the determinant of a diagonalized matrix is also straightforward, as it involves multiplying all the diagonal entries

$$
\begin{vmatrix} a_{11} & 0 & 0 & \cdots \\ 0 & a_{22} & 0 & \cdots \\ 0 & 0 & a_{33} & \cdots \\ : & : & : \end{vmatrix}=\prod\limits_{i=1}^{n}{a_{ii}}
$$

### Shared Eigenbasis

When two operators commute and both can be diagonalized, we can always find a single basis made of eigenvectors of both

- Every non-degenerate eigenvector of $\widehat{\Omega}$ is already an eigenvector of $\widehat{\Lambda}$
- Inside each degenerate eigenspace of $\widehat{\Omega}$, we choose the eigenvectors of $\widehat{\Lambda}$ as the basis
- Collecting these vectors gives a basis in which every basis vector is an eigenvector of both operators

Using this shared eigenbasis as the change of basis matrix diagonalizes both operators at once

$$
\widehat{X}^{-1}\widehat{\Omega}\widehat{X}=\begin{bmatrix} \omega_1 & 0 & 0 & \cdots \\ 0 & \omega_2 & 0 & \cdots \\ 0 & 0 & \omega_3 & \cdots \\ : & : & : \end{bmatrix} \ \ \ \ \ \ \ \ \widehat{X}^{-1}\widehat{\Lambda}\widehat{X}=\begin{bmatrix} \lambda_1 & 0 & 0 & \cdots \\ 0 & \lambda_2 & 0 & \cdots \\ 0 & 0 & \lambda_3 & \cdots \\ : & : & : \end{bmatrix}
$$

- Here $\omega_i$ and $\lambda_i$ are the eigenvalues of $\widehat{\Omega}$ and $\widehat{\Lambda}$ belonging to the $i^{th}$ shared eigenvector

The converse is also true

- Diagonal matrices always commute, because multiplying them only multiplies the diagonal entries

$$
\begin{aligned}\begin{bmatrix} \omega_1 & 0 & \cdots \\ 0 & \omega_2 & \cdots \\ : & : \end{bmatrix}\begin{bmatrix} \lambda_1 & 0 & \cdots \\ 0 & \lambda_2 & \cdots \\ : & : \end{bmatrix}&=\begin{bmatrix} \omega_1\lambda_1 & 0 & \cdots \\ 0 & \omega_2\lambda_2 & \cdots \\ : & : \end{bmatrix}\\[0.6em] &=\begin{bmatrix} \lambda_1 & 0 & \cdots \\ 0 & \lambda_2 & \cdots \\ : & : \end{bmatrix}\begin{bmatrix} \omega_1 & 0 & \cdots \\ 0 & \omega_2 & \cdots \\ : & : \end{bmatrix}\end{aligned}
$$

- Whether two operators commute does not depend on the basis, since the change of basis matrices cancel in the middle of the product

$$
\Big(\widehat{X}^{-1}\widehat{\Omega}\widehat{X}\Big)\Big(\widehat{X}^{-1}\widehat{\Lambda}\widehat{X}\Big)=\widehat{X}^{-1}\widehat{\Omega}\widehat{\Lambda}\widehat{X}
$$

- So if two operators share an eigenbasis, they commute in every basis

> [!result]
> Two diagonalizable operators commute if and only if they share an eigenbasis
>
> $$
> \big[\widehat{\Omega},\widehat{\Lambda}\big]=0 \ \ \ \ \iff \ \ \ \ \text{shared eigenbasis}
> $$

The pay-off comes with degeneracy

- When $\widehat{\Omega}$ has a degenerate eigenvalue, that eigenvalue alone does not single out one eigenvector
- Labelling each shared eigenvector by the pair $(\omega_i,\lambda_i)$ can tell apart vectors that $\widehat{\Omega}$ alone cannot
- This idea returns in quantum mechanics, where sets of commuting operators supply the quantum numbers that label states

---
title: Group Theory
level: 1
order: 8
prerequisites:
  - abstract-vector-space
---

Symmetry should be a familiar concept to all of us

- We speak of shapes as being "symmetrical" or "unsymmetrical" or even "more symmetrical than other shapes"
- Symmetry is fundamental in mathematics and science, so we must specify what we meant by symmetry in a rigorous way

Group Theory is the study of symmetry

- The application of Group Theory extends far beyond geometric figures as it also help us study abstract mathematical concepts that exhibits "symmetric behavior"

## Symmetry Operations

A symmetry operation is defined as a transformation that causes every point of the body to be coincident with an equivalent point of the body in its original orientation

- In other words, it is an action that moves the object into an equivalent configuration such that both the distance and shape is preserved and the transformed object is indistinguishable from its original position
- It is the inherent symmetry of the object allows it to be moved and still leave looking the same

Although symmetry operations leave objects indistinguishable, this does not necessarily mean that the object has to be in a state that is identical to the original one

- Being indistinguishable means that in the absence of labelling or other external indication, it is impossible to tell whether a symmetry operation is performed
- This means that the effects of different symmetry operators are not necessarily the same
- We can therefore distinguish one symmetry operation from another simply by comparing the configuration of the transformed object
- Symmetry operations that lead to the same configuration are qualitatively the same

A symmetry operation is executed by a symmetry operator, $\widehat{Sym}$

- This is the exact same principle of how linear transformations are achieved using linear operators
- The symmetry operators are linear operators, so they have the same mathematical properties

Even if we do not perform symmetry operations, objects still possesses an abstract geometrical entity which we denote as the symmetry element

- A symmetry element can be any geometric entity about which the corresponding symmetry operation can take place
- Alternatively, we can define the symmetry element of a symmetry operation as a geometric object that is invariant to the corresponding transformation
- These symmetry elements allow us to quantify how symmetric an object is

Symmetry operations and symmetry elements are closely interrelated

- A symmetry operation can only be defined with respect to the corresponding symmetry element
- The existence of a symmetry element can only be demonstrated by showing that the corresponding symmetry operation exists

### Unitary Transformations

Symmetry operations are nothing but linear transformations that results in a configuration that is indistinguishable from the original one

- We can interpret this using vectors. Suppose we are applying a symmetry operation to all the vectors in a space, the vectors will collectively transform in a way that looks indistinguishable from the original vector space
- Loosely speaking, a symmetry operation transforms the entire vector space as a whole such that the relative positions of vectors within said space remain unchanged
- Due to this property, symmetry operations fall under a special category of linear transformation, which we refer to as unitary transformations

Unitary transformations are transformations that preserve lengths of vectors and the angle between any two vectors

- Information about the alignments and lengths of vectors are all contained within an inner product, so we can say that a unitary transformation preserves the inner product

$$
\braket{U|W}=\braket{U_{\text{trans}}|W_{\text{trans}}}
$$

- The value of the inner product remains unchanged when both vectors are transformed by the same unitary operator

$$
\begin{array}{rr} \boxed{\widehat{Sym}\ket{U}=\ket{U_{\text{trans}}}} && \boxed{\widehat{Sym}\ket{W}=\ket{W_{\text{trans}}}}\end{array}
$$

The product of a unitary operator with its hermitian transpose will give the identity operator

- Since we can view inner product as a matrix-vector multiplication between a hermitian transposed ket with another ket, we can rewrite the previous relation as

$$
\braket{U|W}=\braket{U_{\text{trans}}|W_{\text{trans}}} \\[0.9em] \Downarrow \\[0.9em] \ket{U}^{H} \ket{W}=\ket{U_{\text{trans}}}^{H} \ket{W_{\text{trans}}} \\[0.9em] \Downarrow \\[0.9em]  \ket{U}^{H} \ket{W}=\Big(\widehat{Sym}\ket{U}\Big)^{H} \Big(\widehat{Sym}\ket{W}\Big)
$$

- We can then distribute the hermitian transpose and rewrite the equation in terms of bra where possible

$$
\braket{U|W}=\Big(\bra{U}\widehat{Sym}^{H}\Big)\Big(\widehat{Sym}\ket{W}\Big)
$$

- We know that inserting the identity operator inside an inner product does not affect its value

$$
\braket{U|\widehat{I}|W}=\braket{U|\widehat{Sym}^{H}\widehat{Sym}|W}
$$

- Simply by comparing terms, we can conclude that

$$
\widehat{Sym}^{H} \ \widehat{Sym}=\widehat{ I }
$$

- Alternatively, we can say that the inverse of a unitary operator is given by its hermitian transpose

$$
\widehat{Sym}^{H}=\widehat{Sym}^{-1}
$$

The columns of a unitary matrix form a set of orthonormal vectors

- Since symmetry operators are just linear operators and linear operators can be represented by matrices, it shouldn't be surprising that symmetry operators can also be represented by matrices

$$
\widehat{Sym}=\begin{bmatrix}s_{11} & s_{12} & s_{13} & \cdots \\ s_{21} & s_{22} & s_{23} & \cdots \\ s_{31} & s_{32} & s_{33} & \cdots \\ : & : & : \end{bmatrix}
$$

- We can write the matrix as a package of column vectors

$$
\boxed{\ket{s_{1}}=\begin{bmatrix}s_{11}\\s_{21}\\s_{31}\\:\end{bmatrix} \ \ket{s_{2}}=\begin{bmatrix}s_{12}\\s_{22}\\s_{32}\\:\end{bmatrix} \  \ket{s_{3}}=\begin{bmatrix}s_{13}\\s_{23}\\s_{33}\\:\end{bmatrix} } \\[0.9em] \Downarrow \\[0.9em] \widehat{Sym}=\begin{bmatrix}&\ket{s_{1}} & \ket{s_{2}} & \ket{s_{3}}&\cdots&\end{bmatrix}
$$

- As established before, the product of a unitary operator with its hermitian transpose will give the identity operator

$$
\widehat{Sym}^{H} \ \widehat{Sym}=\widehat{ I } \\[0.9em] \Downarrow \\ \begin{bmatrix}&\ket{s_{1}} & \ket{s_{2}} & \ket{s_{3}}&\cdots&\end{bmatrix}^{H} \begin{bmatrix}&\ket{s_{1}} & \ket{s_{2}} & \ket{s_{3}}&\cdots&\end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}
$$

- Distributing the hermitian transpose to each of the ket vectors within will give us

$$
\begin{bmatrix} \ket{s_{1}}^{H} \\\\ \ket{s_{2}}^{H} \\\\ \ket{s_{3}}^{H} \\ : \end{bmatrix} \begin{bmatrix}&\ket{s_{1}} & \ket{s_{2}} & \ket{s_{3}}&\cdots&\end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}
$$

- The rules of matrix multiplication allow us to write the equation as such

$$
\begin{bmatrix} \ket{s_{1}}^{H}\ket{s_{1}} & \ket{s_{1}}^{H}\ket{s_{2}} & \ket{s_{1}}^{H}\ket{s_{3}} & \cdots \\\\ \ket{s_{2}}^{H}\ket{s_{1}} & \ket{s_{2}}^{H}\ket{s_{2}} & \ket{s_{2}}^{H}\ket{s_{3}} & \cdots \\\\ \ket{s_{3}}^{H}\ket{s_{1}} & \ket{s_{3}}^{H}\ket{s_{2}} & \ket{s_{3}}^{H}\ket{s_{3}} & \cdots \\ : & : & : \end{bmatrix}=\begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}
$$

- We can express the multiplications in terms of inner products

$$
\begin{bmatrix} \braket{s_{1}|s_{1}} & \braket{s_{1}|s_{2}} & \braket{s_{1}|s_{3}} & \cdots \\\\ \braket{s_{2}|s_{1}} & \braket{s_{2}|s_{2}} & \braket{s_{2}|s_{3}} & \cdots \\\\ \braket{s_{3}|s_{1}} & \braket{s_{3}|s_{2}} & \braket{s_{3}|s_{3}} & \cdots \\ : & : & : \end{bmatrix}=\begin{bmatrix} 1 & 0 & 0 & \cdots \\ 0 & 1 & 0 & \cdots \\ 0 & 0 & 1 & \cdots \\ : & : & : \end{bmatrix}
$$

- Simply by comparing terms, we can know that

$$
\begin{matrix}\braket{s_{1}|s_{1}}=1 & \braket{s_{1}|s_{2}}=0 & \braket{s_{1}|s_{3}}=0 & \cdots \\\\ \braket{s_{2}|s_{1}}=0 & \braket{s_{2}|s_{2}}=1 & \braket{s_{2}|s_{3}}=0 & \cdots \\\\ \braket{s_{3}|s_{1}}=0 & \braket{s_{3}|s_{2}}=0 & \braket{s_{3}|s_{3}}=1 & \cdots \\ : & : & :\end{matrix}
$$

- We can therefore conclude that the columns of a unitary matrix forms an orthonormal set

$$
\braket{s_{i}|s_{j}}=\delta_{ij}
$$

## Groups

### The Axioms of Groups

A group is a collection of all the symmetry operations that can be performed on an entity

- There are four defining properties inherent to a complete collection of symmetry operations of any entity, and we can use these properties to define the four axioms of a group

All groups must obey the Closure Axiom

- Since all symmetry operations of a group leave the corresponding entity indistinguishable, applying multiple symmetry operations consecutively will also have the net effect of leaving the object indistinguishable

$$
\boxed{\begin{matrix}\text{ENTITY} \ \xrightarrow[\widehat{\clubsuit}]{\text{Applying Symmetry Operator}} \ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix}  \\\\ \text{ENTITY} \ \xrightarrow[\widehat{\spadesuit}]{\text{Applying Symmetry Operator}} \ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix}\end{matrix}} \\[0.9em] \Large\Downarrow \\[0.9em] \normalsize\boxed{\begin{matrix}\text{ENTITY} \ \xrightarrow[\widehat{\clubsuit}]{\text{Applying}} \ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix} \xrightarrow[\widehat{\spadesuit}]{\text{Applying}} \ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix} \\\\ \text{ENTITY} \ \xrightarrow[\widehat{\spadesuit}]{\text{Applying}} \ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix} \xrightarrow[\widehat{\clubsuit}]{\text{Applying}} \ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix}\end{matrix}}
$$

- Since applying two operations consecutively amounts to multiplying said operators in the corresponding order, the product of two symmetry operators of a group will yield another symmetry operator of the same group

$$
\boxed{\ \ \ \widehat{\clubsuit} \in \mathbb{G} \ \ \ \text{and} \ \ \ \widehat{\spadesuit} \in \mathbb{G} \ \ \ } \\[0.9em] \Downarrow \\[0.9em] \boxed{\ \ \ \widehat{\clubsuit} \ \widehat{\spadesuit} \in \mathbb{G} \ \ \ \text{and} \ \ \ \widehat{\spadesuit} \ \widehat{\clubsuit} \in \mathbb{G} \ \ \ }
$$

- In other words, a group exhibits closure with respect to multiplication, where every product of two operations in the group is equivalent to one of the operations of said group
- It is therefore not possible to generate a new symmetry operation by combining those in the group

All groups must obey the Associative Axiom

- Since symmetry operators are linear operators and the composition of linear operators is associative, the composition of symmetry operators must also be associative

$$
\left( \widehat{\clubsuit}\widehat{\heartsuit} \right)\widehat{\spadesuit}=\widehat{\clubsuit}\left( \widehat{\heartsuit}\widehat{\spadesuit} \right)
$$

- Note that, just like regular linear operators, the multiplication of symmetry operators generally do not commute

All groups must obey the Identity Axiom

- Applying the identity operator amounts to applying a transformation that does not move anything around, which must therefore leave any entity in an identical configuration
- The identity operator must therefore be a symmetry operation for any entity
- In other words, all groups must contain one and only one identity operator

$$
\underbrace{\widehat{I}\in\mathbb{G}}_{\text{for all groups}}
$$

- Moreover, the composition of any member of the group with the identity element in any order will always return the same member

All groups must obey the Inverse Axiom

- Symmetry operators are linear operators that preserve the dimension of the input, so they can be represented by square matrices with non-zero determinant. In other words, all symmetry operators have an inverse
- The inverse undoes a symmetry operation by transforming the entity from an indistinguishable configuration back to its original configuration

$$
\begin{matrix} \begin{matrix}\footnotesize\text{original }\\\text{ENTITY}\end{matrix} \ \xrightarrow[\widehat{\spadesuit}]{\text{Applying Symmetry Operator}} \ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix}  \\\\ \begin{matrix}\footnotesize\text{indistinguishable }\\\text{ENTITY}\end{matrix} \ \xrightarrow[\widehat{\spadesuit}^{-1}]{\text{Applying Inverse Symmetry Operator}} \ \begin{matrix}\footnotesize\text{original }\\\text{ENTITY}\end{matrix}\end{matrix}
$$

- Hence, the inverse must also be part of the group of the corresponding symmetry operator

$$
\boxed{\widehat{\spadesuit}\in\mathbb{G}}\implies\boxed{\widehat{\spadesuit}^{-1}\in\mathbb{G}}
$$

### Multiplication Table

The study of groups is not just about what a particular set of symmetry operations is

- The essence of group theory lies in understanding how the symmetry operations in any given group play with each other

The Closure Axiom states that the product of symmetry operators within a group must yield another symmetry operator within the same group

- We can therefore summarize all the possible combination of symmetry operations of a group using a group multiplication table
  
  ![group_theory_1.png|500](/images/notes/group-theory/group_theory_1.png)
- Each entry is obtained by applying an operation in the top row followed by an operation from the first column

Each row or column of any group multiplication table contains each symmetry operator in the said group once and once only

- Suppose $\widehat{ \clubsuit}$ , $\widehat{\spadesuit}$, $\widehat{\diamondsuit}$ and $\widehat{\heartsuit}$ are in the same group and somehow we obtain these two relations

$$
\widehat{ \clubsuit} \ \widehat{\heartsuit} = \widehat{\diamondsuit} \\[0.9em] \widehat{ \spadesuit} \ \widehat{\heartsuit} = \widehat{\diamondsuit}
$$

- We can then multiply both equations from the right by $\widehat{\heartsuit}^{−1}$ and see that different operators cannot give the same product with another operator in the same order

$$
\begin{rcases}\widehat{ \clubsuit} = \widehat{\diamondsuit} \ \widehat{\heartsuit}^{−1} \\  \\ \widehat{ \spadesuit}= \widehat{\diamondsuit} \ \widehat{\heartsuit}^{−1}\end{rcases} \ \ \implies \ \ \widehat{ \clubsuit}=\widehat{ \spadesuit}
$$

- This guarantees that each symmetry operator in a group will not appear more than once in each row or column
- Each row or column has as many entries as the order of the group. If every entry has to be different, the whole group must be used up
- In other words, each row or column of the multiplication table contains all the symmetry operators of the group, but the orders may be different

Each group has a unique multiplication table and we can extract useful information from the table

- All possible symmetry operations that can be applied to an object is listed in any column or row of the table
- The order of the group, $h$ , is given by the number of columns or rows of the table

### Class

A group can contain many different symmetry operators, we can categorize these symmetry operators into different "classes"

- Loosely speaking, symmetry operators within the same class have similar actions
- Symmetry operators that give essentially the same operation physically but differ in labeling belong in the same class

Symmetry operations in the same class are operations that can be interchanged if the coordinate system is transformed into an indistinguishable configuration

$$
\widehat{ \clubsuit} \xRightarrow[\text{transformed to equivalent configuration}]{\text{Coordinate system}}\widehat{\spadesuit}
$$

- In other words, these symmetry operations only differ in the basis chosen
- We can therefore interpret these operators as the same operator expressed in different but equivalent basis
- It is then quite obvious that we can relate the two operators using a similarity transformation

$$
\widehat{ \clubsuit}=\widehat{X}^{-1} \ \widehat{\spadesuit} \ \widehat{X}
$$

- The change of basis matrix, $\widehat{X}$, must transform the coordinate system into an equivalent configuration, which means $\widehat{X}$ can be any symmetry operator of the group

We can define symmetry operations as being in the same class mathematically

- Two symmetry operators belong to the same class if

$$
\widehat{\clubsuit}\ \ \ =\overbrace{\widehat{X}^{-1}}^{\tiny\begin{matrix}\text{Inverse of} \\ \text{Symmetry operator} \\ \text{in the group}\end{matrix}} \widehat{\spadesuit} \underbrace{\widehat{X}}_{\tiny\begin{matrix}\text{Arbitrary}\\ \text{Symmetry operator} \\ \text{in the group}\end{matrix}}
$$

- Symmetry operators that fulfill this requirement are called conjugate operators

Symmetry operators of the same class have certain properties

- If $\widehat{ \clubsuit}$ ‎ and ‎ $\widehat{\spadesuit}$ are in the same class, there must exist two equalities: $\scriptsize\boxed{\widehat{ \clubsuit}=\widehat{X}^{-1} \ \widehat{\spadesuit} \ \widehat{X}}$ and $\scriptsize\boxed{\widehat{ \spadesuit}=\widehat{X} \ \widehat{\clubsuit} \ \widehat{X}^{-1}}$, where $\widehat{X}^{-1}$ is also in the group
- If $\widehat{\heartsuit}$ and $\widehat{\diamondsuit}$ are both conjugate to $\widehat{\clubsuit}$ , then $\widehat{\heartsuit}$ and $\widehat{\diamondsuit}$ are conjugate to each other
- All mutually conjugate elements form a class
- Each element must belong to a class and one class only

## Representation for Groups

While the multiplication table of a group contains a lot of useful information, it is often quite inconvenient to work with these abstract symmetry operations

- When doing maths, we want to work with things that can be computed
- We therefore wish to develop representations for these abstract groups so that we can perform computation more easily

Any set of elements which combine according to the multiplication table is said to form a representation of the group

- The elements in the representation can combine themselves in a manner parallel to the way in which the symmetry operators in the group combine

### Matrix Representation of Groups

We have established that symmetry operators are a special kind of unitary operator, which can be represented by unitary matrices

- Symmetry operations results in an indistinguishable configuration, so the transformation must preserve the dimension
- Hence, symmetry operators can be represented by square unitary matrices

A set of unitary matrices that multiply together in the same manner as a group multiplication table can be a representation of that group

- Suppose $\widehat{\clubsuit}$ , $\widehat{\spadesuit}$ and $\widehat{\heartsuit}$ are members of a group, then their corresponding matrix representations are denoted by $\Gamma(\widehat{\clubsuit})$ , $\Gamma(\widehat{\spadesuit})$ and $\Gamma(\widehat{\heartsuit})$ respectively
- If the product of $\widehat{\clubsuit}$ and $\widehat{\spadesuit}$ gives $\widehat{\heartsuit}$, then the matrix multiplication between $\Gamma(\widehat{\clubsuit})$ and $\Gamma(\widehat{\spadesuit})$ must also give $\Gamma(\widehat{\heartsuit})$

$$
\boxed{\widehat{\clubsuit}\ \ \widehat{\spadesuit}=\widehat{\heartsuit}} \\[0.9em] \Updownarrow \\[0.9em] \boxed{\Gamma(\widehat{\clubsuit}) \ \Gamma(\widehat{\spadesuit})=\Gamma(\widehat{\heartsuit})}
$$

- In general, we can always create a multiplication table using the matrix representations that are parallel to the multiplication table of the symmetry operators
  
  ![group_theory_2.png|440](/images/notes/group-theory/group_theory_2.png)

### Reducible and Irreducible Representations

Before we go any further, we shall look at what a block-diagonal matrix is telling us

![group_theory_4.png|550](/images/notes/group-theory/group_theory_4.png)

- Each column of the matrix indicates the transformed basis expressed in the original basis, while each row represents the component of the transformed basis in the original basis
  
  ![group_theory_5.png|550](/images/notes/group-theory/group_theory_5.png)
- We can see that the transformed basis only have non-zero components in basis within the same block
  
  ![group_theory_6.png|550](/images/notes/group-theory/group_theory_6.png)
- In practice, this means that basis that are in the same block couple to each other and transform together, while basis in different blocks transform independently
  
  ![group_theory_7.png|550](/images/notes/group-theory/group_theory_7.png)
- We can therefore break down the transformation of any arbitrary vector into a sum of transformation
  
  ![group_theory_8.png|700](/images/notes/group-theory/group_theory_8.png)
- We are effectively just breaking down the matrix and vectors into smaller matrices and vectors of lower dimensions
  
  ![group_theory_9.png|550](/images/notes/group-theory/group_theory_9.png)
- $\oplus$ is an operation called the direct sum. The direct sum of two subspaces $\mathbb{V}_{A}$ and $\mathbb{V}_{B}$ of a vector space is another subspace whose elements can be written uniquely as sums of one vector of $\mathbb{V}_{A}$ and one vector of $\mathbb{V}_{B}$ ‎

$$
\mathbb{V}_{A}\oplus\mathbb{V}_{B}=\mathbb{V}_{C} \\[0.9em] \Downarrow \\[0.9em] \underbrace{\ket{a}}_{\in\mathbb{V}_{A}}\oplus\underbrace{\ket{b}}_{\in\mathbb{V}_{B}}=\underbrace{\ket{c}}_{\in\mathbb{V}_{C}}
$$

- In other words, we can break down the vector space into different subspaces according to how the matrices are block diagonalized

Using the above property, we can reduce the redundant information carried by matrices in a representation

- Let us consider a representation, $\Gamma$ , where all of the matrices are in the same block-diagonal form
  
  ![group_theory_3.png|740](/images/notes/group-theory/group_theory_3.png)
- We know that multiplication between block-diagonal matrices of the same form can be achieved by multiplying each blocks separately

![group_theory_10.png|550](/images/notes/group-theory/group_theory_10.png)

- The above representation effectively decomposes into multiple separate representations of different dimensions

The significance of representation is that the set of elements in the representations conveys the relationship of the symmetry operators in a group

- Although the block matrices do not correspond to linear transformations of the symmetry operations, the multiplication-relations between them are parallel to that of the symmetry operators in the group, and so they too can be valid representations of the group

There are two types of representations, reducible and irreducible

- A representation is called reducible if it is possible to find a similarity transformation matrix which is able to convert all the matrices in the representation such that the resulting matrices can be blocked into smaller matrices
- If it is not possible to find a similarity transformation which will reduce all of the matrices of a given representation in the above manner, then the representation is said to be irreducible

We can keep reducing the dimension of a representation until we reach the irreducible representations. This means that all reducible representations can be "constructed" from the irreducible representations

- We can always find a basis such that the matrix corresponding to the reducible representation is cast in a block diagonal form, where the non-zero diagonal blocks being matrices of irreducible representations

$$
\Gamma^{\tiny\text{reducible}}(\widehat{Sym})=\begin{bmatrix}
\Gamma_{\tiny☆}^{\tiny\text{irrep}}(\widehat{Sym})&&&\Large0\\
&\!\!\Gamma_{\tiny★}^{\tiny\text{irrep}}(\widehat{Sym})\\
&&\Gamma_{✡}^{\tiny\text{irrep}}(\widehat{Sym})\\
\Large0&&&\Gamma_{✬}^{\tiny\text{irrep}}(\widehat{Sym})\\&&&&\ddots
\end{bmatrix}
$$

- We can denote it as a direct sum, $\oplus$, where $n$ is the number of times each irreducible block matrix appears in the reducible matrix

$$
\Gamma^{\tiny\text{reducible}}(\widehat{Sym})=n_{\tiny☆}\Gamma_{\tiny☆}^{\tiny\text{irrep}}(\widehat{Sym})\ \oplus \ n_{\tiny★}\Gamma_{\tiny★}^{\tiny\text{irrep}}(\widehat{Sym})\ \oplus \ n_{✡}\Gamma_{✡}^{\tiny\text{irrep}}(\widehat{Sym})\ \oplus \ n_{✬}\Gamma_{✬}^{\tiny\text{irrep}}(\widehat{Sym})\ \oplus \ \cdots
$$

- Since all the matrices in the representation has the same form, we can write the entire representation as a direct sum of irreducible representations

$$
\Gamma^{\tiny\text{reducible}}=n_{\tiny☆}\Gamma_{\tiny☆}^{\tiny\text{irrep}}\ \oplus \ n_{\tiny★}\Gamma_{\tiny★}^{\tiny\text{irrep}}\ \oplus \ n_{✡}\Gamma_{✡}^{\tiny\text{irrep}}\ \oplus \ n_{✬}\Gamma_{✬}^{\tiny\text{irrep}}\ \oplus \ \cdots
$$

- In general, we can write down the relation between the reducible representations and irreducible representations as such

$$
\Gamma^{\tiny\text{reducible}}=\sum\limits_{\oplus , v}n_v\Gamma_{v}^{\tiny\text{irrep}}
$$

### Representation Table

Suppose we are able to extract all the irreducible representation of a group, what we can do is to list all of them out

![group_theory_11.png|450](/images/notes/group-theory/group_theory_11.png)

- Since the block matrices can have different dimensions, so too can the irreducible representations

![group_theory_12.png|450](/images/notes/group-theory/group_theory_12.png)

- In every group, there must exist a one-dimensional trivial irreducible representation, $\Gamma_{1}^{\tiny\text{irrep}}$ , where the effect of all symmetry operations on the corresponding one-dimensional subspace is to do nothing

Recall that each irreducible representation tells us how the vectors in the corresponding subspace transforms

- We can then know what effect each symmetry operator has on any subspace and the vectors within it
- We can therefore interpret each irreducible representation as the symmetry label of a particular subspace

The dimension of an irreducible representation tells us the dimension of the subspace it is acting on

- Alternatively, we can say that the dimension of an irreducible representation is the maximum number of linearly independent vectors the corresponding subspace can contain

## Character

We are interested in how much of a basis vector is retained after a transformation

$$
\begin{bmatrix}:\\0\\0\\1\\0\\0\\:\end{bmatrix}\xRightarrow[]{\text{transformation}}\begin{bmatrix}:\\ \bigtriangleup\\ \Box \\\Large\star\\\Large\circ\\\Diamond\\:\end{bmatrix}
$$

- To see how much of the original basis is retained, we can break down the transformed basis vector into a vector sum of a scaled basis vector and a vector that is not of interest

$$
\begin{bmatrix}:\\ \bigtriangleup\\ \Box \\\Large\star\\\Large\circ\\\Diamond\\:\end{bmatrix}=\ \ \ \ \LARGE\star\normalsize \underbrace{\begin{bmatrix}:\\0\\0\\1\\0\\0\\:\end{bmatrix}}_{\footnotesize\begin{matrix}\text{Original}\\\text{Basis Vector}\end{matrix}} + \underbrace{\begin{bmatrix}:\\ \bigtriangleup\\ \Box \\0\\\Large\circ\\\Diamond\\:\end{bmatrix}}_{\footnotesize\begin{matrix}\text{Unrelated}\\\text{Vector}\end{matrix}}
$$

- The scalar, $\large\star$ , is the "amount" of retained basis vector

We can keep track of how much of each of the basis vector is retained after a transformation

$$
\begin{bmatrix}\begin{bmatrix}1\\0\\0\\:\end{bmatrix}&\begin{bmatrix}0\\1\\0\\:\end{bmatrix}&\begin{bmatrix}0\\0\\1\\:\end{bmatrix}&\cdots\end{bmatrix}\xRightarrow[]{\text{transformation}}\begin{bmatrix}\begin{bmatrix}a_{11}\\a_{21}\\a_{31}\\:\end{bmatrix}&\begin{bmatrix}a_{12}\\a_{22}\\a_{32}\\:\end{bmatrix}&\begin{bmatrix}a_{13}\\a_{23}\\a_{33}\\:\end{bmatrix}&\cdots\end{bmatrix}
$$

- Using the previous result, we know that the diagonal terms $\{ \ a_{11}\ , \ a_{22}\ , \ a_{33} \ , \cdots \ , a_{nn} \ \}$ is the "amount" of retained basis vector, while the off-diagonal entries give additional information on exactly how to build the new vector from the old
- To see how many of the original basis vectors are retained after the transformation, we simply have to sum up the diagonal terms. We refer to the "amount" of preserved basis vector as the character of the transformation, $\chi$

$$
\chi(\widehat{A})=\sum\limits_{i}^{n}{a_{ii}}
$$

- In other words, the character of a matrix is given by the sum of its diagonal value

The consequence of adopting such a definition as the character of a square matrix is that the trace of the product of two matrices is equal to the trace of the product in which order is swapped

- This is quite obvious if we consider the rules of matrix-multiplication

$$
\chi(\widehat{A}\widehat{B})=\sum\limits_{i}^{n}{\left[\sum\limits_{j}^{n}{a_{ij}b_{ji}}\right]}
$$

- We can then swap the order of summation

$$
\chi(\widehat{A}\widehat{B})=\sum\limits_{j}^{n}{\left[\sum\limits_{i}^{n}{b_{ji}a_{ij}}\right]}
$$

- The result is nothing but the character of the product of the two matrices multiplied in the other direction

$$
\chi(\widehat{A}\widehat{B})=\chi(\widehat{B}\widehat{A})
$$

The character of a transformation is basis-independent

- We can change the basis of a transformation using the similarity transformation

$$
\because \widehat{\clubsuit}\xRightarrow[\text{Transformation}]{\text{Similarity }}\widehat{\spadesuit} \ \ \ \ \ \ \ \therefore \widehat{ \clubsuit}=\widehat{X}^{-1} \ \widehat{\spadesuit} \ \widehat{X}
$$

- The character of $\scriptsize\widehat{X}^{-1} \ \widehat{\spadesuit} \ \widehat{X}$ is given by

$$
\chi(\widehat{X}^{-1} \ \widehat{\spadesuit} \ \widehat{X})
$$

- Since $\chi(\widehat{A}\widehat{B})=\chi(\widehat{B}\widehat{A})$, we can move $\widehat{X}$ from the back to the front

$$
\chi(\widehat{X}^{-1} \ \widehat{\spadesuit} \ \widehat{X})=\chi(\widehat{X}\widehat{X}^{-1}\widehat{\spadesuit})
$$

- The product of an operator and its inverse is just the identity, so we can conclude

$$
\chi(\widehat{X}^{-1} \ \widehat{\spadesuit} \ \widehat{X})=\chi(\widehat{\spadesuit})
$$

- The implication of this is that symmetry operators of the same class must have the same character. However, two symmetry operators are not necessarily in the same class just because they share the same character

We are interested in knowing what the characters of the symmetry operators of a point group are

- It does not really make sense to talk about the character of a symmetry operator

$$
\cancel{\chi(\widehat{\Omega})}
$$

- It makes more sense to talk about the character of the matrix representation of the symmetry operator

$$
\underbrace{\chi\Big(\Gamma_i(\widehat{\Omega})\Big)}_{\text{Character of } \widehat{\Omega} \text{ in the } i^{th} \text{ representation}}
$$

- To save time writing, we usually just denote it as

$$
\chi_i(\widehat{\Omega})\equiv\chi\Big(\Gamma_i(\widehat{\Omega})\Big)
$$

### Character Table

It turns out that for almost all applications of group theory, we do not need the matrices, only their characters

- We can set up a table where each row is an irreducible representation, each column is a symmetry operator (or a class of them), and each entry is the corresponding character

- We can therefore construct a character table

## The Great Orthogonality Theorem

### Schur's Lemma

The theorem rests on a fact about irreducible representations known as Schur's lemma, which comes in two parts

1. If a matrix commutes with every matrix of an irreducible representation, it must be a multiple of the identity

$$
\widehat{M}\,\Gamma_i(\widehat{\tiny\text{operator}})=\Gamma_i(\widehat{\tiny\text{operator}})\,\widehat{M}\ \ \text{for every operator} \ \ \ \ \implies \ \ \ \ \widehat{M}=c\,\widehat{I}
$$

2. If a matrix links two different irreducible representations in the same way, it must be the zero matrix

$$
\widehat{M}\,\Gamma_i(\widehat{\tiny\text{operator}})=\Gamma_j(\widehat{\tiny\text{operator}})\,\widehat{M}\ \ \text{for every operator, with } i\neq j \ \ \ \ \implies \ \ \ \ \widehat{M}=0
$$

The first part follows from what we learned about [commuting operators](/notes/abstract-vector-space/#commuting-operators)

- A matrix that commutes with every $\Gamma_i(\widehat{\tiny\text{operator}})$ leaves each of its own eigenspaces invariant under the whole representation
- An irreducible representation has no invariant subspace apart from the zero vector and the whole space, so $\widehat{M}$ can only have one eigenspace, which fills the whole space
- A matrix whose eigenspace is the whole space only scales vectors, so it is a multiple of the identity

### Statement of the Theorem

Applying Schur's lemma to cleverly chosen matrices shows that the entries of irreducible representations (taken to be unitary) obey

$$
\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{\Big[\Gamma_i(\widehat{\tiny\text{operator}})_{mn}\Big]^*\Gamma_j(\widehat{\tiny\text{operator}})_{m'n'}}=\frac{h}{d_i}\,\delta_{ij}\,\delta_{mm'}\,\delta_{nn'}
$$

- $h$ is the order of the group and $d_i$ is the dimension of the $i^{th}$ irreducible representation
- Collect the $(m,n)$ entry of a representation's matrix for every operator in the group into one $h$-dimensional vector. The theorem says that such vectors are orthogonal whenever they come from different irreducible representations or from different positions in the matrix, and that each has squared length $\frac{h}{d_i}$

### Orthogonality and Norm of Characters

Since we mostly need characters, we would like a version of the theorem that only involves characters

- We can collect the characters of a representation into a vector with one entry per symmetry operator

$$
\ket{ \ \chi(\Gamma_i)\ }=\begin{bmatrix}\chi_{i}(\widehat{I})\\\\\chi_{i}(\widehat{\spadesuit})\\\\\chi_{i}(\widehat{\heartsuit})\\\\\chi_{i}(\widehat{\clubsuit})\\\\\chi_{i}(\widehat{\diamondsuit})\\\Large:\end{bmatrix}
$$

- The inner product of two such vectors is then

$$
\footnotesize\braket{ \ \chi(\Gamma_j)\ | \ \chi(\Gamma_i)\ }=[\chi_{j}(\widehat{I})]^*[\chi_{i}(\widehat{I})]+[\chi_{j}(\widehat{\spadesuit})]^*[\chi_{i}(\widehat{\spadesuit})]+[\chi_{j}(\widehat{\heartsuit})]^*[\chi_{i}(\widehat{\heartsuit})]+[\chi_{j}(\widehat{\clubsuit})]^*[\chi_{i}(\widehat{\clubsuit})]+[\chi_{j}(\widehat{\diamondsuit})]^*[\chi_{i}(\widehat{\diamondsuit})]+\cdots
$$

- This can be written more compactly as a sum over all $h$ operators of the group

$$
\braket{ \ \chi(\Gamma_j)\ | \ \chi(\Gamma_i)\ }=\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{j}(\widehat{\tiny\text{operator}})]^*[\chi_{i}(\widehat{\tiny\text{operator}})]}
$$

- Operators in the same class share the same character, so we can group the terms by class, where $n_{\text{class}}$ is the number of operators in each class

$$
\braket{ \ \chi(\Gamma_j)\ | \ \chi(\Gamma_i)\ }=\sum\limits_{\text{Class}}^{\tiny\begin{matrix}\text{number of}\\ \text{classes}\end{matrix}}{n_{\text{class}}\times[\chi_{j}(\text{Class})]^*[\chi_{i}(\text{Class})]}
$$

The Great Orthogonality Theorem tells us the value of this inner product

- Set $m=n$ and $m'=n'$ in the theorem and sum over $n$ and $n'$. The left side becomes a sum of diagonal entries, which is exactly a product of characters

$$
\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{i}(\widehat{\tiny\text{operator}})]^*[\chi_{j}(\widehat{\tiny\text{operator}})]}=\sum\limits_{n}\sum\limits_{n'}{\frac{h}{d_i}\,\delta_{ij}\,\delta_{nn'}}=\frac{h}{d_i}\,\delta_{ij}\,d_i=h\,\delta_{ij}
$$

- Each character vector therefore has a length of $\sqrt{h}$

$$
\sqrt{\braket{ \ \chi(\Gamma_i)\ | \ \chi(\Gamma_i)\ }}=\sqrt{h}
$$

- Character vectors of different irreducible representations are orthogonal

$$
\underbrace{\braket{ \ \chi(\Gamma_i)\ | \ \chi(\Gamma_j)\ }}_{i≠j}=0
$$

- In general, these two properties can be summarized as

$$
\braket{ \ \chi(\Gamma_j)\ | \ \chi(\Gamma_i)\ }=h\ \delta_{ij}
$$

$$
\sum\limits_{\text{Class}}^{\tiny\begin{matrix}\text{number of}\\ \text{classes}\end{matrix}}{n_{\text{class}}\times[\chi_{j}(\text{Class})]^*[\chi_{i}(\text{Class})]}=h\ \delta_{ij}
$$

### Consequences of the Orthogonality Theorem

The number of irreducible representation is equal to the number of conjugacy classes

- Consider the inner product of two character row vectors

$$
\sum\limits_{\text{Class}}^{\tiny\begin{matrix}\text{number of}\\ \text{classes}\end{matrix}}{n_{\text{class}}\times[\chi_{j}(\text{Class})]^*[\chi_{i}(\text{Class})]}=h\ \delta_{ij}
$$

- The equation implies we can form an abstract vector with one entry per class, weighted by the square root of the class size, and these vectors are orthogonal to each other

$$
\begin{bmatrix}\sqrt{n_1}\times\chi_{i}(\text{Class 1})\\\\ \sqrt{n_2}\times \chi_{i}(\text{Class 2})\\\\ \sqrt{n_3}\times \chi_{i}(\text{Class 3})\\\\ \sqrt{n_4}\times \chi_{i}(\text{Class 4})\\\\\Large:\end{bmatrix}
$$

- The dimension of such a vector is equal to the number of classes in the group, which means these vectors inhabit a vector space whose dimension equals the number of classes in the group
- An $n$-dimensional vector space can hold at most $n$ linearly independent, let alone orthogonal, vectors
- Since each irreducible representation gives one of these vectors, there can be no more irreducible representations than there are classes
- A similar argument applied to the columns of the character table shows that there can be no fewer either, so the two numbers are equal

$$
\text{Number of Classes}=\text{Number of Irreducible Representations}
$$

The sum of the squares of the dimensions of the irreducible representations of a group is equal to the order of the group

- $d_i$ is the dimension of the matrix in the $i^{th}$ representation

$$
\sum\limits_{i=1}^{N}{d_{i}^2}=h
$$

- The character of the identity operator in an $n$-dimensional representation is always $n$, so the dimension of a representation is adequately given by the character of the identity operator in said representation

$$
\sum\limits_{i=1}^{N}{\Big[\chi_i\big(\widehat{I}\big)\Big]^2}=h
$$

We can determine the number of times each irreducible representation appears in a reducible representation

- Recall that all reducible representations can always be written as a block-diagonalized matrix via a similarity transformation, and the character of a transformation is basis-independent

$$
\Gamma_{k}^{\text{red}}(\widehat{\tiny\text{operator}})=\begin{bmatrix}
\Gamma_{\tiny☆}^{\text{irrep}}(\widehat{\tiny\text{operator}})&&&\Large0\\
&\!\!\Gamma_{\tiny★}^{\text{irrep}}(\widehat{\tiny\text{operator}})\\
&&\Gamma_{✡}^{\text{irrep}}(\widehat{\tiny\text{operator}})\\
\Large0&&&\Gamma_{✬}^{\text{irrep}}(\widehat{\tiny\text{operator}})\\&&&&\ddots
\end{bmatrix}
$$

- Since the character is just a diagonal sum, the character of block-diagonal matrices is just the sum of the character of each block matrices

$$
\chi_k^{\tiny\text{reducible}}(\widehat{\tiny\text{operator}})=\chi_{\tiny☆}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})+\chi_{\tiny★}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})+\chi_{\tiny✡}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})+\chi_{\tiny✬}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})+\cdots
$$

- Since some irreducible representations can appear more than once, we shall rewrite it as such, where $n_i$ is the number of times the ith irreducible representation appears in the decomposition

$$
\chi_k^{\tiny\text{reducible}}(\widehat{\tiny\text{operator}})=\sum\limits_i{n_i \ \chi_{i}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})}
$$

- In order to make use of the orthogonality of row vectors, we shall multiply both sides by $[\chi_{j}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})]^*$ and sum both sides over $\widehat{\tiny\text{operator}}$

$$
\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{j}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})]^*[\chi_k^{\tiny\text{reducible}}(\widehat{\tiny\text{operator}})]}=\sum\limits_i{n_i \underbrace{\left[\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{j}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})]^*}[\chi_{i}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})]\right]}_{\braket{ \ \chi(\Gamma_j)\ | \ \chi(\Gamma_i)\ }}}
$$

- The orthogonality theorem allows us to rewrite the summation on the right in terms of the Kronecker delta

$$
\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{j}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})]^*[\chi_k^{\tiny\text{reducible}}(\widehat{\tiny\text{operator}})]}=\sum\limits_i{n_i h \delta_{ij}}
$$

- Hence, the only term that survives in the right side is the term with i = j

$$
\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{j}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})]^*[\chi_k^{\tiny\text{reducible}}(\widehat{\tiny\text{operator}})]}=n_j h
$$

- A simple algebraic rearrangement reveals that the number of times the jth irreducible representation appears in the kth reducible representation is given by the expression

$$
n_j=\frac{1}{h}\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{j}^{\tiny\text{irrep}}(\widehat{\tiny\text{operator}})]^*[\chi_k^{\tiny\text{reducible}}(\widehat{\tiny\text{operator}})]}
$$

Except for the first irreducible representation, the sum of all characters of irreducible representation must be zero

- We can take the inner product with the first irreducible representation

$$
\braket{ \ \chi(\Gamma_1)\ | \ \chi(\Gamma_i)\ }=\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{1}(\widehat{\tiny\text{operator}})]^*[\chi_{i}(\widehat{\tiny\text{operator}})]}=h\delta_{1i}
$$

- Since we are only interested in $i\neq1$, $\delta_{1i}$ is always zero for our purpose

$$
\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{[\chi_{1}(\widehat{\tiny\text{operator}})]^*[\chi_{i}(\widehat{\tiny\text{operator}})]}=0
$$

- All point groups must have a totally symmetric representation and all character in that representation must be 1

$$
\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{1\times[\chi_{i}(\widehat{\tiny\text{operator}})]}=0\\[0.9em] \Downarrow \\[0.9em] \sum\limits_{\widehat{\tiny\text{operator}}}^{h}{\chi_{i}(\widehat{\tiny\text{operator}})}=0
$$

- Alternatively, we can express this in terms of classes

$$
\sum\limits_{\text{Class}}^{\tiny\begin{matrix}\text{number of}\\ \text{classes}\end{matrix}}{n_{\text{class}}[\chi_{i}(\text{Class})]}=0
$$

## Vanishing Integral

### Direct Product

The product of character of two representations will always yield the character of another representation

$$
\chi_a(\widehat{\tiny\text{operator}})\chi_b(\widehat{\tiny\text{operator}})=\chi_c(\widehat{\tiny\text{operator}})
$$

- In general, we can produce an entire representation (an entire row in the character table) using the direct product

$$
\chi(\Gamma_a)\chi(\Gamma_b)=\chi(\Gamma_c)
$$

By Maschke's Theorem, every direct product of representations is decomposable into a direct sum of irreducible representations

$$
\Gamma_a\otimes\Gamma_b=\Gamma_x\oplus\Gamma_y
$$

Consider an integral

$$
\int{f_a(x)f_b(x)dx}
$$

- The value of the integral is zero unless the integrand, $f_a(x)f_b(x)$, has a part that is invariant under all operations of the symmetry group
- In terms of representations, if $f_a$ and $f_b$ transform as $\Gamma_a$ and $\Gamma_b$, the integral can only be non-zero if $\Gamma_a\otimes\Gamma_b$ contains the totally symmetric representation $\Gamma_1$
- We can check this with the reduction formula: the integral vanishes whenever $n_1=\frac{1}{h}\sum\limits_{\widehat{\tiny\text{operator}}}^{h}{\chi_a(\widehat{\tiny\text{operator}})\chi_b(\widehat{\tiny\text{operator}})}=0$

---
title: Row Vectors and Dot Product
level: 1
order: 3
prerequisites: [origin-of-matrices]
---

## Row Vectors

So far a matrix has been an array of column vectors, with each column recording where one basis vector lands. Rows have only appeared as a count, the number of output dimensions. This section gives rows a meaning of their own.

Take the shape rule to its extreme: $n$ input dimensions and $1$ output dimension

$$
\begin{bmatrix}
\Omega_1 & \Omega_2 & \Omega_3 & \cdots & \Omega_n
\end{bmatrix}
$$

- The matrix has $n$ columns, one per input basis vector
- The matrix has $1$ row, because the output space has a single dimension

The output space is a number line, so the transformation collapses the entire input space onto a line

![row-and-dot-1.svg|500](/images/notes/row-and-dot/row-and-dot-1.svg)

The columns still record where the basis vectors land. On a number line, a landing place is a single number, so each column is a column vector with just one entry. Written side by side, these one-entry columns form a row vector

A row vector is not a new kind of object. It is simply the smallest possible matrix and corresponds to transformations that turn vectors into a numbers. As such, they still uses the matrix-vector multiplication we already have

$$
\begin{bmatrix} \Omega_1 & \Omega_2 & \cdots & \Omega_n \end{bmatrix}
\begin{bmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{bmatrix}
= v_1 \Omega_1 + v_2 \Omega_2 + \cdots + v_n \Omega_n
$$

### Collapsing Space is Projection

There is a second way to collapse a space onto a number line

![row-and-dot-2.svg|500](/images/notes/row-and-dot/row-and-dot-2.svg)

1. Lay the number line inside the input space, passing through the origin. This is the line the space will collapse onto
2. Shine light onto the line from directly above it, so the light travels perpendicular to the line. Every point casts a shadow onto the line. Its shadow lands where a perpendicular from the point meets the line
3. Read off the number where each shadow falls. That number is where the point lands

All the points that differ only by a vector perpendicular to the number line cast their shadow on the same spot, so they all get the same reading. Each such set of points is a flat slice of the input space at right angles to the number line, and a row vector collapses each slice to a single number

![row-and-dot-3.svg|500](/images/notes/row-and-dot/row-and-dot-3.svg)

Projection is a linear transformation, because shadows add and scale along with their vectors

![row-and-dot-4.svg|500](/images/notes/row-and-dot/row-and-dot-4.svg)

- The shadow of $\vec{v}+\vec{w}$ is the shadow of $\vec{v}$ plus the shadow of $\vec{w}$
- Stretching a vector stretches its shadow by the same factor

So projecting onto a number line is itself a row vector, and its entries are the readings of the basis vectors' shadows

To find those entries, lay the line along an arrow $\vec{u}$ of length $1$, with coordinates $u_1, u_2, \cdots, u_n$

- The shadow of $\vec{u}$ on the $k$-th axis is $u_k$, because that is what a coordinate is
- The shadow of one arrow of length $1$ on another depends only on the angle between them, so the shadow of the $k$-th basis vector on $\vec{u}$ is also $u_k$

![row-and-dot-4.svg|500](/images/notes/row-and-dot/row-and-dot-4.svg)

So projecting onto an arrow of length $1$ is the row vector built from that arrow's own coordinates

$$
\begin{bmatrix} u_1 & u_2 & \cdots & u_n \end{bmatrix}\vec{v} = \text{length of the shadow of } \vec{v} \text{ on } \vec{u}
$$

#### Reaching Every Row Vector

Scaling and adding basis vectors let us reach every vector. Can projection reach every row vector in the same way?

Not on its own. Projection only produces rows built from arrows of length $1$, that is, rows whose entries satisfy $u_1^2 + u_2^2 + \cdots + u_n^2 = 1$. A row such as $\begin{bmatrix} 2u_1 & 2u_2 & \cdots & 2u_n \end{bmatrix}$ collapses space onto the same line in the same way, but every reading comes out doubled. No projection does that

Two ingredients are enough to reach every row vector

1. **A direction:** an arrow of length $1$ that picks the number line and projects onto it
2. **A scale:** a number that stretches every reading by the same factor

Any row vector splits into these two. Write the arrow built from its entries as its length times an arrow of length $1$

$$
\vec{\Omega} = \begin{bmatrix} \Omega_1 \\ \Omega_2 \\ \vdots \\ \Omega_n \end{bmatrix} = |\vec{\Omega}|\,\vec{u}
\qquad
|\vec{\Omega}| = \sqrt{\Omega_1^2 + \Omega_2^2 + \cdots + \Omega_n^2}
$$

Then the row is the row of $\vec{u}$ stretched by $|\vec{\Omega}|$. Stretching a row stretches every output, as you can see from $v_1\Omega_1 + v_2\Omega_2 + \cdots + v_n\Omega_n$. So applying the row means

1. Project $\vec{v}$ onto the line along $\vec{\Omega}$ and measure its shadow (negative when the shadow falls behind the origin)
2. Stretch the reading by $|\vec{\Omega}|$

![row-and-dot-5.svg|500](/images/notes/row-and-dot/row-and-dot-5.svg)

The arrow $\vec{\Omega}$ carries both ingredients: its direction picks the number line, and its length picks the stretch. Its entries are exactly the entries of the row, so a row vector is an arrow laid on its side

#### The Dot Product

Each reading is the length of $\vec{\Omega}$ times the length of the shadow of $\vec{v}$ on it. We call this the **dot product** of $\vec{\Omega}$ and $\vec{v}$

$$
\boxed{
\vec{\Omega}\cdot\vec{v}
= \begin{bmatrix} \Omega_1 & \Omega_2 & \cdots & \Omega_n \end{bmatrix}\vec{v}
= \Omega_1 v_1 + \Omega_2 v_2 + \cdots + \Omega_n v_n
= |\vec{\Omega}| \times \left(\text{length of the shadow of } \vec{v} \text{ on } \vec{\Omega}\right)
}
$$

- The dot product is negative when the shadow falls behind the origin
- The dot product is zero exactly when $\vec{v}$ is perpendicular to $\vec{\Omega}$, since then the shadow is a single point at the origin
- This picture relies on an orthonormal basis, our default. The shadow of the $k$-th basis vector reads $u_k$ only because the axes are perpendicular and each basis vector has length $1$











### Collapsing Space is Projection








There is a second way to collapse a space onto a number line

![row-and-dot-2.svg|500](/images/notes/row-and-dot/row-and-dot-2.svg)

1. Lay the number line inside the input space, passing through the origin. This is the line the space will collapse onto
2. Shine light onto the line from directly above it, so the light travels perpendicular to the line. Every point casts a shadow onto the line. Its shadow lands where a perpendicular from the point meets the line
3. Read off the number where each shadow falls. That number is where the point lands

All the points that differ only by a vector perpendicular to the number line cast their shadow on the same spot, so they all get the same reading. Each such set of points is a flat slice of the input space at right angles to the number line, and a row vector collapses each slice to a single number.

![row-and-dot-3.svg|500](/images/notes/row-and-dot/row-and-dot-3.svg)

Which direction should the line point in? Projection is a linear transformation onto a number line, since shadows add and scale along with their vectors. So it is a row vector, and its entries are the readings of the basis vectors' shadows

Lay the line along an arrow of unit length $\hat{u}$, with coordinates $u_1, u_2, \cdots, u_n$

- The shadow of $\hat{u}$ on the $k$-th axis is its coordinate $u_k$
- The shadow of one unit arrow on another depends only on the angle between them, so the shadow of the $k$-th basis vector on $\hat{u}$ is also $u_k$

So projecting onto a unit arrow is exactly the row vector built from that arrow's coordinates

$$
\begin{bmatrix} u_1 & u_2 & \cdots & u_n \end{bmatrix}\vec{v} = \text{length of the shadow of } \vec{v} \text{ on } \hat{u}
$$

A general row vector need not have length $1$. Write the arrow built from its entries as a length times a unit arrow

$$
\vec{\Omega} = \begin{bmatrix} \Omega_1 \\ \Omega_2 \\ \vdots \\ \Omega_n \end{bmatrix} = |\vec{\Omega}|\,\hat{u}
$$

Then the row is the unit row stretched by $|\vec{\Omega}|$, and since stretching a row stretches every output, applying it means

1. Project $\vec{v}$ onto the line along $\vec{\Omega}$ and measure the shadow (negative when it falls behind the origin)
2. Stretch the reading by the length of $\vec{\Omega}$

This reading is the **dot product**

$$
\boxed{
\begin{bmatrix} \Omega_1 & \Omega_2 & \cdots & \Omega_n \end{bmatrix}\vec{v}
= \vec{\Omega}\cdot\vec{v}
= |\vec{\Omega}| \times \left(\text{length of the shadow of } \vec{v} \text{ on } \vec{\Omega}\right)
}
$$

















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





## Dot Product

Having introduced the two fundamental vector operations, we now proceed to explore an operation that is not fundamental, but extremely useful. This operation is called the "Dot product" and it is a vector operation that takes in two vectors and output a scalar

$$
\color{#FF0000}\overrightarrow{\text{vector}}\color{currentcolor} \ \ \bullet  \ \ \color{#1BB7EA}\overrightarrow{\text{vector}}\color{currentcolor}=\lambda
$$

Intuitively, the dot product tells us how much two vectors point in the same direction and there are two factors that will affect the value of the dot product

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

![vector-11.svg|500](/images/notes/vectors/vector-11.svg)

- When the two vectors are scalar multiples of each other and are pointing in the same direction
- When the two vectors are scalar multiples of each other and are pointing in the opposite direction
- When the two vectors are perpendicular to each other

Having established the three special cases, we can find the dot product of any two vectors by simply relating them back to those three cases

Most of the time, vectors are not completely aligned or perpendicular to each other. In these situations, we can split one of the vector into a sum of two vectors, where one of the vector is aligned with the vector we are dotting, and the other vector is perpendicular to the vector we are dotting with. We then distribute the dot product

![vector-12.svg|500](/images/notes/vectors/vector-12.svg)

This simplifies the situation into the two of the three special cases. Since the dot product between the pairs of perpendicular vectors is zero, the overall dot product is just given by the dot product of the pairs of parallel vectors. This means that the dot product can be found by multiplying the length of one vector by the length of the projection of the other vector onto it, with a minus sign when the projection points the opposite way

<details>
<summary>In fact, given the dot product, we can find the corresponding length of the vector</summary>
  
$$
\overrightarrow{\text{vector}} \ \ \bullet  \ \ \overrightarrow{\text{vector}}
$$
Since a vector must be pointing in the same direction with itself, the dot product of the same vector amounts to squaring the length of said vector
$$
\overrightarrow{\text{vector}} \ \ \bullet  \ \ \overrightarrow{\text{vector}}=||\overrightarrow{\text{vector}}||\times||\overrightarrow{\text{vector}}||=||\overrightarrow{\text{vector}}||^2
$$
As such, the length of a vector can be defined in terms of its own dot product

---

$$
||\overrightarrow{\text{vector}}||=\sqrt{\overrightarrow{\text{vector}} \ \ \bullet  \ \ \overrightarrow{\text{vector}}}
$$

</details>

### Orthonormal Basis

Just like the previous two vector operations, we can describe the dot product mathematically by using a basis. 

<details>
<summary>$\overrightarrow{U} \ \ \bullet  \ \ \overrightarrow{W}=$</summary>

We first expand the two vectors in terms of the same basis

$$
\scriptsize(u_1 \overrightarrow{\scriptsize\text{ basis 1 }}+u_2 \overrightarrow{\scriptsize\text{ basis 2 }}+u_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ u_n \overrightarrow{\scriptsize\text{ basis n }}) \ \bullet  \ \scriptsize(w_1 \overrightarrow{\scriptsize\text{ basis 1 }}+w_2 \overrightarrow{\scriptsize\text{ basis 2 }}+w_3 \overrightarrow{\scriptsize\text{ basis 3 }}+\cdots+ w_n \overrightarrow{\scriptsize\text{ basis n }})
$$

Distributing the dot product will give us

---

$$
\scriptsize u_{1}w_{1}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{1}w_{2}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{1}w_{3}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{1}w_{n}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
\\ + \\ \scriptsize u_{2}w_{1}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{2}w_{2}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{2}w_{3}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{2}w_{n}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }}) \\ + \\ \scriptsize u_{3}w_{1}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{3}w_{2}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{3}w_{3}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{3}w_{n}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }}) \\ + \\ : \\ + \\
\scriptsize u_{n}w_{1}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{n}w_{2}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{n}w_{3}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{n}w_{n}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
$$

</details>

Our expansion complicated the situation from determining the dot product of two vectors to determining the dot product between the n basis vectors The issue with our initial attempt is that we tried to express the dot product in terms of the dot product of basis vectors, but we have no idea what the dot product between the basis vectors should be

We can improve the expansion if we choose a basis where the dot products between the basis vectors can be known without doing any calculation. Any two basis vectors in this chosen basis set must fall into one of the three special cases of dot product
  
  ![vector-13.svg|420](/images/notes/vectors/vector-13.svg)
- By definition, a basis set must be linearly independent, so no two basis vectors can be pointing in the same or opposite direction
- This leaves us with choosing a basis set where all the basis vectors are perpendicular to each other

A basis set where all the vectors are perpendicular to each other is called an orthogonal basis

- Despite having the same meaning, we usually use the word, orthogonal, instead of perpendicular in maths
- It should go without saying that the dot product between any of two different orthogonal basis vectors must be 0

$$
\underbrace{\overrightarrow{\scriptsize\text{ basis i }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis j }}}_{i≠j}=0
$$

Choosing an orthogonal basis to compute dot product will therefore greatly simplify the expansion
<details>
<summary>$\overrightarrow{U} \ \ \bullet  \ \ \overrightarrow{W}=$</summary>

$$
u_{1}w_{1}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{1}w_{2}(0)+u_{1}w_{3}(0)+\cdots+u_{1}w_{n}(0)
\\[0.9em] + \\[0.9em] u_{2}w_{1}(0)+u_{2}w_{2}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{2}w_{3}(0)+\cdots+u_{2}w_{n}(0) \\[0.9em] + \\[0.9em] u_{3}w_{1}(0)+u_{3}w_{2}(0)+u_{3}w_{3}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{3}w_{n}(0) \\[0.9em] + \\ : \\ : \\ + \\[0.9em]
u_{n}w_{1}(0)+u_{n}w_{2}(0)+u_{n}w_{3}(0)+\cdots+u_{n}w_{n}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
$$

We have effectively reduced the number of terms from $n^2$ to $n$

$$
\scriptsize u_{1}w_{1}(\overrightarrow{\scriptsize\text{ basis 1 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 1 }})+u_{2}w_{2}(\overrightarrow{\scriptsize\text{ basis 2 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 2 }})+u_{3}w_{3}(\overrightarrow{\scriptsize\text{ basis 3 }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis 3 }})+\cdots+u_{n}w_{n}(\overrightarrow{\scriptsize\text{ basis n }} \ \ \bullet  \ \ \overrightarrow{\scriptsize\text{ basis n }})
$$

Since a vector must be pointing in the same direction with itself, the dot product of the same vector amounts to squaring the length of said vector

---

$$
u_{1}w_{1}||\overrightarrow{\scriptsize\text{ basis 1 }}||^2+u_{2}w_{2}||\overrightarrow{\scriptsize\text{ basis 2 }}||^2+u_{3}w_{3}||\overrightarrow{\scriptsize\text{ basis 3 }}||^2+\cdots+u_{n}w_{n}||\overrightarrow{\scriptsize\text{ basis n }}||^2
$$

</details>

Hence, when the length of each basis is known, the dot product between the two vectors will also be known


We can be even more ambitious and choose a basis that simplifies the above expression even further by controlling the length of the basis vectors as well. To make all the $||\overrightarrow{\scriptsize\text{ basis i }}||^2$ disappear, we simply have to choose orthogonal basis vectors with a length of 1

$$
u_{1}w_{1}\times 1+u_{2}w_{2}\times 1+u_{3}w_{3}\times 1+\cdots+u_{n}w_{n}\times 1
$$

- This choice simplifies the computation to one where we simply have to add and multiply the corresponding components of the two vectors
- The basis set where all the basis vectors are not only orthogonal to each other, but also of a length of 1, is called an orthonormal basis

An orthonormal basis is far too convenient to use, so in most situations, it is the default choice of basis. Hence, whenever a vector is presented in its column form without specifying the basis, we can be quite sure that the implied basis is an orthonormal one

$$
\overrightarrow{U} \bullet \overrightarrow{W} = \begin{bmatrix} u_1 \\ u_2 \\ \vdots \\ u_n \end{bmatrix} \bullet \begin{bmatrix} w_1 \\ w_2 \\ \vdots \\ w_n \end{bmatrix} = u_{1}w_{1}+u_{2}w_{2}+\cdots+u_{n}w_{n}
$$
- In an orthonormal basis, the dot product is the sum of the products of matching components

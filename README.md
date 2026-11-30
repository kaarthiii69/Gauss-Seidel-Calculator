# ∑ Gauss-Seidel Calculator

A responsive web-based calculator that solves a system of three linear equations using the **Gauss-Seidel iterative method**.

## Features
- Solve 3 × 3 systems of linear equations
- Custom initial values, tolerance, and maximum iterations
- Strict diagonal-dominance check
- Final solution and iteration count
- Expandable iteration-by-iteration table
- Responsive dark dashboard interface

## Method
For the system

```text
a11x1 + a12x2 + a13x3 = b1
a21x1 + a22x2 + a23x3 = b2
a31x1 + a32x2 + a33x3 = b3
```

the calculator updates each variable using the newest available values:

```text
x1 = (b1 - a12*x2 - a13*x3) / a11
x2 = (b2 - a21*x1 - a23*x3) / a22
x3 = (b3 - a31*x1 - a32*x2) / a33
```

The process stops when the maximum absolute change between consecutive iterations is smaller than the selected tolerance, or when the iteration limit is reached.

## How to use
1. Enter the coefficients and constants.
2. Set initial values, tolerance, and maximum iterations.
3. Select **Calculate solution**.
4. Review the result and expand the iteration table if needed.

## Project structure
```text
gauss-seidel-calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Built with
HTML · CSS · JavaScript

## Author
**Karthik Dev R**

For educational purposes.

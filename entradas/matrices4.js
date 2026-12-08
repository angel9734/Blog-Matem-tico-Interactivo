const contenidoEntrada = `
  <h2>Introducción</h2>
  <p>
    En esta entrada juntamos todo lo anterior: calculamos la inversa de matrices de cualquier tamaño,
    resolvemos sistemas con la regla de Cramer, usamos determinantes para plantear ecuaciones
    cuadráticas y resolvemos ecuaciones donde la incógnita es una matriz.
  </p>

  <h2>Caso 1: Inversa de una matriz n×n (Gauss-Jordan)</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Se pide la inversa A<sup>-1</sup> de una matriz cuadrada de 3×3 o mayor. Solo existe si det(A) ≠ 0.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Escribe la matriz aumentada [A | I], con la identidad a la derecha.</li>
    <li>Aplica operaciones entre filas hasta que a la izquierda quede la identidad.</li>
    <li>Lo que quedó a la derecha es A<sup>-1</sup>.</li>
    <li>Si en algún momento una fila de la izquierda se llena de ceros, la matriz no tiene inversa.</li>
  </ul>

  <h3>Ejemplo: A = [1 2 3; 0 1 4; 5 6 0]</h3>
  <pre>
[ 1  2  3 | 1  0  0 ]
[ 0  1  4 | 0  1  0 ]
[ 5  6  0 | 0  0  1 ]
  </pre>
  <p>
    R₃ → R₃ − 5R₁:
  </p>
  <pre>
[ 1   2    3 |  1  0  0 ]
[ 0   1    4 |  0  1  0 ]
[ 0  -4  -15 | -5  0  1 ]
  </pre>
  <p>
    R₃ → R₃ + 4R₂:
  </p>
  <pre>
[ 1  2  3 |  1  0  0 ]
[ 0  1  4 |  0  1  0 ]
[ 0  0  1 | -5  4  1 ]
  </pre>
  <p>
    R₂ → R₂ − 4R₃ y R₁ → R₁ − 3R₃:
  </p>
  <pre>
[ 1  2  0 | 16  -12  -3 ]
[ 0  1  0 | 20  -15  -4 ]
[ 0  0  1 | -5    4   1 ]
  </pre>
  <p>
    R₁ → R₁ − 2R₂:
  </p>
  <pre>
[ 1  0  0 | -24  18   5 ]
[ 0  1  0 |  20 -15  -4 ]
[ 0  0  1 |  -5   4   1 ]
  </pre>
  <p>
    <strong>Resultado:</strong>
  </p>
  <pre>
A<sup>-1</sup> = [ -24   18   5 ]
       [  20  -15  -4 ]
       [  -5    4   1 ]
  </pre>
  <p>
    <strong>Comprobación:</strong> multiplicamos A · A<sup>-1</sup>.<br>
    Fila 1: 1(−24) + 2(20) + 3(−5) = 1, 1(18) + 2(−15) + 3(4) = 0, 1(5) + 2(−4) + 3(1) = 0.<br>
    Fila 2: 0 + 20 − 20 = 0, 0 − 15 + 16 = 1, 0 − 4 + 4 = 0.<br>
    Fila 3: 5(−24) + 6(20) = 0, 5(18) + 6(−15) = 0, 5(5) + 6(−4) = 1.<br>
    Resulta la identidad. ✔
  </p>

  <h2>Caso 2: Regla de Cramer</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Se usa en sistemas con el <strong>mismo número de ecuaciones que de incógnitas</strong>, cuando el
    determinante de los coeficientes es distinto de 0.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Calcula el determinante de la matriz de coeficientes: Δ.</li>
    <li>Para cada incógnita, reemplaza su columna por la columna de términos independientes y calcula ese determinante: Δ<sub>x</sub>, Δ<sub>y</sub>, Δ<sub>z</sub>.</li>
    <li>Cada incógnita es el cociente: x = Δ<sub>x</sub> / Δ, y = Δ<sub>y</sub> / Δ, z = Δ<sub>z</sub> / Δ.</li>
  </ul>

  <h3>Ejemplo: x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2</h3>
  <p>
    Determinante de coeficientes:
  </p>
  <pre>
Δ = | 1   1   1 |
    | 2  -1   1 |  = 1(1 − 2) − 1(−2 − 1) + 1(4 + 1) = −1 + 3 + 5 = 7
    | 1   2  -1 |
  </pre>
  <p>
    Cambiamos la columna de x por [6, 3, 2]:
  </p>
  <pre>
Δx = | 6   1   1 |
     | 3  -1   1 |  = 6(1 − 2) − 1(−3 − 2) + 1(6 + 2) = −6 + 5 + 8 = 7
     | 2   2  -1 |
  </pre>
  <p>
    Cambiamos la columna de y:
  </p>
  <pre>
Δy = | 1   6   1 |
     | 2   3   1 |  = 1(−3 − 2) − 6(−2 − 1) + 1(4 − 3) = −5 + 18 + 1 = 14
     | 1   2  -1 |
  </pre>
  <p>
    Cambiamos la columna de z:
  </p>
  <pre>
Δz = | 1   1   6 |
     | 2  -1   3 |  = 1(−2 − 6) − 1(4 − 3) + 6(4 + 1) = −8 − 1 + 30 = 21
     | 1   2   2 |
  </pre>
  <p>
    x = 7/7 = 1, y = 14/7 = 2, z = 21/7 = 3.<br>
    <strong>Resultado: x = 1, y = 2, z = 3</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> es el mismo sistema de la entrada anterior y la solución coincide con la de Gauss-Jordan. ✔
  </p>

  <h2>Caso 3: Ecuaciones cuadráticas con determinantes</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Un determinante cuyos elementos contienen una incógnita, igualado a un valor. Al desarrollar el
    determinante aparece una ecuación de segundo grado.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Desarrolla el determinante.</li>
    <li>Iguala al valor dado y pasa todo a un lado para tener una ecuación cuadrática.</li>
    <li>Resuélvela (factorizando o con la fórmula general).</li>
  </ul>

  <h3>Ejemplo 1: |x 2; 3 x+1| = 0</h3>
  <p>
    Desarrollamos: x(x + 1) − 2 · 3 = x<sup>2</sup> + x − 6 = 0.<br>
    Factorizamos: (x + 3)(x − 2) = 0.<br>
    <strong>Resultado: x = −3 o x = 2</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> con x = 2: 2 · 3 − 2 · 3 = 0. Con x = −3: (−3)(−2) − 6 = 0. ✔
  </p>

  <h3>Ejemplo 2: valores de λ para que |A − λI| = 0, con A = [2 1; 1 2]</h3>
  <p>
    A − λI = [2−λ 1; 1 2−λ]. Su determinante es (2 − λ)<sup>2</sup> − 1 = λ<sup>2</sup> − 4λ + 3.<br>
    Igualamos a 0 y factorizamos: (λ − 1)(λ − 3) = 0.<br>
    <strong>Resultado: λ = 1 o λ = 3</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> con λ = 1: la matriz es [1 1; 1 1], con determinante 1 − 1 = 0.
    Con λ = 3: la matriz es [−1 1; 1 −1], con determinante 1 − 1 = 0. ✔
  </p>

  <h2>Caso 4: Ecuaciones matriciales</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    La incógnita X es una matriz, y está multiplicada por una matriz conocida: AX = B o XA = B.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Calcula A<sup>-1</sup> (debe existir).</li>
    <li>Si es AX = B, multiplica por A<sup>-1</sup> <strong>por la izquierda</strong> en ambos lados: X = A<sup>-1</sup>B.</li>
    <li>Si es XA = B, multiplica por A<sup>-1</sup> <strong>por la derecha</strong>: X = BA<sup>-1</sup>.</li>
    <li>El orden importa, porque el producto de matrices no es conmutativo.</li>
  </ul>

  <h3>Ejemplo 1: AX = B, con A = [2 1; 3 4] y B = [2 5; 3 10]</h3>
  <p>
    Sabemos que A<sup>-1</sup> = 1/5 · [4 −1; −3 2]. Entonces X = A<sup>-1</sup>B.<br>
    Fila 1: 4·2 − 1·3 = 5 y 4·5 − 1·10 = 10.<br>
    Fila 2: −3·2 + 2·3 = 0 y −3·5 + 2·10 = 5.<br>
    Dividimos entre 5:<br>
    <strong>Resultado: X = [1 2; 0 1]</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> A · X = [2·1 + 1·0, 2·2 + 1·1; 3·1 + 4·0, 3·2 + 4·1] = [2 5; 3 10] = B. ✔
  </p>

  <h3>Ejemplo 2: XA = B, con A = [3 5; 1 2] y B = [4 7; 6 10]</h3>
  <p>
    Sabemos que A<sup>-1</sup> = [2 −5; −1 3] (su determinante es 1). Entonces X = BA<sup>-1</sup>.<br>
    Fila 1: 4·2 + 7·(−1) = 1 y 4·(−5) + 7·3 = 1.<br>
    Fila 2: 6·2 + 10·(−1) = 2 y 6·(−5) + 10·3 = 0.<br>
    <strong>Resultado: X = [1 1; 2 0]</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> X · A = [1·3 + 1·1, 1·5 + 1·2; 2·3 + 0·1, 2·5 + 0·2] = [4 7; 6 10] = B. ✔
  </p>

  <h2>Resumen</h2>
  <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
    <tr>
      <th>Tema</th>
      <th>Idea clave</th>
      <th>Condición</th>
    </tr>
    <tr>
      <td>Inversa n×n</td>
      <td>[A | I] → [I | A<sup>-1</sup>] con Gauss-Jordan</td>
      <td>det(A) ≠ 0</td>
    </tr>
    <tr>
      <td>Cramer</td>
      <td>x<sub>i</sub> = Δ<sub>i</sub> / Δ</td>
      <td>Sistema cuadrado con Δ ≠ 0</td>
    </tr>
    <tr>
      <td>Ecuación cuadrática con determinante</td>
      <td>Desarrollar el determinante y resolver</td>
      <td>La incógnita está dentro de la matriz</td>
    </tr>
    <tr>
      <td>AX = B</td>
      <td>X = A<sup>-1</sup>B</td>
      <td>A invertible</td>
    </tr>
    <tr>
      <td>XA = B</td>
      <td>X = BA<sup>-1</sup></td>
      <td>A invertible</td>
    </tr>
  </table>
`;

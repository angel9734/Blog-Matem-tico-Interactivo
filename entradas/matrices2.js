const contenidoEntrada = `
  <h2>Introducción</h2>
  <p>
    El determinante es un número que se asocia a cada matriz <strong>cuadrada</strong>. Se escribe con
    barras verticales, |A|, o como det(A). Sirve, entre otras cosas, para saber si una matriz tiene inversa
    (si det(A) ≠ 0) y para resolver sistemas de ecuaciones.
  </p>

  <h2>Caso 1: Determinante 2×2</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Es una matriz de dos filas y dos columnas.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Multiplica los elementos de la diagonal principal (de arriba a la izquierda a abajo a la derecha): a · d.</li>
    <li>Multiplica los elementos de la otra diagonal: b · c.</li>
    <li>Réstalos: |A| = ad − bc.</li>
  </ul>

  <h3>Ejemplo 1: |3 5; 2 4|</h3>
  <p>
    Diagonal principal: 3 · 4 = 12. Otra diagonal: 5 · 2 = 10.<br>
    <strong>Resultado: 12 − 10 = 2</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> como el determinante es distinto de 0, la matriz tiene inversa.
    Con la fórmula del tema anterior, la inversa es 1/2 · [4 −5; −2 3], que sí se puede calcular. ✔
  </p>

  <h3>Ejemplo 2: |−2 3; 4 1|</h3>
  <p>
    Diagonal principal: (−2)(1) = −2. Otra diagonal: (3)(4) = 12.<br>
    <strong>Resultado: −2 − 12 = −14</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> con los signos, −2 − 12 = −14. Cuidado: restar el 12 no es lo mismo que sumarlo. ✔
  </p>

  <h2>Caso 2: Determinante 3×3 por la regla de Sarrus</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Es una matriz de tres filas y tres columnas. Sarrus funciona <strong>solo</strong> para 3×3.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Escribe la matriz y, a su derecha, repite las dos primeras columnas.</li>
    <li>Multiplica las tres diagonales que bajan de izquierda a derecha y suma los resultados (S₁).</li>
    <li>Multiplica las tres diagonales que suben de izquierda a derecha y suma los resultados (S₂).</li>
    <li>El determinante es S₁ − S₂.</li>
  </ul>

  <h3>Ejemplo 1: A = [2 1 3; 0 −1 4; 1 2 5]</h3>
  <pre>
| 2   1   3 | 2   1
| 0  -1   4 | 0  -1
| 1   2   5 | 1   2
  </pre>
  <p>
    Diagonales que bajan:<br>
    2 · (−1) · 5 = −10, 1 · 4 · 1 = 4 y 3 · 0 · 2 = 0. Suma: S₁ = −6.<br>
    Diagonales que suben:<br>
    3 · (−1) · 1 = −3, 2 · 4 · 2 = 16 y 1 · 0 · 5 = 0. Suma: S₂ = 13.<br>
    <strong>Resultado: −6 − 13 = −19</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> con cofactores por la primera fila (se explica abajo):
    2(−5 − 8) − 1(0 − 4) + 3(0 + 1) = −26 + 4 + 3 = −19. ✔
  </p>

  <h3>Ejemplo 2: B = [1 2 0; 3 1 −1; 2 0 4]</h3>
  <pre>
| 1   2   0 | 1   2
| 3   1  -1 | 3   1
| 2   0   4 | 2   0
  </pre>
  <p>
    Diagonales que bajan:<br>
    1 · 1 · 4 = 4, 2 · (−1) · 2 = −4 y 0 · 3 · 0 = 0. Suma: S₁ = 0.<br>
    Diagonales que suben:<br>
    0 · 1 · 2 = 0, 1 · (−1) · 0 = 0 y 2 · 3 · 4 = 24. Suma: S₂ = 24.<br>
    <strong>Resultado: 0 − 24 = −24</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> por cofactores en la primera fila: 1(4 − 0) − 2(12 + 2) + 0 = 4 − 28 = −24. ✔
  </p>

  <h2>Caso 3: Determinante por cofactores</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Sirve para cualquier matriz cuadrada, y es el único método para 4×4 o mayores. Conviene mucho
    cuando una fila o columna tiene varios ceros.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Elige una fila o columna (la que tenga más ceros).</li>
    <li>Para cada elemento a<sub>ij</sub> de esa fila o columna, tacha su fila y su columna: lo que queda es el <strong>menor</strong> M<sub>ij</sub> (un determinante más chico).</li>
    <li>El cofactor es C<sub>ij</sub> = (−1)<sup>i+j</sup> · M<sub>ij</sub>. Los signos siguen el patrón de tablero de ajedrez: + − + / − + − / + − +.</li>
    <li>El determinante es la suma de a<sub>ij</sub> · C<sub>ij</sub> sobre toda la fila o columna elegida.</li>
  </ul>

  <h3>Ejemplo 1: A = [2 1 3; 0 −1 4; 1 2 5], por la fila 1</h3>
  <p>
    Elemento 2 (signo +): menor |−1 4; 2 5| = −5 − 8 = −13, aporta 2 · (−13) = −26.<br>
    Elemento 1 (signo −): menor |0 4; 1 5| = 0 − 4 = −4, aporta −1 · (−4) = 4.<br>
    Elemento 3 (signo +): menor |0 −1; 1 2| = 0 + 1 = 1, aporta 3 · 1 = 3.<br>
    <strong>Resultado: −26 + 4 + 3 = −19</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> coincide con el resultado de Sarrus para la misma matriz. ✔
  </p>

  <h3>Ejemplo 2: D = [2 0 1; 3 5 −2; 1 0 4], por la columna 2</h3>
  <p>
    La columna 2 tiene dos ceros, así que solo contribuye el 5, que está en la posición (2,2) con signo +.<br>
    Menor: tachamos fila 2 y columna 2, queda |2 1; 1 4| = 8 − 1 = 7.<br>
    <strong>Resultado: 5 · 7 = 35</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> por Sarrus, S₁ = 2·5·4 + 0·(−2)·1 + 1·3·0 = 40 y
    S₂ = 1·5·1 + 2·(−2)·0 + 0·3·4 = 5. Entonces 40 − 5 = 35. ✔
  </p>

  <h2>Propiedades útiles</h2>
  <ul>
    <li>Si una fila o columna es toda de ceros, el determinante es 0.</li>
    <li>Si dos filas (o columnas) son iguales o proporcionales, el determinante es 0.</li>
    <li>Si intercambias dos filas, el determinante cambia de signo.</li>
    <li>|A<sup>T</sup>| = |A|.</li>
    <li>|A · B| = |A| · |B|.</li>
    <li>Si |A| = 0 la matriz es <strong>singular</strong> y no tiene inversa.</li>
  </ul>

  <h2>Resumen</h2>
  <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
    <tr>
      <th>Método</th>
      <th>Para qué tamaño</th>
      <th>Idea</th>
    </tr>
    <tr>
      <td>Fórmula directa</td>
      <td>2×2</td>
      <td>ad − bc</td>
    </tr>
    <tr>
      <td>Sarrus</td>
      <td>Solo 3×3</td>
      <td>Diagonales que bajan menos diagonales que suben</td>
    </tr>
    <tr>
      <td>Cofactores</td>
      <td>Cualquier n×n</td>
      <td>Desarrollar por una fila o columna con signos + − + −</td>
    </tr>
  </table>
`;

const contenidoEntrada = `
  <h2>Introducción</h2>
  <p>
    Una matriz es un arreglo rectangular de números ordenados en filas (horizontales) y columnas (verticales).
    Se escribe entre corchetes y se nombra con una letra mayúscula. Su tamaño o <strong>orden</strong> es
    (número de filas) × (número de columnas). Cada número se llama elemento y se ubica con dos subíndices:
    a<sub>ij</sub> es el elemento de la fila i y la columna j.
  </p>

  <pre>
A = [ 2  1 ]      orden 2 × 2
    [ 3  4 ]
  </pre>

  <h2>Tipos de matrices</h2>
  <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
    <tr>
      <th>Tipo</th>
      <th>Cómo es</th>
      <th>Ejemplo</th>
    </tr>
    <tr>
      <td>Fila</td>
      <td>Una sola fila (1 × n)</td>
      <td>[ 3  5  7 ]</td>
    </tr>
    <tr>
      <td>Columna</td>
      <td>Una sola columna (m × 1)</td>
      <td>[ 2 ] sobre [ 9 ]</td>
    </tr>
    <tr>
      <td>Cuadrada</td>
      <td>Mismo número de filas y columnas</td>
      <td>2 × 2, 3 × 3</td>
    </tr>
    <tr>
      <td>Nula</td>
      <td>Todos sus elementos son 0</td>
      <td>[ 0  0 ] sobre [ 0  0 ]</td>
    </tr>
    <tr>
      <td>Diagonal</td>
      <td>Cuadrada, solo la diagonal principal tiene elementos distintos de 0</td>
      <td>[ 4  0 ] sobre [ 0  7 ]</td>
    </tr>
    <tr>
      <td>Identidad (I)</td>
      <td>Diagonal con unos en la diagonal principal y ceros en el resto</td>
      <td>[ 1  0 ] sobre [ 0  1 ]</td>
    </tr>
    <tr>
      <td>Triangular</td>
      <td>Cuadrada, con ceros arriba o abajo de la diagonal principal</td>
      <td>[ 1  5 ] sobre [ 0  3 ]</td>
    </tr>
    <tr>
      <td>Simétrica</td>
      <td>Cuadrada, igual a su transpuesta (a<sub>ij</sub> = a<sub>ji</sub>)</td>
      <td>[ 1  2 ] sobre [ 2  5 ]</td>
    </tr>
  </table>

  <h2>Operaciones</h2>
  <p>En los ejemplos usaremos estas dos matrices:</p>
  <pre>
A = [ 2  1 ]        B = [  5  0 ]
    [ 3  4 ]            [ -1  2 ]
  </pre>

  <h3>Suma y resta</h3>
  <p>
    Solo se pueden sumar o restar matrices del <strong>mismo orden</strong>. Se suman o restan los
    elementos que están en la misma posición.
  </p>
  <pre>
A + B = [ 2+5    1+0 ] = [ 7  1 ]
        [ 3+(-1) 4+2 ]   [ 2  6 ]

A − B = [ 2−5    1−0 ] = [ -3  1 ]
        [ 3−(-1) 4−2 ]   [  4  2 ]
  </pre>
  <p>
    <strong>Comprobación:</strong> en A + B, la posición (2,1) es 3 + (−1) = 2 y la (2,2) es 4 + 2 = 6. ✔
  </p>

  <h3>Multiplicación por un escalar</h3>
  <p>
    Se multiplica cada elemento de la matriz por el número.
  </p>
  <pre>
3A = [ 3·2  3·1 ] = [ 6   3 ]
     [ 3·3  3·4 ]   [ 9  12 ]
  </pre>

  <h3>Multiplicación de matrices</h3>
  <p>
    Se puede multiplicar A · B solo si el número de columnas de A es igual al número de filas de B.
    Cada elemento del resultado se obtiene multiplicando una <strong>fila</strong> de A por una
    <strong>columna</strong> de B, y sumando los productos.
  </p>
  <pre>
A · B = [ 2·5 + 1·(-1)   2·0 + 1·2 ] = [  9   2 ]
        [ 3·5 + 4·(-1)   3·0 + 4·2 ]   [ 11   8 ]
  </pre>
  <p>
    Ahora al revés:
  </p>
  <pre>
B · A = [  5·2 + 0·3     5·1 + 0·4 ] = [ 10  5 ]
        [ -1·2 + 2·3    -1·1 + 2·4 ]   [  4  7 ]
  </pre>
  <p>
    <strong>Observa:</strong> A · B ≠ B · A. La multiplicación de matrices <strong>no es conmutativa</strong>, así que el orden importa.
  </p>

  <h2>Matriz transpuesta</h2>
  <p>
    La transpuesta de A, que se escribe A<sup>T</sup>, se obtiene intercambiando filas por columnas:
    la primera fila de A se vuelve la primera columna de A<sup>T</sup>, y así con las demás.
  </p>
  <pre>
C = [ 1  2  3 ]   (2 × 3)        C<sup>T</sup> = [ 1  4 ]   (3 × 2)
    [ 4  5  6 ]                       [ 2  5 ]
                                      [ 3  6 ]
  </pre>
  <p>
    <strong>Comprobación:</strong> el elemento c<sub>12</sub> = 2 pasa a la posición (2,1) de la transpuesta. ✔
  </p>

  <h2>Inversa de una matriz 2×2</h2>
  <p>
    La inversa de A, escrita A<sup>-1</sup>, es la matriz que cumple A · A<sup>-1</sup> = I. Solo existe
    si el determinante de A es distinto de 0.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Para A = [a b; c d], calcula el determinante: det(A) = ad − bc.</li>
    <li>Intercambia a con d, y cambia el signo a b y c.</li>
    <li>Divide toda la matriz entre el determinante.</li>
  </ul>
  <pre>
A<sup>-1</sup> = 1/(ad − bc) · [  d  -b ]
                         [ -c   a ]
  </pre>

  <h3>Ejemplo 1: A = [2 1; 3 4]</h3>
  <p>
    det(A) = 2·4 − 1·3 = 8 − 3 = 5.
  </p>
  <pre>
A<sup>-1</sup> = 1/5 · [  4  -1 ]
             [ -3   2 ]
  </pre>
  <p>
    <strong>Comprobación:</strong> multiplicamos A por la matriz de adentro.<br>
    Fila 1: 2·4 + 1·(−3) = 5 y 2·(−1) + 1·2 = 0.<br>
    Fila 2: 3·4 + 4·(−3) = 0 y 3·(−1) + 4·2 = 5.<br>
    Queda [5 0; 0 5], y al dividir entre 5 resulta la identidad. ✔
  </p>

  <h3>Ejemplo 2: M = [3 5; 1 2]</h3>
  <p>
    det(M) = 3·2 − 5·1 = 6 − 5 = 1.
  </p>
  <pre>
M<sup>-1</sup> = [  2  -5 ]
       [ -1   3 ]
  </pre>
  <p>
    <strong>Comprobación:</strong> 3·2 + 5·(−1) = 1, 3·(−5) + 5·3 = 0, 1·2 + 2·(−1) = 0 y 1·(−5) + 2·3 = 1.
    Resulta la identidad. ✔
  </p>

  <h2>Resumen</h2>
  <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
    <tr>
      <th>Operación</th>
      <th>Condición</th>
      <th>Qué se hace</th>
    </tr>
    <tr>
      <td>Suma y resta</td>
      <td>Mismo orden</td>
      <td>Elemento con elemento</td>
    </tr>
    <tr>
      <td>Por un escalar</td>
      <td>Ninguna</td>
      <td>Multiplicar cada elemento</td>
    </tr>
    <tr>
      <td>Producto</td>
      <td>Columnas de A = filas de B</td>
      <td>Fila por columna, sumando productos</td>
    </tr>
    <tr>
      <td>Transpuesta</td>
      <td>Ninguna</td>
      <td>Filas por columnas</td>
    </tr>
    <tr>
      <td>Inversa 2×2</td>
      <td>det(A) ≠ 0</td>
      <td>Intercambiar a y d, cambiar signo a b y c, dividir entre det</td>
    </tr>
  </table>
`;

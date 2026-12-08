const contenidoEntrada = `
  <h2>Introducción</h2>
  <p>
    Un sistema de ecuaciones lineales puede escribirse con matrices. En lugar de trabajar con las letras,
    trabajamos solo con los coeficientes, y resolvemos con operaciones entre filas. Los dos métodos
    principales son Gauss (eliminación hacia adelante y sustitución hacia atrás) y Gauss-Jordan
    (se sigue hasta obtener la identidad).
  </p>

  <h2>Cómo se escribe un sistema como matriz</h2>
  <p>
    El sistema
  </p>
  <pre>
x +  y +  z = 6
2x −  y +  z = 3
x + 2y −  z = 2
  </pre>
  <p>
    se escribe como <strong>matriz aumentada</strong>, con los coeficientes a la izquierda de la barra
    y los términos independientes a la derecha:
  </p>
  <pre>
[ 1   1   1 | 6 ]
[ 2  -1   1 | 3 ]
[ 1   2  -1 | 2 ]
  </pre>

  <h2>Operaciones elementales entre filas</h2>
  <ul>
    <li>Intercambiar dos filas (R<sub>i</sub> ↔ R<sub>j</sub>).</li>
    <li>Multiplicar una fila por un número distinto de cero (R<sub>i</sub> → kR<sub>i</sub>).</li>
    <li>Sumarle a una fila un múltiplo de otra (R<sub>i</sub> → R<sub>i</sub> + kR<sub>j</sub>).</li>
  </ul>
  <p>
    Ninguna de estas operaciones cambia la solución del sistema.
  </p>

  <h2>Caso 1: Método de Gauss</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Se usa cuando quieres convertir la matriz aumentada en una matriz <strong>triangular superior</strong>
    (ceros debajo de la diagonal) y después resolver de abajo hacia arriba.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Con la fila 1, haz ceros debajo del primer elemento de la diagonal.</li>
    <li>Con la fila 2, haz ceros debajo del segundo elemento de la diagonal, y así sucesivamente.</li>
    <li>De la última fila obtienes el valor de la última incógnita.</li>
    <li>Sustituye hacia arriba para encontrar las demás.</li>
  </ul>

  <h3>Ejemplo 1: el sistema anterior</h3>
  <pre>
[ 1   1   1 | 6 ]
[ 2  -1   1 | 3 ]
[ 1   2  -1 | 2 ]
  </pre>
  <p>
    R₂ → R₂ − 2R₁ y R₃ → R₃ − R₁:
  </p>
  <pre>
[ 1   1   1 |  6 ]
[ 0  -3  -1 | -9 ]
[ 0   1  -2 | -4 ]
  </pre>
  <p>
    Intercambiamos R₂ ↔ R₃ para tener un pivote más cómodo:
  </p>
  <pre>
[ 1   1   1 |  6 ]
[ 0   1  -2 | -4 ]
[ 0  -3  -1 | -9 ]
  </pre>
  <p>
    R₃ → R₃ + 3R₂:
  </p>
  <pre>
[ 1   1   1 |   6 ]
[ 0   1  -2 |  -4 ]
[ 0   0  -7 | -21 ]
  </pre>
  <p>
    De la última fila: −7z = −21, entonces z = 3.<br>
    De la segunda: y − 2z = −4, entonces y − 6 = −4 y y = 2.<br>
    De la primera: x + y + z = 6, entonces x + 2 + 3 = 6 y x = 1.<br>
    <strong>Resultado: x = 1, y = 2, z = 3</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> ecuación 1: 1 + 2 + 3 = 6. Ecuación 2: 2 − 2 + 3 = 3. Ecuación 3: 1 + 4 − 3 = 2. ✔
  </p>

  <h2>Caso 2: Método de Gauss-Jordan</h2>

  <h3>Cómo reconocerlo</h3>
  <p>
    Es la continuación de Gauss: en lugar de sustituir hacia atrás, sigues haciendo operaciones hasta que la
    parte izquierda de la matriz queda como la identidad. Entonces la columna de la derecha es directamente la solución.
  </p>

  <h3>Procedimiento</h3>
  <ul>
    <li>Llega a la forma triangular como en Gauss.</li>
    <li>Convierte cada elemento de la diagonal en 1 (dividiendo la fila).</li>
    <li>Haz ceros también <strong>arriba</strong> de cada pivote, de abajo hacia arriba.</li>
  </ul>

  <h3>Ejemplo 1: continuando el sistema anterior</h3>
  <p>
    Partimos de la forma triangular. R₃ → R₃ / (−7):
  </p>
  <pre>
[ 1   1   1 |  6 ]
[ 0   1  -2 | -4 ]
[ 0   0   1 |  3 ]
  </pre>
  <p>
    R₂ → R₂ + 2R₃:
  </p>
  <pre>
[ 1   1   1 | 6 ]
[ 0   1   0 | 2 ]
[ 0   0   1 | 3 ]
  </pre>
  <p>
    R₁ → R₁ − R₂ − R₃:
  </p>
  <pre>
[ 1   0   0 | 1 ]
[ 0   1   0 | 2 ]
[ 0   0   1 | 3 ]
  </pre>
  <p>
    <strong>Resultado: x = 1, y = 2, z = 3</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> es el mismo resultado que con Gauss. ✔
  </p>

  <h3>Ejemplo 2: 2x + y = 7, x − y = 2</h3>
  <pre>
[ 2   1 | 7 ]
[ 1  -1 | 2 ]
  </pre>
  <p>
    Intercambiamos R₁ ↔ R₂ para tener un 1 de pivote:
  </p>
  <pre>
[ 1  -1 | 2 ]
[ 2   1 | 7 ]
  </pre>
  <p>
    R₂ → R₂ − 2R₁:
  </p>
  <pre>
[ 1  -1 | 2 ]
[ 0   3 | 3 ]
  </pre>
  <p>
    R₂ → R₂ / 3 y luego R₁ → R₁ + R₂:
  </p>
  <pre>
[ 1   0 | 3 ]
[ 0   1 | 1 ]
  </pre>
  <p>
    <strong>Resultado: x = 3, y = 1</strong>
  </p>
  <p>
    <strong>Comprobación:</strong> 2(3) + 1 = 7 y 3 − 1 = 2. ✔
  </p>

  <h2>Tipos de solución</h2>
  <p>
    <strong>Sin solución (sistema incompatible):</strong> aparece una fila de ceros con un número distinto de cero a la derecha.<br>
    Ejemplo: x + y = 2 y 2x + 2y = 5. Al hacer R₂ → R₂ − 2R₁ queda:
  </p>
  <pre>
[ 1   1 | 2 ]
[ 0   0 | 1 ]
  </pre>
  <p>
    La segunda fila dice 0 = 1, que es imposible.
  </p>
  <p>
    <strong>Infinitas soluciones:</strong> aparece una fila completa de ceros (también a la derecha).<br>
    Ejemplo: x + y = 2 y 2x + 2y = 4. Al hacer R₂ → R₂ − 2R₁ queda:
  </p>
  <pre>
[ 1   1 | 2 ]
[ 0   0 | 0 ]
  </pre>
  <p>
    Solo queda una ecuación. Si y = t (cualquier número), entonces x = 2 − t. Hay infinitas soluciones.
  </p>

  <h2>Resumen</h2>
  <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
    <tr>
      <th>Método</th>
      <th>Meta</th>
      <th>Después</th>
    </tr>
    <tr>
      <td>Gauss</td>
      <td>Matriz triangular superior</td>
      <td>Sustituir hacia atrás</td>
    </tr>
    <tr>
      <td>Gauss-Jordan</td>
      <td>Identidad a la izquierda de la barra</td>
      <td>Leer la solución directamente</td>
    </tr>
  </table>
`;

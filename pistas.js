/* Pistas: id :: cuál es el objetivo :: por qué conviene ese camino */
window.PI = String.raw`
d1 :: Hallar la pendiente exacta en $x=2$. :: Con un solo punto no hay pendiente. Por eso se usa otro a distancia $h$ y se simplifica hasta que la $h$ de abajo desaparezca.
d2 :: Convertir el límite en derivadas de $f$ en $a$. :: Sumar y restar $f(a)$ no cambia el valor y separa el límite en dos cocientes que ya conoces.
d3 :: Hallar la pendiente a cada lado de $2$. :: El valor absoluto cambia de regla justo en $2$, porque ahí $x^2-4$ cambia de signo. Una sola fórmula no sirve para los dos lados.
d4 :: Encontrar dos números, $a$ y $b$. :: Dos incógnitas piden dos ecuaciones: que las piezas se junten y que tengan la misma pendiente.
d5 :: Averiguar si hay derivada en $0$, y luego si hay segunda. :: Las reglas no se aplican al valor absoluto en $0$. La definición siempre funciona.
d6 :: Saber qué pasa en $0$, donde la fórmula no se puede evaluar. :: $\frac1x$ no existe en $0$. Por eso $f'(0)$ se halla con la definición, y aparte se mira si $f'(x)$ se acerca a ese valor.
d7 :: Hallar la pendiente solo en $x=1$. :: Derivar un producto de diez factores es larguísimo. Con la definición, el factor $x-1$ se cancela y basta reemplazar.
d8 :: Hallar $f'$ sin conocer $f$. :: La igualdad dada dice cuánto vale $f(x+h)$. Eso es justo lo que pide la definición.
r1 :: Derivar tres términos. :: La receta pide exponentes, por eso $\frac2x$ se escribe primero como $2x^{-1}$.
r2 :: Derivar una raíz multiplicada por un paréntesis. :: Si multiplicas antes, quedan dos potencias y no necesitas la regla del producto.
r3 :: Derivar una fracción con $x$ arriba y abajo. :: No se puede repartir porque abajo hay dos términos: toca la regla del cociente.
r4 :: Derivar una fracción y dejarla corta. :: Usa el cociente y factoriza $2x$ arriba: así los demás términos se cancelan rápido.
r5 :: Hallar un número con datos, sin conocer $f$ ni $g$. :: La regla del cociente solo usa los cuatro valores que te dan.
r6 :: Despejar $f'(1)$. :: $h$ es un producto. Al derivarlo aparece $f'(1)$ en una ecuación donde lo demás se conoce.
r7 :: Derivar evitando un cociente enorme. :: Si el numerador contiene al denominador como factor, la fracción desaparece. Siempre conviene mirar eso primero.
r8 :: Hallar la pendiente en $x=0$. :: En $0$ todos los factores valen $1$. Por eso cada sumando del producto deja solo su coeficiente.
t1 :: Derivar $x^2$ por seno. :: Las dos partes cambian con $x$, así que hace falta la regla del producto.
t2 :: Derivar y reconocer la respuesta corta. :: $\sec^2x-1$ no aparece entre las opciones; una identidad lo convierte en otra función.
t3 :: Derivar una fracción y simplificarla. :: Tras el cociente aparece seno² más coseno², que vale $1$. Ese $1$ permite cancelar.
t4 :: Derivar un producto de dos funciones de la tabla. :: Cada factor cambia. Al final se factoriza $\sec x$ para comparar con las opciones.
t5 :: Derivar y llegar a una forma con ángulo doble. :: El numerador se reduce a un número gracias a la identidad principal, y el denominador se convierte en ángulo doble.
t6 :: Derivar sin usar cuartas potencias. :: Es una diferencia de cuadrados. Al factorizar, un factor vale $1$ y el otro es un ángulo doble.
t7 :: Calcular un límite $0/0$. :: Tiene la forma de la definición de derivada: es la pendiente de la tangente trigonométrica en $\pi/4$.
c1 :: Derivar una potencia con algo adentro. :: Multiplicar cinco veces sería eterno. La cadena lo hace en dos pasos.
c2 :: Derivar una raíz con algo adentro. :: Lo de afuera es la raíz y lo de adentro el polinomio: se multiplican sus derivadas.
c3 :: Derivar tres capas. :: El exponente pegado al seno es lo último que se calcula, así que se deriva primero.
c4 :: Derivar una tangente con una raíz adentro. :: No es un producto: la raíz está dentro de la tangente, por eso va la cadena.
c5 :: Hallar un número sin conocer $f$. :: La cadena pide $f'$ evaluada en lo de adentro. En $x=2$, eso vale $5$, justo el dato.
c6 :: Derivar un cociente elevado al cubo. :: Lo último que se hace es elevar al cubo: primero la potencia y después el cociente de adentro.
c7 :: Derivar una raíz que contiene otra raíz. :: Ve de afuera hacia adentro. Al derivar lo de adentro aparece la segunda raíz.
c8 :: Encontrar $f'(x)$ a partir de $f'(3x)$. :: La cadena da información en $3x$. Un cambio de letra la traduce a $x$.
e1 :: Derivar un producto con exponencial. :: $x^2$ y $e^{3x}$ cambian los dos. La exponencial, además, lleva cadena.
e2 :: Derivar un logaritmo con algo adentro. :: Un logaritmo de una suma no se separa: se usa $u'/u$.
e3 :: Derivar sin tocar la raíz ni la fracción. :: Las propiedades del logaritmo convierten todo en una resta de dos logaritmos simples.
e4 :: Derivar cuando $x$ está abajo y arriba. :: Ninguna regla directa sirve. El logaritmo baja el exponente y queda un producto.
e5 :: Derivar cuando la base y el exponente cambian. :: Igual que en $x^x$: el logaritmo baja el exponente.
e6 :: Derivar un logaritmo y descubrir que se simplifica. :: Junta en una fracción la derivada de adentro: aparece el mismo factor que está abajo.
e7 :: Derivar un logaritmo cuya base es $x$. :: La fórmula conocida exige base fija. El cambio de base lo convierte en un cociente con $\ln x$.
e8 :: Hallar la pendiente en un punto de una expresión larga. :: Con logaritmos los productos se vuelven sumas. Al final hay que multiplicar por el valor de $y$.
i1 :: Derivar un arcotangente con algo adentro. :: Usa la fórmula con $u=3x$: su derivada arriba y su cuadrado abajo.
i2 :: Derivar un arcoseno con una raíz adentro. :: El cuadrado de $\sqrt x$ es $x$: por eso la raíz de abajo queda sencilla.
i3 :: Derivar y simplificar mucho. :: Calcula aparte $u'$ y $1+u^2$. Los dos tienen $(1-x)^2$ abajo y se cancela.
i4 :: Derivar una suma y ver qué se cancela. :: El primer término es un producto. Su segundo sumando se elimina con la derivada de la raíz.
i5 :: Hallar la pendiente de la inversa sin despejarla. :: Despejar un cúbico es muy difícil. Basta saber qué número da $3$ y voltear la pendiente.
i6 :: Lo mismo, con una exponencial. :: $x+e^x=1$ no se despeja con álgebra, pero probando $0$ se encuentra la solución.
i7 :: Hallar la segunda derivada de la inversa. :: La fórmula sale de derivar $1/f'$. Necesitas el lugar $a$, $f'(a)$ y $f''(a)$.
m1 :: Hallar la pendiente en un punto de la circunferencia. :: Despejar $y$ da una raíz con dos signos. Derivar la ecuación completa lo evita.
m2 :: Despejar $y'$ de una ecuación donde $y$ no se puede aislar. :: Deriva todo y reúne los términos con $y'$: así puedes sacarla de factor común.
m3 :: Hallar $y'$ en un punto. :: $xe^y$ es un producto y $e^y$ lleva cadena. Reemplazar el punto antes de despejar acorta la cuenta.
m4 :: Hallar la segunda derivada en un punto. :: Es más corto derivar otra vez la ecuación que derivar la fracción de $y'$.
m5 :: Hallar la pendiente en un instante. :: $x$ y $y$ dependen de $t$. La pendiente es la rapidez vertical entre la horizontal.
m6 :: Hallar la segunda derivada respecto de $x$. :: Al derivar respecto de $t$ falta traducir a $x$: por eso se divide otra vez entre $x'(t)$.
m7 :: Hallar $y'$ con variables en base y exponente. :: El logaritmo baja los exponentes. Después se deriva implícitamente.
g1 :: Escribir la recta tangente. :: Una recta necesita punto y pendiente: el punto sale de la función y la pendiente de la derivada.
g2 :: Escribir la recta perpendicular a la tangente. :: Primero halla la pendiente de la tangente. La normal la voltea y le cambia el signo.
g3 :: Encontrar rectas que pasan por un punto de afuera. :: Como el punto no está en la curva, no sabes dónde toca. Llama $a$ a ese lugar y forma una ecuación.
g4 :: Encontrar dónde la curva está horizontal. :: Horizontal es pendiente cero: iguala la derivada a $0$.
g5 :: Hallar $b$ y $c$. :: Ser tangente da dos condiciones: pasar por el punto y tener ahí la misma pendiente que la recta.
g6 :: Medir el ángulo entre dos curvas. :: Es el ángulo entre sus tangentes, así que necesitas las dos pendientes en el punto.
g7 :: Ver si el área depende del punto. :: Trabaja con un punto general $a$. Si la letra desaparece al final, el área es siempre la misma.
g8 :: Encontrar una recta que toque dos curvas. :: Escribe la tangente a la primera con $a$ y exige que toque a la segunda en un solo punto: discriminante cero.
s1 :: Derivar dos veces y evaluar. :: No reemplaces $x=1$ antes de terminar de derivar: un número solo siempre deriva cero.
s2 :: Encontrar una fórmula para cualquier $n$. :: Calcula tres derivadas y separa signo, número y exponente. El patrón aparece solo.
s3 :: Encontrar una fórmula para cualquier $n$. :: Cada derivada saca un $3$ y pasa de seno a coseno, que es el seno adelantado un cuarto de vuelta.
s4 :: Derivar $n$ veces un producto. :: $x$ se acaba en dos derivadas: con Leibniz solo quedan dos sumandos.
s5 :: Escribir todo en función de $y$. :: Calcula $y'$ y $y''$, y busca que los términos con seno se cancelen.
s6 :: Encontrar la fórmula para cualquier $n$. :: Con $x^2-1$ no hay patrón visible. En fracciones simples sí lo hay.
s7 :: Hallar una derivada muy alta en $0$. :: Leibniz deja tres sumandos y en $x=0$ sobrevive solo uno.
z1 :: Hallar cómo crece el volumen. :: Busca la fórmula que une volumen y radio. Al derivarla aparece la razón que conoces.
z2 :: Hallar qué tan rápido baja la punta. :: La escalera mide siempre lo mismo: Pitágoras une base y altura todo el tiempo.
z3 :: Hallar qué tan rápido sube el nivel. :: El volumen tiene $r$ y $h$. Como piden $h$, elimina $r$ con semejanza antes de derivar.
z4 :: Hallar qué tan rápido se separan. :: Norte y este forman un ángulo recto: Pitágoras. Derivar $D^2$ evita la raíz.
z5 :: Hallar la rapidez de la punta de la sombra. :: La punta está a $x+s$ del poste. Dos triángulos semejantes relacionan $x$ con $s$.
z6 :: Hallar cómo cambia un ángulo. :: La tangente une el ángulo con la altura, y la distancia horizontal no cambia.
z7 :: Hallar cómo cambia la distancia al origen. :: Usa $D^2$ en vez de $D$ para no derivar una raíz, y cambia $y$ por $\sqrt x$.
v1 :: Encontrar el $c$ que promete el teorema. :: Calcula la pendiente promedio e iguálala a la derivada. Descarta los valores fuera del intervalo.
v2 :: Encontrar la función que cumple las tres condiciones. :: Descarta una por una: ¿tiene saltos?, ¿tiene esquinas?, ¿vale lo mismo en los extremos?
v3 :: Resolver una forma $0/0$. :: Tras la primera derivada sigue saliendo $0/0$: por eso se aplica otra vez.
v4 :: Resolver un $0\cdot\infty$. :: L'Hospital necesita una fracción. Baja $x^2$ al denominador como $x^{-2}$.
v5 :: Resolver un $\infty-\infty$. :: Una resta de infinitos no dice nada. Con común denominador se vuelve $0/0$.
v6 :: Resolver un $1^\infty$. :: La base tiende a $1$ y el exponente a infinito. Pásalo a $e$ y estudia solo el exponente.
v7 :: Contar raíces sin hallarlas. :: Si la pendiente nunca es cero, por Rolle no puede haber dos raíces. Falta ver que haya una.
v8 :: Hallar lo más alto que puede llegar $f(2)$. :: El valor medio relaciona el cambio total con la pendiente, y la pendiente tiene un tope de $5$.
x1 :: Encontrar la cima y el valle. :: Ahí la pendiente es cero. El signo a cada lado dice cuál es cuál.
x2 :: Encontrar dónde cambia la forma de la curva. :: Eso lo dice la segunda derivada: iguálala a cero y revisa que cambie de signo.
x3 :: Encontrar lo más alto y lo más bajo del tramo. :: Solo pueden estar en los extremos o en críticos de adentro: haz la lista y compara.
x4 :: Encontrar la altura máxima. :: Primero halla dónde la pendiente es cero. Luego calcula la función ahí: piden el valor.
x5 :: Hacer la caja más grande. :: Escribe el volumen con una sola letra: el corte $x$. Cada lado pierde dos cortes.
x6 :: Usar la menor cantidad de material. :: Hay dos letras, $r$ y $h$. El volumen fijo permite despejar $h$ y derivar.
x7 :: Encontrar el rectángulo de mayor área. :: La esquina está sobre el círculo: Pitágoras da la altura en función de $x$.
x8 :: Encontrar $a$ y $b$. :: En los extremos la pendiente es cero: $-1$ y $3$ son las raíces de $f'$, y con ellas se arma la derivada.
`;

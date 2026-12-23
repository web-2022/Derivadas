/* Resumen de lo que hay que saber antes de cada tema (botón "Resumen" de cada unidad).
   @B unidad
   + título :: texto :: visual :: fórmula :: para qué se usa en este tema
   visual: nombre de figura (figuras.js o las de abajo) o pizarra "= tex ~ nota ;; tex ~ nota" */
window.RE = String.raw`
@B def
+ La recta :: Su función es $f(x)=mx+b$. El número solo, $b$, es la altura donde corta al eje $y$. El que va con la $x$, $m$, es la pendiente: cuánto sube por cada paso. Aquí, $f(x)=2x+1$: corta en $1$ y sube $2$ por paso. :: rrecta :: $f(x)=mx+b$ :: La tangente es una recta, y la derivada es su $m$.
+ Rectas horizontales y verticales :: En la horizontal, $y$ siempre vale lo mismo: no sube, su pendiente es $0$. En la vertical, $x$ siempre vale lo mismo: no avanza, y no se puede dividir entre $0$. No tiene pendiente. :: rhv :: Horizontal: $y=k$. Vertical: $x=k$ :: Derivada $0$ significa tangente horizontal.
+ La cuadrática :: Su gráfica es una parábola. Si $a$ es positivo abre hacia arriba; si es negativo, hacia abajo. El vértice es la punta. Aquí, $f(x)=x^2-2x-3$: corta al eje $x$ en $-1$ y en $3$. :: rpar :: $f(x)=ax^2+bx+c$, con vértice en $x=-\dfrac{b}{2a}$ :: Es la curva de casi todos los primeros ejemplos.
+ El valor absoluto :: $|x|$ quita el signo. Su gráfica es una V: baja con pendiente $-1$ y sube con pendiente $1$. :: rabs :: $|x|=x$ si $x\ge0$; $|x|=-x$ si $x<0$ :: La punta de la V es el ejemplo clásico de un lugar sin derivada.
+ La raíz cuadrada :: Solo acepta números desde $0$ en adelante. Sube rápido al inicio y después cada vez más despacio. :: rraiz :: $f(x)=\sqrt x$, con $x\ge0$ :: Aparece en los límites que se resuelven con la conjugada.
+ Uno entre $x$ :: No se puede dividir entre $0$, así que la curva nunca pasa por $x=0$. Queda partida en dos ramas. :: rhip :: $f(x)=\dfrac1x$, con $x\ne0$ :: Es el ejemplo típico de una función que no es continua en un punto.
+ Productos que debes saber :: Para calcular $f(x+h)$ hay que desarrollar un cuadrado o un cubo. No olvides los términos del medio. :: = (x+h)^2=x^2+2xh+h^2 ;; (x+h)^3=x^3+3x^2h+3xh^2+h^3 ;; (a-b)(a+b)=a^2-b^2 ~ diferencia de cuadrados ::  :: Así se cancela lo que no tiene $h$.
+ La conjugada y las fracciones :: Con raíces, multiplica arriba y abajo por la suma. Con fracciones, júntalas en una sola antes de dividir entre $h$. :: = (\sqrt a-\sqrt b)(\sqrt a+\sqrt b)=a-b ~ desaparecen las raíces ;; \frac1a-\frac1b=\frac{b-a}{ab} ~ una sola fracción ::  :: Son los dos trucos para quitar la $h$ de abajo.
@B reg
+ Reglas de exponentes :: Al multiplicar se suman, al dividir se restan. :: = x^a\cdot x^b=x^{a+b} ~ x²·x³ = x⁵ ;; \frac{x^a}{x^b}=x^{a-b} ~ x⁵ ÷ x² = x³ ;; (x^a)^b=x^{ab} ~ (x²)³ = x⁶ ;; x^0=1 ~ si x no es 0 ::  :: Te dejan una sola potencia, lista para derivar.
+ Raíces y fracciones como potencias :: Una raíz es un exponente en fracción. Algo que está abajo es un exponente negativo. :: = \sqrt x=x^{1/2} ;; \sqrt[3]{x^2}=x^{2/3} ~ la raíz va abajo ;; \frac1{x^3}=x^{-3} ;; \frac1{\sqrt x}=x^{-1/2} ::  :: Escríbelo así antes de usar la regla de la potencia.
+ Cómo son $x^2$ y $x^3$ :: $x^2$ nunca es negativa: tiene forma de taza. $x^3$ viene de abajo, se aplana en $0$ y sigue subiendo. :: rpot :: $f(x)=x^n$ :: Compara la curva con su derivada: $2x$ y $3x^2$.
+ Una constante :: Un número solo es una recta horizontal: no sube ni baja. Un número que multiplica estira la curva. :: rcte :: $f(x)=k$ es una recta horizontal :: Por eso la derivada de un número solo es $0$.
+ Factorizar :: Sirve para simplificar antes de derivar y para dejar corta la respuesta. :: = x^2-9=(x-3)(x+3) ;; x^2-5x+6=(x-2)(x-3) ~ suman −5, multiplican 6 ;; x^3-8=(x-2)(x^2+2x+4) ;; 6x^3-9x^2=3x^2(2x-3) ~ factor común ::  :: Muchos cocientes largos se vuelven un polinomio.
+ Repartir una división :: Si abajo hay un solo término, divide cada término de arriba. Si abajo hay una suma, no se puede repartir. :: = \frac{x^3+2x}{x}=x^2+2 ~ sí: abajo un solo término ;; \frac{x}{x+1}\ne1+x ~ no: abajo hay una suma ::  :: Decide si necesitas la regla del cociente.
@B trig
+ Seno y coseno en la circunferencia :: En una circunferencia de radio $1$, el coseno es lo que avanzas hacia el lado y el seno es lo que subes. Por eso siempre están entre $-1$ y $1$. :: circ1 :: $\operatorname{sen}^2x+\cos^2x=1$ :: Es Pitágoras con radio $1$, y sirve para simplificar respuestas.
+ Ángulos en radianes :: En derivadas los ángulos van en radianes, no en grados. Media vuelta es $\pi$. :: = 180^\circ=\pi ;; 90^\circ=\frac\pi2 ;; 60^\circ=\frac\pi3 ;; 45^\circ=\frac\pi4 ;; 30^\circ=\frac\pi6 ::  :: La derivada del seno es el coseno solo si $x$ está en radianes.
+ Las gráficas de seno y coseno :: Son la misma ola, corrida. El seno empieza en $0$ y el coseno en $1$. Se repiten cada $2\pi$. :: rsc :: $f(x)=\operatorname{sen}x$ y $g(x)=\cos x$ :: Donde el seno sube más, el coseno vale $1$: es su derivada.
+ La gráfica de la tangente :: Es seno entre coseno. Donde el coseno es $0$ no existe, y la curva se va hacia arriba o hacia abajo. Se repite cada $\pi$. :: rtan :: $\tan x=\dfrac{\operatorname{sen}x}{\cos x}$ :: Siempre sube: por eso su derivada $\sec^2x$ es positiva.
+ Las otras tres :: Son divisiones de las que ya conoces. :: = \sec x=\frac1{\cos x} ;; \csc x=\frac1{\operatorname{sen}x} ;; \cot x=\frac{\cos x}{\operatorname{sen}x} ::  :: Si olvidas una derivada, puedes deducirla con el cociente.
+ Valores que debes saber :: Se usan cuando piden la derivada en un punto. :: = \operatorname{sen}0=0,\quad\cos0=1 ;; \operatorname{sen}\tfrac\pi6=\tfrac12,\quad\cos\tfrac\pi6=\tfrac{\sqrt3}2 ;; \operatorname{sen}\tfrac\pi4=\cos\tfrac\pi4=\tfrac{\sqrt2}2 ;; \operatorname{sen}\tfrac\pi2=1,\quad\cos\tfrac\pi2=0 ::  :: Reemplazas al final, después de derivar.
+ Identidades que más ayudan :: Cambian una expresión larga por otra corta. :: = 1+\tan^2x=\sec^2x ;; \operatorname{sen}2x=2\operatorname{sen}x\cos x ;; \cos2x=\cos^2x-\operatorname{sen}^2x ::  :: Búscalas antes de derivar y también al simplificar.
@B cad
+ Una función dentro de otra :: Primero se calcula lo de adentro y ese resultado entra a lo de afuera. En $(3x+1)^2$: adentro está $3x+1$ y afuera el cuadrado. :: flujo :: $f(g(x))$: primero $g$, después $f$ :: La cadena deriva de afuera hacia adentro.
+ Cuál es la de afuera :: Imagina que calculas con un número. La última operación que haces es la de afuera. :: = \operatorname{sen}(x^2) ~ último: el seno ;; (\operatorname{sen}x)^2 ~ último: el cuadrado ;; \sqrt{1-x} ~ último: la raíz ;; \cos^3(2x) ~ último: el cubo ::  :: Es la primera decisión en cada ejercicio.
+ Escrituras que confunden :: El exponente junto al nombre afecta a toda la función. El que está en la $x$, solo a la $x$. :: = \operatorname{sen}^2x=(\operatorname{sen}x)^2 ;; \operatorname{sen}x^2=\operatorname{sen}(x^2) ;; \operatorname{sen}^2x\ne\operatorname{sen}x^2 ::  :: Reescribe con paréntesis antes de derivar.
+ Cómo se mueve una gráfica :: Sumar afuera sube la curva. Restar un número adentro la corre a la derecha. :: rmov :: $f(x)+2$ sube $2$. $f(x-3)$ va $3$ a la derecha :: La curva se mueve, pero su forma y sus inclinaciones se conservan.
+ Multiplicar adentro :: En $\operatorname{sen}(2x)$ la ola va al doble de velocidad: cabe dos veces en el mismo espacio y es más empinada. :: rsen2 :: $f(2x)$ comprime la gráfica a la mitad :: Por eso aparece el $2$ al derivar.
@B exp
+ La exponencial :: $e$ es un número: $e\approx2{,}718$. $e^x$ siempre es positiva, pasa por $(0;1)$ y crece cada vez más rápido. $e^{-x}$ es su espejo y baja. :: rexp :: $f(x)=e^x$, siempre mayor que $0$ :: Su altura y su pendiente son iguales en cada punto.
+ El logaritmo natural :: Responde: "¿a qué exponente elevo $e$ para obtener $x$?". Solo acepta números positivos. Pasa por $(1;0)$ y sube muy despacio. :: rln :: $f(x)=\ln x$, con $x>0$ :: Por eso su pendiente $\dfrac1x$ se hace pequeña.
+ Una deshace a la otra :: La exponencial y el logaritmo son inversas: sus gráficas son como un espejo en la línea $y=x$. :: rexln :: $\ln(e^x)=x$ y $e^{\ln x}=x$ :: Así se bajan exponentes en la derivación logarítmica.
+ Propiedades del logaritmo :: Convierten productos en sumas y bajan exponentes. :: = \ln(ab)=\ln a+\ln b ;; \ln\frac ab=\ln a-\ln b ;; \ln a^n=n\ln a ;; \ln1=0,\quad\ln e=1 ::  :: Úsalas antes de derivar: ahorran casi todo el trabajo.
+ Lo que no se puede separar :: El logaritmo de una suma no se reparte. Tampoco se baja el exponente si afecta solo al logaritmo. :: = \ln(a+b)\ne\ln a+\ln b ;; (\ln x)^2\ne2\ln x ;; \ln x^2=2\ln x ~ si x es positivo ::  :: Son los errores más comunes del tema.
+ Otras bases :: Cualquier potencia o logaritmo se puede pasar a base $e$. :: = a^x=e^{x\ln a} ;; \log_ax=\frac{\ln x}{\ln a} ::  :: De ahí sale el $\ln a$ de sus derivadas.
@B inv
+ La inversa hace el camino de regreso :: Si $f$ lleva el $2$ al $4$, la inversa lleva el $4$ al $2$. Los números se intercambian. :: inversa :: Si $f(2)=4$, entonces $f^{-1}(4)=2$ :: Las gráficas son espejo, y las pendientes se voltean.
+ Qué función tiene inversa :: Cada altura debe salir de un solo $x$. Pasa una línea horizontal: si corta dos veces, no hay inversa en todo el dominio. En $x^2$ se elige una mitad. :: rhor :: Una altura, un solo $x$ :: Una función que siempre sube o siempre baja sí tiene inversa.
+ Cómo se halla la inversa :: Despeja $x$ y al final cambia los nombres. :: = y=2x+3 ;; x=\frac{y-3}2 ~ despeja x ;; f^{-1}(x)=\frac{x-3}2 ~ cambia y por x ::  :: Si no se puede despejar, se usa la fórmula de la derivada.
+ No es un exponente :: El $-1$ de $f^{-1}$ no significa "uno entre". :: = f^{-1}(x)\ne\frac1{f(x)} ;; \arcsen x=\operatorname{sen}^{-1}x ~ el ángulo cuyo seno es x ;; \frac1{\operatorname{sen}x}=\csc x ~ esto es otra cosa ::  :: Evita derivar otra función por error.
+ El arcoseno :: Entra un seno y sale el ángulo. Solo acepta números de $-1$ a $1$, y el ángulo va de $-\frac\pi2$ a $\frac\pi2$. :: rasen :: $\arcsen\frac12=\frac\pi6$ porque $\operatorname{sen}\frac\pi6=\frac12$ :: En los extremos la curva se pone vertical: ahí no hay derivada.
+ El arcotangente :: Acepta cualquier número. El ángulo queda siempre entre $-\frac\pi2$ y $\frac\pi2$, sin llegar a ellos. :: ratan :: $\arctan1=\frac\pi4$ porque $\tan\frac\pi4=1$ :: Se aplana en los lados: su derivada se acerca a $0$.
@B imp
+ Cuando $y$ no está despejada :: En $y=x^2$, la $y$ está sola. En $x^2+y^2=25$ está mezclada con la $x$. :: = y=x^2 ~ explícita: y está sola ;; x^2+y^2=25 ~ implícita: están mezcladas ;; y=\pm\sqrt{25-x^2} ~ despejar da dos partes ::  :: Derivar sin despejar evita esas raíces.
+ La circunferencia :: Son los puntos que están a la misma distancia del centro. Con $r=5$ y centro $(0;0)$ pasa por $(3;4)$, porque $9+16=25$. :: rcir :: $x^2+y^2=r^2$ :: Para comprobar un punto, reemplázalo en la ecuación.
+ La elipse :: Es una circunferencia estirada. $a$ es lo que mide a cada lado y $b$ lo que mide hacia arriba. :: reli :: $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ :: Es la curva favorita para pedir tangentes implícitas.
+ Despejar $y'$ :: Pasa a un lado todo lo que tiene $y'$, sácalo de factor común y divide. :: = 2x+3y^2y'=y+xy' ;; 3y^2y'-xy'=y-2x ~ junta los que tienen y′ ;; y'(3y^2-x)=y-2x ~ factor común ;; y'=\frac{y-2x}{3y^2-x} ~ divide ::  :: Es el final de todo ejercicio implícito.
+ Curvas con un reloj $t$ :: Para cada valor de $t$ hay un punto $(x;y)$. Al avanzar $t$, el punto recorre la curva. :: rparam :: $x=t^2-1$, $y=t$ :: La pendiente será lo que cambia $y$ entre lo que cambia $x$.
@B tan
+ La ecuación de una recta :: Con un punto y la pendiente ya tienes la recta. Aquí, el punto es $(1;2)$ y $m=2$. :: rpp :: $y-y_0=m(x-x_0)$ :: La tangente se escribe siempre así.
+ De una forma a la otra :: Abre el paréntesis y deja $y$ sola. :: = y-2=3(x-1) ~ punto (1; 2), pendiente 3 ;; y-2=3x-3 ;; y=3x-1 ~ corta al eje y en −1 ::  :: Así podrás comparar con las alternativas.
+ Rectas paralelas :: Nunca se cruzan: tienen la misma inclinación. :: rpara :: $m_1=m_2$ :: "Tangente paralela a…" significa derivada igual a esa pendiente.
+ Rectas perpendiculares :: Se cruzan formando un ángulo recto. Voltea la pendiente y cámbiale el signo. :: rperp :: $m_1\cdot m_2=-1$ :: La normal es la perpendicular a la tangente.
+ Leer la pendiente de una ecuación :: Despeja $y$. El número que queda con $x$ es la pendiente. :: = 2x+3y=6 ;; 3y=-2x+6 ~ pasa 2x ;; y=-\frac23x+2 ~ divide entre 3 ;; m=-\frac23 ::  :: Muchas veces la recta dato viene desordenada.
+ Punto de la curva o punto de afuera :: Reemplaza el punto en la función. Si se cumple, está en la curva. Si no, está afuera y puede haber más de una tangente. :: exter :: ¿Se cumple $y_0=f(x_0)$? :: Es lo primero que debes revisar en el problema.
@B sup
+ El grado de un polinomio :: Es el exponente más alto. Cada vez que derivas, baja uno. :: = x^3 ~ grado 3 ;; 3x^2 ~ grado 2 ;; 6x ~ grado 1 ;; 6 ~ grado 0 ;; 0 ~ se acabó ::  :: Un polinomio de grado $3$ da $0$ en la cuarta derivada.
+ El factorial :: Multiplica desde ese número hasta $1$. :: = 3!=3\cdot2\cdot1=6 ;; 5!=5\cdot4\cdot3\cdot2\cdot1=120 ;; n!=n\cdot(n-1)! ;; 0!=1 ::  :: Aparece al bajar exponentes una y otra vez.
+ El signo que alterna :: Con exponente par sale $1$; con exponente impar sale $-1$. :: = (-1)^1=-1 ;; (-1)^2=1 ;; (-1)^3=-1 ;; (-1)^n ~ negativo, positivo, negativo… ::  :: Sirve para escribir la derivada $n$ de $\dfrac1x$ y de $e^{-x}$.
+ Vueltas de cuatro :: Lo que se repite cada $4$ se resuelve con el residuo de dividir entre $4$. :: = 50=4\cdot12+2 ~ el residuo es 2 ;; f^{(50)}=f^{(2)} ~ para seno y coseno ::  :: El seno vuelve a ser seno después de cuatro derivadas.
+ Posición, velocidad y aceleración :: La velocidad es qué tan rápido cambia la posición. La aceleración es qué tan rápido cambia la velocidad. :: = s(t) ~ posición ;; v(t)=s'(t) ~ velocidad ;; a(t)=s''(t) ~ aceleración ::  :: Es el significado físico de la segunda derivada.
@B raz
+ Pitágoras :: En un triángulo con ángulo recto, los cuadrados de los lados cortos suman el cuadrado del lado largo. :: rpit :: $a^2+b^2=c^2$ :: Escaleras, barcos y cometas se plantean así.
+ Triángulos semejantes :: Tienen la misma forma y distinto tamaño. Sus lados guardan la misma proporción. :: cono :: $\dfrac rh=\dfrac4{12}$ :: Permite dejar una sola variable en conos y sombras.
+ Áreas :: Son la relación entre las medidas que cambian. :: = A=\pi r^2 ~ círculo ;; A=ab ~ rectángulo ;; A=\frac{bh}2 ~ triángulo ;; A=\frac12ab\operatorname{sen}\theta ~ con dos lados y su ángulo ::  :: Primero escribe la fórmula y después deriva.
+ Volúmenes :: Los que más se piden. :: = V=x^3 ~ cubo ;; V=\pi r^2h ~ cilindro ;; V=\frac13\pi r^2h ~ cono ;; V=\frac43\pi r^3 ~ esfera ;; S=4\pi r^2 ~ superficie de la esfera ::  :: Tanques, globos y montículos.
+ Una razón de cambio :: Dice cuánto cambia algo por unidad de tiempo. Positiva si crece y negativa si disminuye. :: = \frac{dV}{dt}=5 ~ el volumen crece 5 m³ por minuto ;; \frac{dh}{dt}=-2 ~ la altura baja 2 m por minuto ::  :: Traduce así los datos del enunciado.
@B teo
+ Intervalos :: El corchete incluye el extremo; el paréntesis no. :: = [1;4] ~ incluye 1 y 4 ;; \langle1;4\rangle ~ solo lo de adentro ;; (1;4) ~ otra forma de escribir lo mismo ::  :: Los teoremas piden continua en el cerrado y derivable en el abierto.
+ Función continua :: Se dibuja sin levantar el lápiz. No tiene saltos, huecos ni ramas que se escapan. Aquí hay un salto. :: salto :: Límite por la izquierda = límite por la derecha = $f(a)$ :: Es la primera condición que debes revisar.
+ Pendiente entre los extremos :: Es la inclinación de la recta que une el inicio con el final. :: tvm :: $m=\dfrac{f(b)-f(a)}{b-a}$ :: El valor medio dice que alguna tangente tiene esa misma pendiente.
+ Raíz de una función :: Es donde la curva toca el eje $x$, es decir, donde $f(x)=0$. Aquí hay dos: $-1$ y $3$. :: rpar :: $f(x)=0$ :: Con Rolle se demuestra cuántas raíces puede haber.
+ Formas que no dicen nada :: Al reemplazar puede salir algo sin valor definido. No es la respuesta: hay que seguir trabajando. :: = \frac00,\quad\frac\infty\infty ~ aquí sirve L'Hospital ;; 0\cdot\infty,\quad\infty-\infty ~ primero hazlas fracción ;; 1^\infty,\ 0^0,\ \infty^0 ~ primero usa logaritmo ::  :: Reemplaza siempre antes de aplicar L'Hospital.
+ Las que sí tienen respuesta :: No todo lo que tiene $0$ o $\infty$ es indeterminado. :: = \frac05=0 ;; \frac5\infty=0 ~ algo fijo entre algo enorme ;; \frac50 ~ crece sin límite: revisa el signo ::  :: Aquí no se usa L'Hospital.
@B ext
+ Subir y bajar :: Se mira de izquierda a derecha. Donde deja de subir y empieza a bajar hay una cima; al revés, un valle. :: extre :: $f'>0$: sube. $f'<0$: baja :: Los extremos están donde cambia el signo de $f'$.
+ La parábola y su vértice :: Si abre hacia arriba, el vértice es el valor más bajo. Si abre hacia abajo, es el más alto. :: rpar2 :: $x=-\dfrac{b}{2a}$ :: Sirve para comprobar un máximo o un mínimo.
+ Resolver $f'(x)=0$ :: Factoriza y iguala cada factor a $0$. :: = 3x^2-12x=0 ;; 3x(x-4)=0 ~ factor común ;; x=0\ \text{ o }\ x=4 ~ cada factor en 0 ;; x=\frac{-b\pm\sqrt{b^2-4ac}}{2a} ~ si no puedes factorizar ::  :: Así salen los puntos críticos.
+ Tabla de signos :: Los puntos críticos cortan la recta en tramos. Prueba un número de cada tramo. :: rsig :: Para $f'(x)=3x(x-4)$ :: De más a menos hay máximo; de menos a más, mínimo.
+ La cúbica :: Suele subir, bajar y volver a subir. En el centro cambia de paraguas a taza. :: conca :: $f(x)=ax^3+bx^2+cx+d$ :: Es la gráfica que más se analiza en las prácticas.
+ Asíntotas :: Son rectas a las que la curva se acerca sin límite. Vertical: donde el denominador es $0$. Horizontal: la altura a la que se acerca cuando $x$ es enorme. :: rasin :: $f(x)=\dfrac{2x}{x-1}$: vertical $x=1$, horizontal $y=2$ :: Completan el dibujo de una función.
+ Perímetro y área :: Escribe lo que te limita y lo que quieres maximizar. Usa la primera para dejar una sola letra. :: cerca :: $P=2a+2b$, $A=ab$ :: Es el inicio de casi todo problema de optimización.
`;
{
const { cv } = window.GH, { sin, cos, tan, sqrt, abs, exp, log, atan, asin, PI } = Math;
const G = 'var(--link)', T = 'var(--ink)', V = 'var(--ok)', N = 'var(--bad)', Z = 'var(--az)', M = 'var(--mut)';
const c = (l, a, b, o) => cv(l, a, b, '', o).g, q = x => x * x, r1 = x => 2 * x + 1;
Object.assign(window.FIGS, {
  rrecta: { ...c([[r1, T, 'f(x) = 2x + 1', -.95, .33]], -2.5, 3.5, { y: [-3, 7], p: [[0, 1, 'b = 1: corta aquí', -12, 4], [1, 3, '', 0, 0, T], [2, 5, '', 0, 0, T]], s: [[1, 3, 2, 3, V, 'avanza 1', 1.7, 2.35], [2, 3, 2, 5, Z, 'sube 2', 2.7, 3.9]] }), d: 'Recta 2x + 1 que corta al eje y en 1 y sube 2 por cada paso' },
  rrecta2: { ...c([[r1, T, 'f(x) = 2x + 1', -.95, .33]], -2.5, 3.5, { y: [-3, 7], p: [[0, 1, '(0; 1)', -12, -4, V], [2, 5, '(2; 5)', -12, -4, N]] }), d: 'Recta 2x + 1 dibujada con los puntos (0; 1) y (2; 5)' },
  rhv: { d: 'Recta horizontal y = 2 y recta vertical x = 3', x: [-2, 5], y: [-1.6, 5], s: [[-2, 2, 5, 2, V, 'y = 2: pendiente 0', .2, 2.35], [3, -2, 3, 6, N, 'x = 3', 3.7, 4], [3, -2, 3, 6, N, 'sin pendiente', 1.7, 3.4]] },
  rpar: { d: 'Parábola x² − 2x − 3 con vértice (1; −4) y cortes en −1 y 3', x: [-3, 5], y: [-6, 8], py: 2, f: [[x => x * x - 2 * x - 3]], p: [[1, -4, 'vértice (1; −4)', 0, 24], [-1, 0, '−1', -12, -10, V], [3, 0, '3', 12, 20, V], [0, -3, 'c = −3', -12, 8, Z]] },
  rpar2: c([[q, V, 'a > 0', 2.15, .27], [x => 6 - x * x, N, 'a < 0', 1.75, -.37]], -3.2, 3.2, { y: [-3, 9], p: [[0, 0, 'mínimo', 0, 24, V], [0, 6, 'máximo', 0, -14, N]] }),
  rabs: { d: 'Valor absoluto: una V con la punta en 0', x: [-4, 4], y: [-1, 5], f: [[abs]], p: [[0, 0, 'esquina', 0, 26]], t: [[-1.45, 3, 'baja: −1', N], [1.45, 3, 'sube: 1', V]] },
  rraiz: { d: 'Raíz cuadrada de x, desde 0', x: [-1.5, 10], y: [-1, 4.4], px: 2, f: [[sqrt, T, 0, 10]], p: [[0, 0, 'empieza en 0', 10, 24], [1, 1, '(1; 1)', -8, -12], [4, 2, '(4; 2)', -4, -14], [9, 3, '(9; 3)', -4, -14]] },
  rhip: { d: 'Uno entre x: dos ramas que no tocan los ejes', x: [-5, 5], y: [-5, 5], f: [[x => 1 / x, T, -5, -.15], [x => 1 / x, T, .15, 5]], p: [[1, 1, '(1; 1)', 10, -8], [-1, -1, '(−1; −1)', -10, 18]], t: [[2.8, 3, 'en x = 0 no existe', N]] },
  rpot: c([[q, V, 'x²', -1.8, .12], [x => x ** 3, Z, 'x³', -1.25, -.16]], -2.2, 2.2, { y: [-5, 5], p: [[1, 1, '(1; 1)', 12, 8]] }),
  rcte: { d: 'Recta horizontal y = 3 y la recta y = 2x', x: [-2, 4], y: [-2, 6], f: [[() => 3, G], [x => 2 * x, V]], t: [[-.95, 3.5, 'f(x) = 3', G], [3.25, 4.3, 'f(x) = 2x', V]] },
  rsc: { ...c([[sin, Z, 'sen x', 2.3, .13], [cos, V, 'cos x', 5.35, .13]], -.8, 6.8, { y: [-1.5, 1.5], trig: 1 }), py: 1 },
  rtan: { ...c([[tan, T, '', 0, 0, -PI / 2 + .1, PI / 2 - .1], [tan, T, '', 0, 0, PI / 2 + .1, 3 * PI / 2 - .1]], -1.8, 4.9, { y: [-5, 5], trig: 1 }), s: [[PI / 2, -6, PI / 2, 6, N, 'aquí no existe', 2.55, 4.2, 1]], p: [[0, 0, '', 0, 0]] },
  rmov: c([[q, T, 'x²', 1.55, -.17], [x => x * x + 2, V, 'x² + 2', -.05, .17, -2.3, 2.3], [x => (x - 3) ** 2, Z, '(x − 3)²', 3, .13]], -2.8, 6, { y: [-1, 8] }),
  rsen2: { ...c([[sin, T, 'sen x', 2.35, .16], [x => sin(2 * x), G, 'sen 2x', 4, .12]], -.6, 6.7, { y: [-1.6, 1.6], trig: 1 }), py: 1 },
  rexp: c([[exp, G, 'eˣ', 1.2, .16], [x => exp(-x), Z, 'e⁻ˣ', -1.2, .16]], -2.6, 2.6, { y: [-1, 8], p: [[0, 1, '(0; 1)', 0, 23, T]] }),
  rln: c([[log, T, 'ln x', 5, .1, .03, 8]], -1, 8, { y: [-3, 3.2], p: [[1, 0, '(1; 0)', 10, 36], [Math.E, 1, '(e; 1)', -8, -12]] }),
  rexln: { d: 'Exponencial y logaritmo, espejo en la línea y = x', x: [-3, 5], y: [-3, 5], f: [[exp, G], [log, V, .03, 5]], r: [[1, 0, 0, M, 'y = x', 4.2, 2.9, 1]], p: [[0, 1, '(0; 1)', -10, -6], [1, 0, '(1; 0)', 10, 36, V]], t: [[2, 4.3, 'eˣ', G], [4.2, .85, 'ln x', V]] },
  rhor: { d: 'La línea y = 4 corta a x² en −2 y en 2', x: [-3.4, 3.4], y: [-1.4, 7], f: [[q, M, -3.4, 0], [q, V, 0, 3.4]], r: [[0, 0, 4, N, '', 0, 0, 1]], p: [[-2, 4, '−2', -12, -8, N], [2, 4, '2', 12, 18, N]], t: [[0, 4.35, 'corta dos veces', N], [2.4, .8, 'esta mitad sí', V]] },
  rasen: { d: 'Arcoseno, de −1 a 1', x: [-1.7, 1.7], y: [-2, 2], py: 1, f: [[asin, T, -1, 1]], p: [[1, PI / 2, '(1; π/2)', -12, 4], [-1, -PI / 2, '(−1; −π/2)', 12, 4], [.5, PI / 6, '(1/2; π/6)', 12, 14]] },
  ratan: { d: 'Arcotangente entre las alturas −π/2 y π/2', x: [-6, 6], y: [-2.4, 2.4], px: 2, f: [[atan]], r: [[0, 0, PI / 2, N, 'altura π/2', -3.6, 1.8, 1], [0, 0, -PI / 2, N, 'altura −π/2', 3.6, -2, 1]], p: [[1, PI / 4, '(1; π/4)', 10, 18]] },
  rcir: { d: 'Circunferencia de radio 5 con el punto (3; 4)', x: [-7, 7], y: [-6.5, 6.5], px: 2, py: 2, c: [[t => [5 * cos(t), 5 * sin(t)], 0, 2 * PI]], s: [[0, 0, 3, 4, V, 'radio 5', .3, 2.7]], p: [[3, 4, '(3; 4)', 12, -6]], t: [[-3.4, -5.6, 'x² + y² = 25']] },
  reli: { d: 'Elipse con a = 4 y b = 2', x: [-5.5, 5.5], y: [-4, 4], c: [[t => [4 * cos(t), 2 * sin(t)], 0, 2 * PI]], s: [[0, 0, 4, 0, V, 'a = 4', 2, .3], [0, 0, 0, 2, Z, 'b = 2', -.9, .9]], p: [[4, 0, '', 0, 0, V], [0, 2, '', 0, 0, Z]], t: [[2.6, 3, 'x²/16 + y²/4 = 1']] },
  rparam: { d: 'Curva x = t² − 1, y = t con puntos en t = −1, 0, 1 y 2', x: [-2.4, 5], y: [-2.6, 3.2], c: [[t => [t * t - 1, t], -2.4, 2.45]], p: [[0, -1, 't = −1', -12, 8], [-1, 0, 't = 0', -8, -12], [0, 1, 't = 1', 12, 18], [3, 2, 't = 2', 0, -14]] },
  rpp: { d: 'Recta por (1; 2) con pendiente 2', x: [-2, 4], y: [-2, 7], f: [[x => 2 * x]], p: [[1, 2, 'punto (1; 2)', -10, -16]], s: [[1, 2, 2, 2, V, 'avanza 1', 1.75, 1.4], [2, 2, 2, 4, Z, 'sube 2', 2.65, 2.9]] },
  rpara: c([[x => 2 * x + 2, G, 'm = 2', -.55, .22], [x => 2 * x - 3, V, 'm = 2', 1, .25]], -2.5, 4, { y: [-5, 7] }),
  rperp: { d: 'Rectas perpendiculares de pendientes 2 y −1/2', x: [-3, 5], y: [-2.4, 4.6], f: [[x => 2 * x - 1, G], [x => 1.5 - x / 2, V]], s: [[1.157, 1.313, .843, 1.47, M], [.843, 1.47, .687, 1.157, M]], p: [[1, 1, '(1; 1)', 14, 5]], t: [[1.45, 3.6, 'm = 2', G], [-1.7, 3.1, 'm = −1/2', V]] },
  rpit: { d: 'Triángulo rectángulo de lados 3, 4 y 5', libre: 1, x: [-1, 6], y: [-1, 4.4], h: 1, s: [[0, 0, 4, 0, V, 'b = 4', 2, -.55], [4, 0, 4, 3, Z, 'a = 3', 4.65, 1.4], [0, 0, 4, 3, G, 'c = 5', 1.45, 1.75], [3.6, 0, 3.6, .4, M], [3.6, .4, 4, .4, M]], t: [[2.2, 3.9, '3² + 4² = 9 + 16 = 25 = 5²']] },
  rsig: { d: 'Signos de f′: más antes de 0, menos entre 0 y 4, más después de 4', libre: 1, x: [0, 12], y: [0, 6], h: 1, s: [[.3, 3, 11.7, 3, M], [.8, 4, 3, 5.4, V], [4.9, 5.4, 7.1, 4, N], [9, 4, 11.2, 5.4, V]], p: [[4, 3, '0', 0, 26], [8, 3, '4', 0, 26]], t: [[1.9, 3.35, '+', V], [6, 3.35, '−', N], [10.1, 3.35, '+', V], [1.9, 2, 'sube', V], [6, 2, 'baja', N], [10.1, 2, 'sube', V], [4, 1.2, 'máximo', G], [8, 1.2, 'mínimo', G]] },
  rasin: { d: 'Función 2x entre x − 1 con asíntotas x = 1 e y = 2', x: [-5, 7], y: [-5, 9], px: 2, py: 2, f: [[x => 2 * x / (x - 1), T, -5, .7], [x => 2 * x / (x - 1), T, 1.25, 7]], r: [[0, 0, 2, V, 'y = 2', -3.8, 2.6, 1]], s: [[1, -6, 1, 10, N, 'x = 1', 2.7, 7.6, 1]] }
});
}

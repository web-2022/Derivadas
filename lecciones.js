/* Lecciones desde cero, un paso a la vez. Formato por líneas:
   @G id                          id de la ficha de teoría
   + título :: texto :: figura    la figura es opcional y se define en figuras.js */
window.LEC = String.raw`
@G base
+ Una función es una máquina :: Metes un número y sale otro. En $f(x)=x^2$ la máquina multiplica el número por sí mismo. Si metes $3$, sale $9$. Eso se escribe $f(3)=9$ y se lee "f de 3 es 9".
+ ¿Quién es $a$? :: $a$ es solo un nombre para el número del eje $x$ que elegiste mirar. No es nada misterioso. En este gráfico elegimos $a=1$. La altura de la curva ahí es $f(a)=f(1)=1$. Por eso el punto es $P(1,\,1)$. :: punto
+ La pendiente mide la inclinación :: Imagina que caminas por la recta de izquierda a derecha. Aquí avanzas $2$ y subes $4$. La pendiente es lo que subes entre lo que avanzas: $\dfrac42=2$. Es decir, subes $2$ por cada $1$ que avanzas. :: pend
+ Cómo leer una pendiente :: Positiva: la recta sube. Negativa: baja. Cero: es horizontal. Mientras más grande el número, más empinada.
+ El problema que resuelve la derivada :: En una recta la inclinación es igual en todas partes. En una curva cambia en cada punto: a veces es suave y a veces empinada. La derivada te dice la inclinación exacta en el punto que elijas.
@G def
+ Elige dónde mirar :: Usaremos $f(x)=x^2$ y queremos saber qué tan inclinada está la curva en $a=1$. Marcamos el punto $P(1,1)$. Con un solo punto no se puede calcular una pendiente: necesitamos dos. :: punto
+ Pon un segundo punto :: Avanzamos una distancia $h=2$ hacia la derecha. Llegamos a $a+h=1+2=3$. Ahí la altura es $f(3)=9$, así que el segundo punto es $Q(3,9)$. La recta que une $P$ y $Q$ se llama secante. Subió $9-1=8$ y avanzó $2$: su pendiente es $\dfrac82=4$. :: sec2
+ Acerca el segundo punto :: Ahora avanzamos solo $h=1$. El punto es $Q(2,4)$. Subió $4-1=3$ y avanzó $1$: pendiente $3$. Mira que la secante ya se parece más a la curva cerca de $P$. :: sec1
+ Acércalo más :: Con $h=0{,}5$: $Q(1{,}5;\ 2{,}25)$. Subió $1{,}25$ y avanzó $0{,}5$: pendiente $2{,}5$. Con $h=0{,}1$ saldría $2{,}1$. Con $h=0{,}01$, $2{,}01$. ¿A qué número se acercan $4;\ 3;\ 2{,}5;\ 2{,}1;\ 2{,}01$? :: sec05
+ Llegaste a la tangente :: Se acercan a $2$. Cuando $Q$ se pega a $P$, la secante se convierte en la recta tangente: la que toca la curva en $P$ con su misma inclinación. Su pendiente es la derivada: $f'(1)=2$. Se lee "f prima de 1 es 2". :: tang
+ Ahora entiende la fórmula :: Lo que subió es $f(a+h)-f(a)$. Lo que avanzó es $h$. Dividir da la pendiente de la secante. Y $\lim\limits_{h\to0}$ significa "mira a qué número se acerca cuando $h$ se hace casi cero". Junta todo: $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$. :: partes
+ Por qué no se pone $h=0$ de frente :: Quedaría $\dfrac00$, que no tiene valor. Primero hay que simplificar para que la $h$ de abajo desaparezca. Recién después se reemplaza $h=0$.
+ Hazlo con letras :: Con $f(x)=x^2$ y $a=1$: $\dfrac{(1+h)^2-1}{h}$. Desarrolla el cuadrado: $\dfrac{1+2h+h^2-1}{h}=\dfrac{2h+h^2}{h}$. Divide entre $h$: $2+h$. Si $h$ se vuelve cero queda $2$. Es el mismo resultado del gráfico.
+ De un punto a todos :: Si dejas $x$ en vez de $1$, sale $\dfrac{2xh+h^2}{h}=2x+h$, que tiende a $2x$. Entonces $f'(x)=2x$ da la inclinación en cualquier lugar: en $x=1$ es $2$, en $x=3$ es $6$, en $x=0$ es $0$.
@G disf
+ Reconoce el disfraz :: A veces te dan un límite raro que en realidad es una derivada. La pista es una resta de $f$ arriba y algo pequeño abajo.
+ La regla de oro :: Lo que se le suma a $a$ dentro de $f$ debe ser igual a lo que está abajo. $\dfrac{f(a+h)-f(a)}{h}$ cumple: arriba $h$, abajo $h$. Su límite es $f'(a)$.
+ Cuando no coinciden :: En $\dfrac{f(a+3h)-f(a)}{h}$ arriba hay $3h$ y abajo solo $h$. Multiplica arriba y abajo por $3$: $3\cdot\dfrac{f(a+3h)-f(a)}{3h}$. Ahora sí coinciden y el límite es $3f'(a)$.
+ Prueba con números :: Toma $f(x)=x^2$ y $a=1$, donde $f'(1)=2$. $\dfrac{(1+3h)^2-1}{h}=\dfrac{6h+9h^2}{h}=6+9h$, que tiende a $6$. Y $3f'(1)=3\cdot2=6$. Funciona.
@G lat
+ Mira por los dos lados :: A un punto se puede llegar por la izquierda (con $h$ negativo) o por la derecha (con $h$ positivo). Se calcula una pendiente por cada lado.
+ Un pico :: En $f(x)=|x|$ miramos $a=0$. Por la izquierda la gráfica baja con pendiente $-1$. Por la derecha sube con pendiente $1$. No se ponen de acuerdo, así que ahí no hay derivada. Se ve como una esquina. :: abs
+ Cómo se calcula :: Derecha: $\dfrac{|0+h|-0}{h}=\dfrac hh=1$. Izquierda: $h$ es negativo y $|h|=-h$, entonces $\dfrac{-h}{h}=-1$.
+ La conclusión :: Si los dos lados dan el mismo número, ese es $f'(a)$. Si dan distinto, $f'(a)$ no existe.
@G cont
+ Continua significa sin saltos :: Una función es continua en un punto si puedes dibujarla ahí sin levantar el lápiz. En este gráfico hay un salto en $x=1$: por la izquierda llega a altura $1$ y por la derecha empieza en $2$. :: salto
+ Con salto no hay tangente :: Si la curva está rota no hay una inclinación única. Por eso, primero se pide que las piezas se junten y luego que tengan la misma inclinación.
+ Juntar las piezas :: Queremos unir $x^2$ (hasta $x=1$) con la recta $ax+b$. Ojo: aquí $a$ y $b$ son números por encontrar, no el punto donde miras. En $x=1$ las alturas deben ser iguales: $1^2=a+b$. Primera ecuación: $a+b=1$.
+ Igualar la inclinación :: La pendiente de $x^2$ en $1$ es $2$. La pendiente de la recta $ax+b$ es $a$. Entonces $a=2$. Reemplaza en la primera: $2+b=1$, así que $b=-1$. Ahora la unión es suave. :: suave
@G pot
+ Qué es una potencia :: $x^3$ significa $x\cdot x\cdot x$. El número pequeño de arriba se llama exponente. Aquí es $3$.
+ La receta :: Baja el exponente adelante multiplicando y réstale $1$ arriba. $x^3$: baja el $3$, y arriba queda $3-1=2$. Resultado: $3x^2$.
+ Con número adelante :: En $5x^4$ el $5$ se queda y multiplica: $5\cdot4x^3=20x^3$. La derivada de $x$ es $1$. La derivada de un número solo, como $7$, es $0$, porque un número fijo no cambia.
+ Sumas y restas :: Se deriva cada pedazo por separado. $x^3+5x-7$ da $3x^2+5-0=3x^2+5$.
+ Fracciones y raíces :: Primero conviértelas en potencias: $\dfrac1x=x^{-1}$ y $\sqrt x=x^{1/2}$. Luego usa la misma receta. $x^{-1}$: baja el $-1$ y arriba queda $-1-1=-2$. Da $-x^{-2}=-\dfrac{1}{x^2}$.
@G prod
+ Piensa en un rectángulo :: Un lado mide $f$ y el otro $g$. El área es $f\cdot g$. Si los dos lados crecen un poquito, el área gana dos franjas: una de $f'\cdot g$ y otra de $f\cdot g'$. La esquina es tan pequeña que se ignora. :: rect
+ La receta :: Deriva el primero y deja el segundo. Más: deja el primero y deriva el segundo. $(fg)'=f'g+fg'$.
+ Un ejemplo despacio :: $x^2\cdot(x+1)$. Aquí $f=x^2$, $f'=2x$, $g=x+1$, $g'=1$. Arma: $2x(x+1)+x^2\cdot1$. Opera: $2x^2+2x+x^2=3x^2+2x$.
+ Comprueba :: Si multiplicas antes de derivar, $x^2(x+1)=x^3+x^2$, cuya derivada es $3x^2+2x$. Igual. Si hubieras multiplicado las derivadas saldría $2x$, que está mal.
@G coc
+ Ponles nombre :: En una fracción, llama $f$ a lo de arriba y $g$ a lo de abajo. En $\dfrac{2x+1}{x-3}$: $f=2x+1$ y $g=x-3$.
+ Deriva cada uno aparte :: $f'=2$ y $g'=1$. Anótalos antes de seguir; así no te pierdes.
+ Arma la fórmula :: Arriba: derivada del de arriba por el de abajo, menos el de arriba por la derivada del de abajo. Abajo: el de abajo al cuadrado. $\dfrac{2(x-3)-(2x+1)\cdot1}{(x-3)^2}$.
+ Cuidado con el menos :: El signo menos afecta a todo el paréntesis: $2x-6-2x-1=-7$. Resultado: $\dfrac{-7}{(x-3)^2}$.
@G simp
+ Primero mira, después deriva :: Antes de usar una regla larga, pregúntate si la expresión se puede hacer más corta.
+ Repartir la división :: $\dfrac{x^3+2x}{x}$ parece un cociente, pero cada término se divide entre $x$: queda $x^2+2$ (con $x\ne0$). Su derivada es $2x$. Sin regla del cociente.
+ Factorizar :: $\dfrac{x^2-9}{x-3}=\dfrac{(x-3)(x+3)}{x-3}=x+3$ (con $x\ne3$). Su derivada es $1$.
@G tri
+ Qué son seno y coseno :: Son funciones que suben y bajan como olas, siempre entre $-1$ y $1$. El ángulo $x$ se mide en radianes: $\pi$ radianes son $180^\circ$.
+ Mira la inclinación del seno :: En $x=0$ el seno sube con pendiente $1$. En $x=\frac\pi2$ está en la cima: pendiente $0$. En $x=\pi$ baja con pendiente $-1$. :: seno
+ ¿Quién vale $1$, $0$, $-1$? :: Justo el coseno: $\cos0=1$, $\cos\frac\pi2=0$, $\cos\pi=-1$. Por eso la derivada del seno es el coseno.
+ Las demás :: La del coseno es $-\operatorname{sen}x$. Tangente, cotangente, secante y cosecante se obtienen escribiéndolas como fracción de seno y coseno y usando el cociente.
+ Un ejemplo :: $3\operatorname{sen}x+\cos x$. Deriva cada pedazo: $3\cos x-\operatorname{sen}x$.
@G iden
+ Qué es una identidad :: Es una igualdad que siempre se cumple. Te permite cambiar una expresión por otra más corta que vale lo mismo.
+ La principal :: $\operatorname{sen}^2x+\cos^2x=1$. Sale del teorema de Pitágoras en una circunferencia de radio $1$.
+ Cómo ayuda :: Si obtienes $\dfrac{\operatorname{sen}^2x+\cos^2x}{\cos^2x}$, cambia lo de arriba por $1$. Queda $\dfrac{1}{\cos^2x}=\sec^2x$.
+ Un consejo :: Si tu respuesta no aparece entre las alternativas, no la borres. Prueba una identidad: puede ser la misma respuesta escrita de otro modo.
@G cad
+ Una función dentro de otra :: En $(3x+1)^2$ pasan dos cosas en orden. Primero se calcula $3x+1$. Después se eleva al cuadrado. Lo primero es "lo de adentro" y lo último es "lo de afuera". :: flujo
+ La idea :: Si lo de adentro cambia $3$ veces más rápido que $x$, y lo de afuera cambia $5$ veces más rápido que lo de adentro, en total cambia $5\cdot3=15$ veces más rápido. Por eso se multiplica.
+ Paso 1: deriva lo de afuera :: Trata lo de adentro como un paquete cerrado. $(\text{paquete})^2$ se deriva $2\cdot(\text{paquete})$. Queda $2(3x+1)$. No abras el paquete.
+ Paso 2: multiplica por la derivada de adentro :: La derivada de $3x+1$ es $3$. Entonces $2(3x+1)\cdot3=6(3x+1)=18x+6$.
+ Comprueba :: $(3x+1)^2=9x^2+6x+1$ y su derivada es $18x+6$. Coincide.
@G capas
+ Como una cebolla :: Algunas funciones tienen tres capas o más. Se quitan una por una, de afuera hacia adentro, multiplicando.
+ Encuentra las capas :: $\operatorname{sen}^3(2x)$ es $\big(\operatorname{sen}(2x)\big)^3$. Afuera: el cubo. En medio: el seno. Adentro: $2x$.
+ Quita una por una :: Cubo: $3\operatorname{sen}^2(2x)$. Seno: $\cos(2x)$. Adentro: $2$.
+ Multiplica todo :: $3\operatorname{sen}^2(2x)\cdot\cos(2x)\cdot2=6\operatorname{sen}^2(2x)\cos(2x)$.
@G cadf
+ Cuando no te dan la fórmula :: A veces solo dicen "$f'(5)=3$" y no te dicen quién es $f$. No la necesitas: alcanza con ese dato.
+ Escribe la cadena :: Si $h(x)=f(x^2+1)$, entonces $h'(x)=f'(x^2+1)\cdot2x$. La letra $h$ aquí es el nombre de una función, no la distancia de antes.
+ Reemplaza el número :: En $x=2$, lo de adentro vale $2^2+1=5$, y $2x=4$. Entonces $h'(2)=f'(5)\cdot4=3\cdot4=12$.
+ El error común :: Buscar $f'(2)$. No: $f'$ se evalúa en lo que sale de adentro, que es $5$.
@G expo
+ La variable está arriba :: En $x^2$ la variable es la base. En $2^x$ la variable es el exponente. Son funciones distintas y se derivan distinto.
+ El número $e$ :: $e\approx2{,}718$ es especial: en la curva $e^x$ la pendiente siempre es igual a la altura. En $x=0$ la altura es $1$ y la pendiente $1$. En $x=1$ la altura es $2{,}72$ y la pendiente $2{,}72$. :: expo
+ Por eso no cambia :: $(e^x)'=e^x$. Si arriba hay algo más, multiplica por su derivada: $(e^{3x})'=e^{3x}\cdot3$.
+ Con otra base :: $(2^x)'=2^x\cdot\ln2$. El $\ln2\approx0{,}69$ es el ajuste por no usar la base $e$.
@G log
+ Qué pregunta el logaritmo :: $\ln x$ pregunta: "¿a qué número elevo $e$ para obtener $x$?". Como $e^0=1$, entonces $\ln1=0$. Como $e^1=e$, entonces $\ln e=1$. Solo acepta números positivos.
+ Su derivada :: $(\ln x)'=\dfrac1x$. En $x=1$ la pendiente es $1$; en $x=10$ es $0{,}1$. Crece cada vez más lento.
+ Con algo adentro :: Pon la derivada de adentro arriba y lo de adentro abajo. $\ln(x^2+1)$ da $\dfrac{2x}{x^2+1}$.
+ Sepáralo antes de derivar :: El logaritmo convierte productos en sumas, divisiones en restas, y baja los exponentes. $\ln(x^3\cdot5)=3\ln x+\ln5$. Su derivada es $\dfrac3x+0$.
@G dlog
+ Cuándo hace falta :: En $x^x$ la variable está abajo y arriba. No sirve la regla de la potencia ni la de la exponencial. Hay que bajar el exponente con un logaritmo.
+ Toma logaritmo :: $y=x^x$. Aplica $\ln$ a los dos lados: $\ln y=x\ln x$. El exponente bajó y ahora es un producto.
+ Deriva los dos lados :: Izquierda: $\dfrac{y'}{y}$, por la regla del logaritmo. Derecha, producto: $1\cdot\ln x+x\cdot\dfrac1x=\ln x+1$.
+ Despeja :: Pasa la $y$ multiplicando: $y'=y(\ln x+1)$. Cambia $y$ por lo que era: $y'=x^x(\ln x+1)$.
@G arc
+ Qué significa arco :: $\arctan x$ pregunta: "¿qué ángulo tiene tangente $x$?". Como $\tan45^\circ=1$, entonces $\arctan1=45^\circ=\frac\pi4$.
+ Las dos que más se usan :: $(\arctan x)'=\dfrac{1}{1+x^2}$ y $(\arcsen x)'=\dfrac{1}{\sqrt{1-x^2}}$. Apréndelas con las flashcards.
+ De dónde sale :: Si $y=\arctan x$, entonces $\tan y=x$. Deriva: $\sec^2y\cdot y'=1$. Despeja: $y'=\dfrac{1}{\sec^2y}=\dfrac{1}{1+\tan^2y}=\dfrac{1}{1+x^2}$.
+ Un ejemplo :: $\arctan(5x)$. Lo de adentro es $5x$, su derivada es $5$ y su cuadrado $25x^2$. Resultado: $\dfrac{5}{1+25x^2}$.
@G finv
+ La inversa deshace :: Si $f$ lleva el $2$ al $4$, la inversa $f^{-1}$ lleva el $4$ de vuelta al $2$. Se intercambian entrada y salida.
+ Las pendientes se voltean :: $y=x^2$ pasa por $(2,4)$ con pendiente $4$. Su inversa $y=\sqrt x$ pasa por $(4,2)$ con pendiente $\frac14$. Al intercambiar los ejes, subir entre avanzar se convierte en avanzar entre subir. :: inversa
+ Cómo se resuelve :: Te piden $(f^{-1})'(3)$ con $f(x)=x^3+x+1$. Primero busca qué número da $3$. Prueba $1$: $1+1+1=3$. Es el $1$.
+ Deriva y voltea :: $f'(x)=3x^2+1$. En $1$ da $4$. Voltea: $(f^{-1})'(3)=\dfrac14$.
@G finv2
+ Para qué sirve :: Es la segunda derivada de la inversa. Se usa la fórmula $-\dfrac{f''(a)}{[f'(a)]^3}$, donde $a$ es el número que cumple $f(a)=b$.
+ Reúne tres datos :: Con $f(x)=x^3+x+1$ y $b=3$: $a=1$, $f'(1)=4$. Además $f''(x)=6x$, así que $f''(1)=6$.
+ Reemplaza :: $-\dfrac{6}{4^3}=-\dfrac{6}{64}=-\dfrac{3}{32}$.
@G impl
+ Cuando $y$ no está sola :: En $x^2+y^2=25$ (una circunferencia de radio $5$) la $y$ está mezclada. No hace falta despejarla para hallar la pendiente. :: circ
+ La única idea nueva :: $y$ cambia cuando cambia $x$. Por eso, al derivar algo con $y$, se aplica la cadena y aparece $y'$. $x^2$ da $2x$. En cambio $y^2$ da $2y\cdot y'$.
+ Deriva término a término :: $2x+2y\cdot y'=0$. El $25$ da $0$ porque es un número fijo.
+ Despeja como en una ecuación :: Pasa $2x$ al otro lado: $2y\,y'=-2x$. Divide entre $2y$: $y'=-\dfrac xy$.
+ Usa el punto :: En $(3,4)$: $y'=-\dfrac34$. En el gráfico la tangente baja, por eso es negativa.
@G impl2
+ Derivar otra vez :: La segunda derivada $y''$ es la derivada de $y'$. Se vuelve a derivar la ecuación que ya tenías.
+ Un ejemplo :: De $x^2+y^2=25$ obtuviste $x+y\,y'=0$. Deriva de nuevo. $x$ da $1$. $y\,y'$ es un producto: da $y'\cdot y'+y\cdot y''$.
+ Reemplaza :: $1+(y')^2+y\,y''=0$. En $(3,4)$, $y'=-\frac34$: $1+\frac{9}{16}+4y''=0$.
+ Despeja :: $4y''=-\dfrac{25}{16}$, entonces $y''=-\dfrac{25}{64}$.
@G para
+ Un reloj llamado $t$ :: Imagina un punto que se mueve. En cada instante $t$ te dicen su posición horizontal $x$ y su altura $y$. Aquí $x=t^2$, $y=t^3-3t$. En $t=2$ está en $(4,2)$. :: param
+ Dos rapideces :: $x'(t)$ dice qué tan rápido avanza a la derecha. $y'(t)$ dice qué tan rápido sube. La pendiente es subir entre avanzar: $\dfrac{y'(t)}{x'(t)}$.
+ Calcula :: $x'=2t$ y $y'=3t^2-3$. En $t=2$: $x'=4$, $y'=9$. Pendiente: $\dfrac94$.
+ Segunda derivada :: Toma la pendiente que hallaste, derívala respecto de $t$ y divide otra vez entre $x'(t)$. Esa segunda división es la que más se olvida.
@G rtan
+ Qué necesitas :: Para escribir una recta bastan un punto y una pendiente. El punto lo da la función. La pendiente la da la derivada.
+ Halla el punto :: Curva $y=x^2$, en $a=1$. Altura: $1^2=1$. Punto $(1,1)$.
+ Halla la pendiente :: Derivada: $2x$. En $x=1$ vale $2$.
+ Escribe la recta :: $y-1=2(x-1)$. Ordena: $y=2x-1$. Es la línea guinda del gráfico. :: normal
+ La normal :: Es la recta que cruza la tangente formando un ángulo recto. Su pendiente se obtiene volteando y cambiando el signo: de $2$ pasa a $-\frac12$. Recta: $y-1=-\frac12(x-1)$.
@G rext
+ El punto está fuera :: Te dan $y=x^2$ y el punto $(1,-3)$. Comprueba si está en la curva: $1^2=1$, no $-3$. Está fuera. Desde ahí salen dos tangentes. :: exter
+ Ponle nombre a lo que no sabes :: No sabes dónde toca la recta a la curva. Llama $a$ a ese lugar en el eje $x$. El punto de contacto es $(a,a^2)$ y la pendiente ahí es $2a$.
+ Escribe la condición :: La pendiente entre $(a,a^2)$ y $(1,-3)$ también debe ser $2a$. Es decir: $-3-a^2=2a(1-a)$.
+ Resuelve :: $-3-a^2=2a-2a^2$. Pasa todo a un lado: $a^2-2a-3=0$. Factoriza: $(a-3)(a+1)=0$. Entonces $a=3$ o $a=-1$.
+ Escribe las rectas :: Con $a=3$: punto $(3,9)$, pendiente $6$, recta $y=6x-9$. Con $a=-1$: punto $(-1,1)$, pendiente $-2$, recta $y=-2x-1$.
@G rang
+ Dos curvas que se cruzan :: $y=x^2$ y $y=x^3$ se cruzan en $(1,1)$. El ángulo entre ellas es el ángulo entre sus tangentes en ese punto. :: angulo
+ Saca las dos pendientes :: $2x$ en $1$ da $m_1=2$. $3x^2$ en $1$ da $m_2=3$.
+ Usa la fórmula :: $\tan\theta=\left|\dfrac{3-2}{1+3\cdot2}\right|=\dfrac17$. El ángulo es pequeño, unos $8^\circ$.
+ Si son tangentes entre sí :: Se tocan en el mismo punto y con la misma pendiente. Son dos ecuaciones: alturas iguales y derivadas iguales.
@G dsup
+ Derivar varias veces :: Si derivas una vez obtienes $f'$. Si derivas el resultado, $f''$. Si $f$ es posición, $f'$ es velocidad y $f''$ es aceleración.
+ Un ejemplo :: $x^4\to4x^3\to12x^2\to24x\to24\to0$. Un polinomio se acaba.
+ Buscar el patrón :: Con $\frac1x=x^{-1}$: primera $-1x^{-2}$, segunda $2x^{-3}$, tercera $-6x^{-4}$. No hagas las cuentas a ciegas: mira signo, número y exponente por separado.
+ Escribe la fórmula :: El signo alterna: $(-1)^n$. Los números son $1,2,6$: factoriales, $n!=1\cdot2\cdots n$. El exponente es $n+1$. Queda $\dfrac{(-1)^nn!}{x^{n+1}}$.
@G dfrac
+ El problema :: $\dfrac{1}{x^2-1}$ derivada muchas veces se vuelve enorme. Conviene partirla en dos fracciones simples.
+ Factoriza abajo :: $x^2-1=(x-1)(x+1)$.
+ Pártela :: Busca $\dfrac{A}{x-1}+\dfrac{B}{x+1}$. Para que sumen lo mismo: $A(x+1)+B(x-1)=1$. Con $x=1$: $2A=1$. Con $x=-1$: $-2B=1$. Entonces $A=\frac12$ y $B=-\frac12$.
+ Deriva cada una :: Cada pedazo es como $\frac1x$ movido de lugar, y su patrón ya lo conoces: $\dfrac{(-1)^nn!}{(x-1)^{n+1}}$ y lo mismo con $x+1$.
@G leib
+ Producto derivado muchas veces :: La regla del producto aplicada dos veces da $f''g+2f'g'+fg''$. Los números $1,2,1$ son los mismos de $(p+q)^2$.
+ El patrón :: En la tercera salen $1,3,3,1$. Son los números del triángulo de Pascal. $\binom nk$ es la manera de escribirlos: $\binom32=3$.
+ Por qué conviene :: Si un factor es $x$, su primera derivada es $1$ y la segunda ya es $0$. Casi todos los sumandos desaparecen.
+ Un ejemplo :: $(xe^x)$ derivada $5$ veces: $x\cdot e^x+5\cdot1\cdot e^x=(x+5)e^x$.
@G rmet
+ Cosas que cambian juntas :: Una escalera de $5$ m resbala. Si la base se aleja de la pared, la punta baja. Las dos rapideces están relacionadas. :: escalera
+ Anota qué sabes y qué buscas :: Sabes que la base se aleja a $1$ m/s: $\frac{dx}{dt}=1$. Buscas qué tan rápido baja la punta, $\frac{dy}{dt}$, cuando $x=3$. $\frac{dx}{dt}$ se lee "cuánto cambia $x$ por segundo".
+ Halla la ecuación :: Es un triángulo rectángulo: $x^2+y^2=5^2$. Cuando $x=3$: $9+y^2=25$, así que $y=4$.
+ Deriva respecto del tiempo :: $2x\frac{dx}{dt}+2y\frac{dy}{dt}=0$. Todavía no pongas números.
+ Ahora sí reemplaza :: $2(3)(1)+2(4)\frac{dy}{dt}=0$. Entonces $8\frac{dy}{dt}=-6$ y $\frac{dy}{dt}=-\frac34$. El menos dice que baja, a $0{,}75$ m/s.
@G rgeo
+ Elige la fórmula del dibujo :: Esfera, cono, Pitágoras o triángulos semejantes. Dibuja siempre: el dibujo te dice cuál usar.
+ El tanque cónico :: El tanque tiene radio $4$ y altura $12$. El agua forma un cono más pequeño, con radio $r$ y altura $h$. :: cono
+ Usa semejanza :: Los dos conos tienen la misma forma: $\dfrac rh=\dfrac{4}{12}=\dfrac13$. Entonces $r=\dfrac h3$. Así te quedas con una sola variable.
+ Reemplaza en el volumen :: $V=\dfrac13\pi r^2h=\dfrac13\pi\cdot\dfrac{h^2}{9}\cdot h=\dfrac{\pi h^3}{27}$. Recién ahora derivas respecto de $t$: $\dfrac{dV}{dt}=\dfrac{\pi h^2}{9}\cdot\dfrac{dh}{dt}$.
@G rol
+ La idea :: Si sales de una altura y terminas en la misma altura, sin saltos ni esquinas, en algún momento dejaste de subir o de bajar. Ahí la pendiente es $0$. :: rolle
+ Qué significan los nombres :: $a$ y $b$ son el inicio y el final del tramo en el eje $x$. $c$ es el lugar, entre ellos, donde la tangente es horizontal.
+ Un ejemplo :: $f(x)=x^2-4x+5$ entre $a=0$ y $b=4$. $f(0)=5$ y $f(4)=16-16+5=5$. Alturas iguales. Deriva: $2x-4=0$, entonces $c=2$.
+ Para contar raíces :: Una raíz es donde la curva cruza el eje $x$. Entre dos raíces la altura empieza y termina en $0$, y Rolle exige una pendiente cero. Si $f'$ nunca es cero, no puede haber dos raíces.
@G tvm
+ La idea :: Si en un viaje tu velocidad promedio fue $60$ km/h, en algún instante el velocímetro marcó exactamente $60$.
+ En la gráfica :: La recta que une el inicio $A$ con el final $B$ tiene cierta pendiente. En algún lugar $c$ la tangente es paralela a esa recta. :: tvm
+ Calcula la pendiente promedio :: $f(x)=x^2$ entre $a=0$ y $b=2$: subió de $0$ a $4$ y avanzó $2$. Pendiente $\dfrac42=2$.
+ Busca el lugar $c$ :: Iguala la derivada a ese número: $2c=2$, entonces $c=1$. Está entre $0$ y $2$, así que sirve.
@G lh
+ Primero reemplaza :: Para calcular un límite, pon el número. En $\dfrac{x^2-4}{x-2}$ con $x=2$ sale $\dfrac00$. Eso no es la respuesta: significa "todavía no se sabe". Se llama forma indeterminada.
+ La regla :: Solo si sale $\frac00$ o $\frac\infty\infty$: deriva lo de arriba, deriva lo de abajo, cada uno por su lado, y vuelve a reemplazar.
+ Hazlo :: Arriba: $2x$. Abajo: $1$. Con $x=2$: $\dfrac41=4$.
+ Si vuelve a salir $\frac00$ :: Repite. Si sale un número, paraste: esa es la respuesta. No sigas derivando.
@G lhi
+ Otras formas que no se saben :: $0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$ e $\infty^0$ tampoco tienen valor directo. Hay que convertirlas en fracción.
+ Producto $0\cdot\infty$ :: Baja un factor al denominador. $x\ln x$ se escribe $\dfrac{\ln x}{1/x}$. Ya es $\frac{\infty}{\infty}$ y puedes usar L'Hospital.
+ Resta $\infty-\infty$ :: Junta las dos fracciones con común denominador y tendrás una sola.
+ Exponentes :: En $(1+2x)^{1/x}$, con $x\to0$, sale $1^\infty$. Usa el atajo $e^{\lim g(f-1)}$: aquí $f=1+2x$ y $g=\frac1x$. $\dfrac1x\cdot2x=2$. Respuesta: $e^2$.
@G cre
+ La derivada dice si sube o baja :: $f'$ positiva: la curva sube. $f'$ negativa: baja. $f'$ cero: está un instante horizontal. Mira la curva de $x^3-3x$. :: extre
+ Encuentra los lugares especiales :: Deriva: $3x^2-3$. Iguala a cero: $x^2=1$, así que $x=1$ y $x=-1$. Se llaman puntos críticos.
+ Prueba un número en cada tramo :: Antes de $-1$, prueba $x=-2$: $3\cdot4-3=9$, positivo, sube. Entre ellos, prueba $0$: $-3$, baja. Después de $1$, prueba $2$: $9$, sube.
+ Concluye :: En $-1$ pasó de subir a bajar: es una cima, máximo relativo. En $1$ pasó de bajar a subir: es un valle, mínimo relativo.
@G conc
+ Dos formas de curvarse :: Como una taza (cóncava hacia arriba) o como un paraguas (cóncava hacia abajo). La segunda derivada te lo dice: positiva, taza; negativa, paraguas. :: conca
+ El punto de inflexión :: Es donde cambia de paraguas a taza o al revés. Con $x^3-3x$: $f''(x)=6x$. Es negativa antes de $0$ y positiva después. Cambia en $x=0$.
+ Atajo para cimas y valles :: En un punto con $f'=0$, mira $f''$. En $x=1$: $f''=6$, positiva, taza: es un valle. En $x=-1$: $f''=-6$, paraguas: es una cima.
@G abso
+ El más alto de todo el tramo :: Ahora solo miras un pedazo, por ejemplo de $x=0$ a $x=3$. Buscas el punto más alto y el más bajo de ese pedazo. :: absol
+ Solo hay tres candidatos :: El inicio, el final y los puntos críticos que estén adentro. No tienes que buscar en ninguna otra parte.
+ Haz una lista :: $f(x)=x^3-3x+1$. Crítico adentro: $x=1$. Alturas: $f(0)=1$, $f(1)=-1$, $f(3)=19$.
+ Compara :: El mayor es $19$ y el menor $-1$. Terminaste.
@G opt
+ Qué es optimizar :: Encontrar lo más grande o lo más pequeño posible: más área, menos costo, menos material.
+ Dibuja y nombra :: Tienes $200$ m de malla para cercar un terreno junto a un río. Los lados que salen del río miden $x$. Al lado de enfrente le queda $200-2x$. :: cerca
+ Escribe lo que quieres maximizar :: Área es base por altura: $A=x(200-2x)=200x-2x^2$. Debe quedar una sola letra.
+ Deriva e iguala a cero :: $200-4x=0$, entonces $x=50$. Antes de $50$ el área sube y después baja: es un máximo.
+ Responde lo que preguntan :: Lados: $50$ m y $100$ m. Área: $5000$ m². Lee otra vez el enunciado: ¿pedía el lado o el área?
`;

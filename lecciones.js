/* Teoría desde cero. Cada línea es una pantalla:
   @G id                              ficha de teoría
   + título :: texto :: visual        visual: nombre de figura (figuras.js) o pizarra "= tex ~ nota ;; tex ~ nota"
   * regla                            se muestra arriba en los pasos siguientes, hasta la próxima *
   ! qué memorizar :: cómo recordarlo pantalla "Apréndelo de memoria" */
window.LEC = String.raw`
@G base
+ Qué es una función :: Una función es una regla que recibe un número y entrega otro. La escribimos $f(x)$. La $x$ es el número que entra y $f(x)$ es el que sale. :: maq
* $f(x)=x^2$ significa $x\times x$: multiplica el número por sí mismo.
+ La regla $f(x)=x^2$ :: El 2 pequeño de arriba dice cuántas veces se multiplica el número por sí mismo. Entonces $x^2$ significa $x\times x$. No es $x\times2$. :: = x^2=x\times x ~ la regla: el número por sí mismo ;; 5^2=5\times5=25 ~ correcto ;; 5\times2=10 ~ esto es otra cosa
+ Por qué $f(3)=9$ :: $f(3)$ quiere decir: "aplica la regla al 3". Donde veas $x$, escribe 3. Luego haz la multiplicación. Se lee "f de 3 es igual a 9". :: = f(x)=x\times x ~ la regla ;; f(3)=3\times3 ~ cambiamos cada x por 3 ;; f(3)=9 ~ porque 3 veces 3 es 9
+ Hazlo con más números :: Repite lo mismo con otros valores. Fíjate en el $-2$: menos por menos da más, por eso sale $4$ positivo. :: = f(0)=0\times0=0 ;; f(1)=1\times1=1 ;; f(2)=2\times2=4 ;; f(-2)=(-2)\times(-2)=4
+ Del número al punto :: Cada pareja "entra, sale" es un punto. Si entra 3 y sale 9, camina 3 a la derecha y sube 9. Ese es el punto $(3;\,9)$. Al unir todos los puntos aparece la curva. :: leer
+ La inclinación depende del lugar :: Piensa en una carretera con curvas y subidas. "¿Qué tan empinada es?" no se puede responder sin decir en qué kilómetro. Con una curva pasa igual: hay que decir en qué valor de $x$. :: varia
+ Quién es $a$ :: $a$ es el valor de $x$ donde calculamos la pendiente: el "kilómetro" que elegimos. $x$ puede ser cualquier número; $a$ es uno ya elegido y fijo. Aquí $a=1$. Su altura es $f(1)=1\times1=1$, así que el punto es $P(1;\,1)$. :: punto
* $\text{pendiente}=\dfrac{\text{lo que sube}}{\text{lo que avanza}}$
+ Qué es la pendiente :: Mide qué tan inclinada está una recta: cuánto sube por cada paso que avanza. Para ir de $(0;1)$ a $(2;5)$ avanzas $2-0=2$ y subes $5-1=4$. La pendiente es $4\div2=2$. :: pend
+ Cómo se lee una pendiente :: Positiva: la recta sube. Negativa: la recta baja. Cero: la recta es horizontal. Siempre se mira de izquierda a derecha. :: tipos
* $f(x)=mx+b$. $m$: pendiente. $b$: altura donde corta al eje $y$.
+ Cómo es la gráfica de una recta :: Toda recta que no es vertical tiene una función de la forma $f(x)=mx+b$. El número solo, $b$, es la altura donde corta al eje $y$. El que multiplica a $x$, $m$, es la pendiente: toma dos puntos cualesquiera y divide lo que sube entre lo que avanza. :: grecta
+ Ejemplo: la recta $f(x)=2x+1$ :: Compara con $mx+b$. El número solo es $b=1$: corta al eje $y$ en $1$. El que multiplica a la $x$ es $m=2$: por cada paso que avanza, sube $2$. :: rrecta
+ Cómo dibujar una recta :: Bastan dos puntos. Elige dos valores de $x$, calcula sus alturas y une los puntos con una regla. Con $x=0$ sale $2\times0+1=1$: punto $(0;1)$. Con $x=2$ sale $2\times2+1=5$: punto $(2;5)$. :: rrecta2
* $\text{pendiente}=\dfrac{\text{lo que sube}}{\text{lo que avanza}}$
+ Para qué sirve la derivada :: En una recta la inclinación es siempre la misma. En una curva cambia en cada lugar. La derivada te dice la inclinación exacta en el lugar que elijas. :: varia
! $\text{pendiente}=\dfrac{y_2-y_1}{x_2-x_1}$ :: Lo que sube entre lo que avanza. Las $y$ van arriba porque la altura es "subir". Resta en el mismo orden arriba y abajo.
! $f(x)=mx+b$ :: Es la función de una recta. $m$ es la pendiente y $b$ es la altura donde corta al eje $y$: ahí $x=0$.
@G def
* Curva: $f(x)=x\times x$. Pendiente: lo que sube entre lo que avanza.
+ El objetivo :: Queremos saber qué tan inclinada está la curva $f(x)=x^2$ justo en $a=1$. La altura ahí es $f(1)=1\times1=1$, así que el punto es $P(1;1)$. Problema: para una pendiente se necesitan dos puntos y solo tenemos uno. :: punto
* Curva: $f(x)=x\times x$. Pendiente: lo que sube entre lo que avanza. $h$: cuánto avanzas desde $a$.
+ Pide prestado otro punto :: Avanzamos una distancia que llamamos $h$. Con $h=2$ llegamos a $1+2=3$. La altura ahí es $f(3)=3\times3=9$. Ese segundo punto es $Q(3;9)$. La recta que une $P$ y $Q$ se llama secante. :: sec2
+ La pendiente de esa secante :: Resta alturas para saber cuánto subió, y divide entre lo que avanzó. Esta pendiente todavía no es la que buscamos, porque $Q$ está lejos de $P$. :: = \text{sube: }9-1=8 ~ altura de Q menos altura de P ;; \text{avanza: }3-1=2 ~ es la distancia h ;; \text{pendiente}=\frac82=4
+ Acerca Q :: Ahora $h=1$. Llegamos a $1+1=2$, con altura $2\times2=4$. Sube $4-1=3$ y avanza $1$. Pendiente: $3\div1=3$. La secante ya se parece más a la curva cerca de $P$. :: sec1
+ Acércalo más :: Con $h=0{,}5$ llegamos a $1{,}5$, con altura $1{,}5\times1{,}5=2{,}25$. Sube $2{,}25-1=1{,}25$ y avanza $0{,}5$. Pendiente: $1{,}25\div0{,}5=2{,}5$. :: sec05
+ Descubre el patrón :: Debajo de cada gráfico está su cuenta: lo que sube (azul) entre lo que avanza (verde). Mientras más pequeño es $h$, más se acerca $Q$ a $P$ y la pendiente al $2$. :: casos
+ Qué significa "$h$ tiende a cero" :: Aquí la altura es la pendiente de la secante. Por la derecha, $h$ es $1$, $0{,}5$, $0{,}1$… Por la izquierda es negativo: $-1$, $-0{,}5$, $-0{,}1$… Por los dos lados la pendiente se acerca a $2$. En $h=0$ hay un hueco: $P$ y $Q$ serían el mismo punto y saldría $0\div0$. Por eso $h$ se acerca a $0$ todo lo que quieras, pero nunca vale $0$. :: limh
* $h\to0$: $h$ se acerca a $0$ tanto como quieras, sin llegar a ser $0$.
+ Cómo se escribe un límite :: Mira las pendientes: con $h=1$ sale $3$, con $h=0{,}1$ sale $2{,}1$. Siempre es $2+h$. El número al que se acerca se llama **límite** y se escribe con un símbolo. El límite es exactamente $2$, no "casi 2": lo que es casi $2$ son las pendientes. :: = \lim ~ "límite": ¿a qué número se acerca? ;; h\to0 ~ va debajo: "cuando h tiende a cero" ;; 2+h ~ lo que calculas: la pendiente de la secante ;; \lim_{h\to0}(2+h)=2 ~ "el límite de 2 más h, cuando h tiende a cero, es 2"
* La derivada $f'(a)$ es la pendiente de la recta tangente cuando $x$ vale $a$.
+ Eso es la derivada :: Cuando $Q$ se pega a $P$, la secante se convierte en la recta tangente: la que toca la curva en $P$ con su misma inclinación. Su pendiente es $2$. Escribimos $f'(1)=2$ y se lee "f prima de 1 es 2". :: tang
* La comilla $'$ se lee "prima" y significa derivada: la pendiente de la curva.
+ Qué significa la comilla :: Mira bien la diferencia. $f(3)$ **sin** comilla es la altura de la curva en $x=3$. $f'(3)$ **con** comilla es su pendiente en $x=3$: cuánto sube ahí por cada paso. Se lee "f prima de 3". :: = f(x)=x^2 ;; f(3)=3\times3=9 ~ sin comilla: altura ;; f'(3)=6 ~ con comilla: pendiente
+ Otras formas de escribir lo mismo :: En los libros y en tu práctica verás varias escrituras. Todas dicen "derivada". Dos comillas, $f''$, significan derivar dos veces. :: = f'(x) ~ derivada de la función f ;; y' ~ derivada de y ;; (x^2)' ~ derivada de lo que está en el paréntesis ;; \frac{dy}{dx} ~ derivada de y respecto de x ;; f''(x) ~ derivada de la derivada
* Pendiente: lo que sube entre lo que avanza. $h$: cuánto avanzas desde $a$.
+ Las mismas ideas con letras :: En vez de $1$ escribe $a$. El segundo punto está en $a+h$. Las alturas son $f(a)$ y $f(a+h)$. Lo que sube es la resta de alturas y lo que avanza es $h$. :: partes
+ El límite, con letras :: Ya sabes leer $\lim\limits_{h\to0}$: "límite cuando h tiende a cero". Ahora se lo aplicamos a la pendiente de la secante escrita con letras. No ponemos $h=0$ desde el inicio porque saldría $0\div0$, que no tiene valor. :: = \frac{f(a+h)-f(a)}{h} ~ pendiente de la secante ;; f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h} ~ pendiente de la tangente
* $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$, con $f(x)=x^2$
+ Calcúlalo sin gráfico :: Con $f(x)=x^2$ y $a=1$. El objetivo es que la $h$ de abajo se cancele, porque es la que estorba. :: = \frac{(1+h)^2-1^2}{h} ~ alturas en 1+h y en 1 ;; \frac{1+2h+h^2-1}{h} ~ (1+h)(1+h)=1+2h+h² ;; \frac{2h+h^2}{h} ~ el 1 y el −1 se van ;; 2+h ~ divide cada término entre h ;; 2 ~ ahora sí, h se hace 0
+ Para cualquier lugar :: Si dejas $x$ en vez de $1$, obtienes una fórmula que sirve para todos los puntos. Por ejemplo, en $x=3$ la pendiente es $2\times3=6$. :: = \frac{(x+h)^2-x^2}{h} ;; \frac{x^2+2xh+h^2-x^2}{h} ~ desarrolla el cuadrado ;; 2x+h ~ x² se va y divides entre h ;; f'(x)=2x ~ cuando h se hace 0
! $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ :: Apréndela diciendo: "altura nueva menos altura vieja, entre lo que avancé, cuando avanzo casi nada". La piden en casi toda primera práctica.
! $f'(a)=\lim\limits_{x\to a}\dfrac{f(x)-f(a)}{x-a}$ :: Es la misma idea, llamando $x$ al segundo punto. Úsala cuando te dan un punto fijo.
! $f'(x)=y'=\dfrac{dy}{dx}$ :: Tres formas de escribir la derivada. La comilla se lee "prima". Sin comilla es la altura de la curva; con comilla, su pendiente.
@G disf
* $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$
+ Una derivada con disfraz :: A veces te dan un límite que parece difícil, pero es la definición de derivada escrita de otra forma. La pista: arriba hay una resta de $f$ y abajo algo que se hace cero. :: = \lim_{h\to0}\frac{f(a+h)-f(a)}{h}=f'(a) ~ la forma original
+ La condición que manda :: Lo que se le suma a $a$ dentro de $f$ tiene que ser igual a lo que está abajo. Si arriba dice $h$, abajo debe decir $h$. Es así porque la pendiente divide entre lo que realmente avanzaste. :: = \frac{f(a+\boxed{h})-f(a)}{\boxed{h}} ~ iguales: ya es f′(a) ;; \frac{f(a+\boxed{3h})-f(a)}{\boxed{h}} ~ distintos: hay que arreglar
+ Cómo se arregla :: Avanzaste $3h$, así que abajo necesitas $3h$. Para no cambiar el valor, multiplicas por $3$ arriba y abajo. El $3$ de arriba queda afuera. :: = \frac{f(a+3h)-f(a)}{h} ;; 3\cdot\frac{f(a+3h)-f(a)}{3h} ~ por 3 arriba y abajo ;; 3f'(a) ~ la fracción ya es la derivada
+ Compruébalo con números :: Toma $f(x)=x^2$ y $a=1$. Ya sabemos que $f'(1)=2$, así que debe salir $3\times2=6$. :: = \frac{(1+3h)^2-1}{h} ;; \frac{1+6h+9h^2-1}{h} ~ (1+3h)(1+3h) ;; 6+9h ~ divide entre h ;; 6 ~ con h = 0, coincide
! $\lim\limits_{h\to0}\dfrac{f(a+mh)-f(a+nh)}{h}=(m-n)f'(a)$ :: Resta los números que acompañan a $h$: primero menos segundo. Cuidado si el segundo es negativo: $3-(-1)=4$.
@G lat
* Hay derivada en $a$ solo si la pendiente por la izquierda y por la derecha son iguales.
+ Llega por los dos lados :: A un punto se llega por la izquierda ($h$ negativo) o por la derecha ($h$ positivo). Cada lado tiene su propia pendiente. :: abs
* $|x|=x$ si $x\ge0$; $|x|=-x$ si $x<0$. El valor absoluto quita el signo.
+ Recuerda el valor absoluto :: $|x|$ quita el signo. Si el número es positivo o cero, queda igual. Si es negativo, le cambias el signo. :: = |5|=5 ;; |-5|=5 ~ −(−5) ;; |x|=x ~ si x ≥ 0 ;; |x|=-x ~ si x < 0
+ La pendiente por la derecha :: Tomamos $f(x)=|x|$ y calculamos en $a=0$. Por la derecha $h$ es positivo, así que $|h|=h$. :: = \frac{|0+h|-|0|}{h}=\frac{h}{h}=1 ~ sube
+ La pendiente por la izquierda :: Por la izquierda $h$ es negativo, así que $|h|=-h$. :: = \frac{|0+h|-|0|}{h}=\frac{-h}{h}=-1 ~ baja
* Hay derivada en $a$ solo si la pendiente por la izquierda y por la derecha son iguales.
+ Decide :: Si los dos lados dan lo mismo, ese número es la derivada. Aquí salió $1$ y $-1$: son distintos. Entonces $f'(0)$ no existe. En la gráfica se ve como una esquina. :: abs
! $f'(a)$ existe solo si $f'_-(a)=f'_+(a)$ :: El signo $-$ pequeño es "por la izquierda" y el $+$ "por la derecha". Si no coinciden, escribe: "no es derivable en a".
@G cont
* Para que haya derivada: 1) las piezas se juntan y 2) tienen la misma pendiente.
+ Continua: sin levantar el lápiz :: Una función es continua en un punto si puedes dibujarla ahí sin saltos. En este gráfico, en $x=1$, la curva llega a altura $1$ y luego empieza en altura $2$: hay un salto. :: salto
+ Con salto no hay tangente :: Si la curva está rota, no hay una sola inclinación. Por eso, para que exista derivada se piden dos cosas en orden: primero que las piezas se junten y después que tengan la misma inclinación. :: suave
* $f(x)=x^2$ si $x\le1$; $f(x)=ax+b$ si $x>1$. Condiciones: 1) se juntan en $1$ y 2) misma pendiente.
+ Un problema típico :: Queremos que la función sea derivable en $x=1$. Tenemos dos incógnitas, $a$ y $b$. Hacen falta dos ecuaciones, una por cada condición. Aquí $a$ es un número por hallar; no es el valor de $x$ de las lecciones anteriores. :: = f(x)=\begin{cases}x^2, & x\le1\\ ax+b, & x>1\end{cases}
+ Condición 1: se juntan :: Pon $x=1$ en las dos piezas. Las alturas deben ser iguales. :: = 1^2=1 ~ altura de la primera pieza ;; a\cdot1+b=a+b ~ altura de la segunda ;; a+b=1 ~ primera ecuación
+ Condición 2: misma inclinación :: La pendiente de $x^2$ es $2x$, y en $1$ vale $2$. La pendiente de la recta $ax+b$ es el número que multiplica a $x$: $a$. :: = 2\cdot1=2 ~ inclinación de x² en 1 ;; a=2 ~ segunda ecuación ;; 2+b=1\Rightarrow b=-1 ~ reemplaza en la primera
! Derivable $\Rightarrow$ continua. Al revés, no siempre. :: Recuerda $|x|$: se dibuja sin levantar el lápiz, pero tiene una esquina en $0$ y ahí no hay derivada.
@G pot
+ Qué dice un exponente :: El número pequeño de arriba es el exponente: cuántas veces se multiplica la base. :: = x^3=x\cdot x\cdot x ;; x^2=x\cdot x ;; x^1=x ;; x^0=1 ~ por convenio, con x ≠ 0
* $(x^n)'=n\,x^{n-1}$: el exponente baja a multiplicar y arriba se resta $1$.
+ La receta :: Hallar la derivada con el límite cada vez sería larguísimo. Esta receta da el mismo resultado: el exponente baja a multiplicar, y arriba le restas $1$. :: = x^3 ;; 3\,x^{3-1} ~ baja el 3 y resta 1 arriba ;; 3x^2
+ Cómo se escribe :: La comilla después del paréntesis significa "derivada de lo que está adentro". Se lee: "la derivada de equis al cubo es tres equis al cuadrado". :: = (x^3)'=3x^2 ~ con comilla: ya es la derivada ;; x^3 ~ sin comilla: la función original
+ Comprueba que coincide :: Con el límite hallamos que la derivada de $x^2$ es $2x$. La receta da lo mismo. :: = x^2\ \to\ 2x^{2-1}=2x^1=2x ~ igual que antes
+ Si hay un número adelante :: El número que multiplica se queda y al final se multiplica con el que bajó. :: = 5x^4 ;; 5\cdot4x^{4-1} ~ el 5 espera; baja el 4 ;; 20x^3 ~ 5 × 4 = 20
+ $x$ sola y números solos :: La recta $y=x$ sube $1$ por cada $1$: su derivada es $1$. Un número solo, como $7$, es una recta horizontal: su derivada es $0$. :: = (x)'=1 ;; (7)'=0 ;; (5x)'=5
+ Sumas y restas :: Se deriva cada término por separado y se respetan los signos. :: = f(x)=x^3+5x-7 ;; f'(x)=3x^2+5-0 ;; f'(x)=3x^2+5
+ Fracciones y raíces :: La receta necesita un exponente. Por eso primero se reescribe: si $x$ está abajo, sube con exponente negativo; la raíz cuadrada es exponente $\frac12$. :: = \frac1x=x^{-1}\to-1x^{-1-1}=-x^{-2}=-\frac{1}{x^2} ;; \sqrt x=x^{1/2}\to\tfrac12x^{1/2-1}=\tfrac12x^{-1/2}=\frac{1}{2\sqrt x}
! $(x^n)'=n\,x^{n-1}$ :: "Baja el exponente y resta uno". Sirve con positivos, negativos y fracciones.
! $(\sqrt x)'=\dfrac{1}{2\sqrt x}\qquad\left(\dfrac1x\right)'=-\dfrac{1}{x^2}$ :: Salen de la receta, pero aparecen tanto que conviene saberlas al instante.
@G prod
* $(fg)'=f'g+fg'$: derivo el primero y dejo el segundo, más dejo el primero y derivo el segundo.
+ Cuándo se usa :: Cuando dos expresiones con $x$ se multiplican. Si una es solo un número, no hace falta. :: = x^2(x+1) ~ dos expresiones con x: regla del producto ;; 5x^3 ~ solo un número: el 5 espera
+ De dónde sale :: Imagina un rectángulo de lados $f$ y $g$. Si ambos crecen un poquito, el área gana dos franjas: una por cada lado que creció. Por eso la regla tiene dos sumandos. :: rect
+ La regla en palabras :: Derivada del primero por el segundo tal cual, más el primero tal cual por la derivada del segundo. :: = (f\cdot g)'=f'\cdot g+f\cdot g'
+ Prepara las cuatro piezas :: Antes de armar, escribe cada función y su derivada. Así no te pierdes. :: = f=x^2 ;; f'=2x ;; g=x+1 ;; g'=1
+ Arma y simplifica :: Reemplaza las piezas y junta términos semejantes. :: = 2x\,(x+1)+x^2\cdot1 ~ f′g + fg′ ;; 2x^2+2x+x^2 ~ reparte el 2x ;; 3x^2+2x ~ 2x² + x² = 3x²
+ Comprueba que es verdad :: Multiplica primero y deriva después. Debe salir igual. Si solo multiplicas las derivadas, $2x\cdot1=2x$, sale mal. :: = x^2(x+1)=x^3+x^2 ;; (x^3+x^2)'=3x^2+2x ~ coincide
! $(fg)'=f'g+fg'$ :: "Derivo el primero, dejo el segundo; más, dejo el primero, derivo el segundo." Nunca es $f'\cdot g'$.
@G coc
* $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$, con $f$ arriba y $g$ abajo.
+ Cuándo se usa :: Cuando hay $x$ arriba y abajo en una fracción. A lo de arriba lo llamamos $f$ y a lo de abajo $g$. :: = \frac{2x+1}{x-3}\qquad f=2x+1,\quad g=x-3
+ Prepara las cuatro piezas :: Deriva arriba y abajo por separado. :: = f=2x+1 ;; f'=2 ;; g=x-3 ;; g'=1
+ Arma la fórmula :: Arriba hay una resta y el orden importa: empieza derivando el de arriba. Abajo va $g$ al cuadrado. :: = \frac{f'g-fg'}{g^2} ;; \frac{2(x-3)-(2x+1)\cdot1}{(x-3)^2} ~ reemplaza
+ Cuida el signo menos :: El menos cambia el signo de todo lo que está en el paréntesis: $-(2x+1)=-2x-1$. :: = 2(x-3)=2x-6 ;; -(2x+1)=-2x-1 ;; 2x-6-2x-1=-7 ;; f'(x)=\frac{-7}{(x-3)^2}
! $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$ :: "Derivo el de arriba por el de abajo, menos el de arriba por derivada del de abajo, todo sobre el de abajo al cuadrado".
@G simp
* Primero simplifica y después deriva con $(x^n)'=n\,x^{n-1}$.
+ Mira antes de derivar :: Una expresión larga a veces se vuelve corta. Si la simplificas primero, usas una regla fácil y te equivocas menos.
+ Reparte la división :: Si abajo hay un solo término, divide cada término de arriba entre él. :: = \frac{x^3+2x}{x} ;; \frac{x^3}{x}+\frac{2x}{x} ~ reparte ;; x^2+2 ~ simplifica (x ≠ 0) ;; f'(x)=2x
* $A^2-B^2=(A-B)(A+B)$. Primero simplifica y después deriva.
+ Factoriza y cancela :: Factorizar es escribir como multiplicación. $x^2-9$ es una diferencia de cuadrados, porque $9=3^2$. Si el mismo factor está arriba y abajo, se cancela. :: = \frac{x^2-9}{x-3} ;; \frac{(x-3)(x+3)}{x-3} ;; x+3 ~ con x ≠ 3 ;; f'(x)=1
! $A^2-B^2=(A-B)(A+B)$ :: Diferencia de cuadrados: resta por suma. Es la factorización que más aparece.
! $A^3-B^3=(A-B)(A^2+AB+B^2)$ :: Diferencia de cubos. En el segundo paréntesis todo es positivo si el primero es resta.
@G tri
* El coseno dice cuánto está a la derecha; el seno, cuánto está arriba.
+ Qué son seno y coseno :: En una circunferencia de radio $1$, un ángulo marca un punto. El coseno es cuánto está a la derecha y el seno cuánto está arriba. Por eso siempre valen entre $-1$ y $1$. :: circ1
+ Los radianes :: En cálculo los ángulos se miden en radianes. Media vuelta, $180^\circ$, es $\pi$. Si no usas radianes, las derivadas no salen así. :: = 180^\circ=\pi ;; 90^\circ=\frac\pi2 ;; 60^\circ=\frac\pi3 ;; 45^\circ=\frac\pi4 ;; 30^\circ=\frac\pi6
* La derivada en un punto es la pendiente de la curva en ese punto.
+ Mira cómo se inclina el seno :: En $x=0$ sube con pendiente $1$. En la cima, $x=\frac\pi2$, está horizontal: pendiente $0$. En $x=\pi$ baja con pendiente $-1$. :: seno
+ Esas pendientes son el coseno :: Compara con los valores del coseno en los mismos lugares. Son exactamente los mismos. Por eso la derivada del seno es el coseno. :: = \cos0=1 ~ pendiente 1 ;; \cos\frac\pi2=0 ~ pendiente 0 ;; \cos\pi=-1 ~ pendiente −1
* $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$, $(\operatorname{sen}x)'=\cos x$, $(\cos x)'=-\operatorname{sen}x$
+ Las otras salen de estas dos :: La tangente es seno entre coseno. Con la regla del cociente se obtiene su derivada. Lo mismo pasa con cotangente, secante y cosecante. :: = \tan x=\frac{\operatorname{sen}x}{\cos x}\qquad\cot x=\frac{\cos x}{\operatorname{sen}x} ;; \sec x=\frac{1}{\cos x}\qquad\csc x=\frac{1}{\operatorname{sen}x}
! $(\operatorname{sen}x)'=\cos x\qquad(\cos x)'=-\operatorname{sen}x$ :: Las que empiezan con "co" llevan signo menos al derivar: coseno, cotangente y cosecante.
! $(\tan x)'=\sec^2x\qquad(\cot x)'=-\csc^2x$ :: Van en pareja: tangente con secante, cotangente con cosecante. La que empieza con "co" es negativa.
! $(\sec x)'=\sec x\tan x\qquad(\csc x)'=-\csc x\cot x$ :: Se repite la misma función y se multiplica por su compañera.
@G iden
* $\operatorname{sen}^2x+\cos^2x=1$
+ Qué es una identidad :: Es una igualdad que se cumple con cualquier ángulo. Sirve para cambiar una expresión larga por otra corta que vale lo mismo.
+ De dónde sale la principal :: En la circunferencia de radio $1$ hay un triángulo rectángulo con catetos $\cos x$ y $\operatorname{sen}x$, y lado mayor $1$. Pitágoras hace el resto. :: circ1
+ Cómo se usa :: Si aparece $\operatorname{sen}^2x+\cos^2x$, cámbialo por $1$. Aquí $\operatorname{sen}^2x$ significa $(\operatorname{sen}x)^2$. :: = \frac{\cos^2x+\operatorname{sen}^2x}{\cos^2x} ;; \frac{1}{\cos^2x} ~ arriba vale 1 ;; \sec^2x ~ porque sec x = 1 ÷ cos x
+ Si tu respuesta no está :: No la borres. En las alternativas suele estar la misma respuesta escrita con otra identidad. Prueba con ángulo doble o con la principal.
! $\operatorname{sen}^2x+\cos^2x=1\qquad1+\tan^2x=\sec^2x$ :: La segunda es la primera dividida entre $\cos^2x$. Si olvidas una, sácala de la otra.
! $\operatorname{sen}2x=2\operatorname{sen}x\cos x\qquad\cos2x=\cos^2x-\operatorname{sen}^2x$ :: Ángulo doble. Se usan para dejar la respuesta corta al final.
@G cad
* $\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$: derivada de afuera por derivada de adentro.
+ Una función dentro de otra :: En $(3x+1)^2$ hay un orden: primero calculas $3x+1$ y después elevas al cuadrado. Lo primero es "lo de adentro"; lo último, "lo de afuera". :: flujo
+ Cómo encontrar lo de afuera :: Pregúntate: si pusiera un número en $x$, ¿cuál sería la última operación que haría en la calculadora? Esa es la de afuera. :: = (3x+1)^2 ~ última operación: elevar al cuadrado ;; \operatorname{sen}(5x) ~ última: seno ;; \sqrt{x^2+4} ~ última: raíz
+ Por qué se multiplica :: Si lo de adentro cambia $3$ veces más rápido que $x$, y lo de afuera cambia $5$ veces más rápido que lo de adentro, el total cambia $5\times3=15$ veces más rápido. Los cambios se multiplican.
+ Paso 1: deriva lo de afuera :: Trata lo de adentro como una caja cerrada. La caja al cuadrado da $2$ por la caja. No la abras todavía. :: = (\square)^2\ \to\ 2\,\square ;; (3x+1)^2\ \to\ 2(3x+1)
+ Paso 2: multiplica por la de adentro :: La derivada de $3x+1$ es $3$. Ese es el factor que casi todos olvidan. :: = 2(3x+1)\cdot3 ;; 6(3x+1) ~ 2 × 3 = 6 ;; 18x+6
+ Comprueba :: Abre el cuadrado antes de derivar y compara. :: = (3x+1)^2=9x^2+6x+1 ;; (9x^2+6x+1)'=18x+6 ~ coincide
! $\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$ :: "Derivada de afuera, con lo de adentro intacto, por la derivada de lo de adentro".
! $(u^n)'=n\,u^{n-1}\,u'\qquad(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ :: Son las reglas de siempre, más el factor $u'$. La letra $u$ es "lo de adentro".
@G capas
* Deriva de afuera hacia adentro y multiplica todas las derivadas.
+ Como una cebolla :: Algunas funciones tienen tres capas. Se quitan una por una, de afuera hacia adentro, y se multiplica todo. :: = \operatorname{sen}^3(2x)=\big(\operatorname{sen}(2x)\big)^3 ~ así se ven las capas
+ Nombra las capas :: La última operación es elevar al cubo: esa es la de afuera. Luego está el seno. Al centro, $2x$. :: = \text{1. cubo} ;; \text{2. seno} ;; \text{3. }2x
+ Quita una por una :: En cada capa, lo que está más adentro queda intacto. :: = 3\operatorname{sen}^2(2x) ~ derivada del cubo ;; \cos(2x) ~ derivada del seno ;; 2 ~ derivada de 2x
+ Multiplica todo :: Junta los números: $3\times2=6$. :: = 3\operatorname{sen}^2(2x)\cdot\cos(2x)\cdot2 ;; 6\operatorname{sen}^2(2x)\cos(2x)
! $\operatorname{sen}^nu=(\operatorname{sen}u)^n$ :: El exponente pegado al seno afecta a todo el seno: siempre es la capa de afuera.
@G cadf
* $\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$: derivada de afuera por derivada de adentro.
+ Cuando no te dan la función :: A veces solo dicen "$f'(5)=3$" y nunca te muestran $f$. No falta nada: ese dato es suficiente si la pregunta pide justo ese valor.
+ Escribe la cadena con letras :: Sea $h(x)=f(x^2+1)$. Aquí $h$ es el nombre de una función. Afuera está $f$ y adentro $x^2+1$, cuya derivada es $2x$. :: = h'(x)=f'(x^2+1)\cdot2x
+ Pon el número :: Piden $h'(2)$. Calcula primero lo de adentro, porque eso te dice qué valor de $f'$ necesitas. :: = 2^2+1=5 ~ lo de adentro ;; 2\cdot2=4 ~ la derivada de adentro ;; h'(2)=f'(5)\cdot4 ;; h'(2)=3\cdot4=12
! $\big[f(kx)\big]'=k\,f'(kx)$ :: $f'$ se evalúa en lo de adentro, no en $x$. Y sale multiplicando el número $k$.
@G expo
+ La variable está arriba :: En $x^2$ la variable es la base. En $2^x$ la variable es el exponente. Son funciones distintas, por eso "bajar el exponente" aquí no sirve. :: = x^2:\ 1,\,4,\,9,\,16 ~ con x = 1, 2, 3, 4 ;; 2^x:\ 2,\,4,\,8,\,16 ~ se duplica cada vez
* En la curva $e^x$, la pendiente siempre es igual a la altura.
+ El número $e$ :: $e$ vale aproximadamente $2{,}718$. Es especial: en la curva $e^x$ la pendiente es igual a la altura en todos los puntos. :: expo
+ Por eso no cambia al derivar :: Si la pendiente siempre es igual a la altura, la derivada de $e^x$ es la misma $e^x$. :: = (e^x)'=e^x
* $(e^u)'=e^u\cdot u'$: copia la exponencial y multiplica por la derivada del exponente.
+ Si arriba hay algo más :: Es una función dentro de otra: se aplica la cadena. La exponencial queda igual y se multiplica por la derivada del exponente. :: = e^{3x}\ \to\ e^{3x}\cdot(3x)' ;; 3e^{3x}
* $(a^u)'=a^u\cdot\ln a\cdot u'$
+ Con otra base :: Para $2^x$ la pendiente es proporcional a la altura, pero no igual. El número que corrige es $\ln2\approx0{,}69$. :: = (2^x)'=2^x\cdot\ln2
! $(e^u)'=e^u\cdot u'$ :: Copia la exponencial completa y multiplica por la derivada del exponente.
! $(a^u)'=a^u\cdot\ln a\cdot u'$ :: Igual que la anterior, más el factor $\ln a$. Con $a=e$ ese factor vale $1$.
@G log
* $\ln x$ es el exponente que se le pone a $e$ para obtener $x$.
+ Qué pregunta el logaritmo :: $\ln x$ pregunta: "¿a qué exponente elevo $e$ para obtener $x$?". Solo acepta números positivos, porque $e$ elevado a algo nunca da cero ni negativo. :: = \ln1=0 ~ porque e⁰ = 1 ;; \ln e=1 ~ porque e¹ = e ;; \ln e^2=2 ~ porque e² = e²
* $(\ln x)'=\dfrac1x$
+ Su inclinación :: La curva sube cada vez más despacio. En $x=1$ su pendiente es $1$; en $x=2$ es $\frac12$; en $x=4$ es $\frac14$. El patrón es $\frac1x$. :: ln
* $(\ln u)'=\dfrac{u'}{u}$: derivada de adentro sobre lo de adentro.
+ Con algo adentro :: Por la cadena, se multiplica por la derivada de adentro. Queda: derivada de adentro arriba, lo de adentro abajo. :: = \ln(x^2+1) ;; \frac{1}{x^2+1}\cdot2x ~ afuera por adentro ;; \frac{2x}{x^2+1}
* $\ln(AB)=\ln A+\ln B$, $\ln A^r=r\ln A$, $(\ln u)'=\dfrac{u'}{u}$
+ Sepáralo antes de derivar :: El logaritmo convierte productos en sumas y divisiones en restas, y baja los exponentes. Derivar una suma es mucho más fácil que derivar un producto. :: = \ln(5x^3) ;; \ln5+\ln x^3 ~ producto → suma ;; \ln5+3\ln x ~ el exponente baja ;; 0+\frac3x ~ ln 5 es un número: deriva 0
! $(\ln u)'=\dfrac{u'}{u}$ :: "Derivada de adentro, sobre lo de adentro".
! $\ln(AB)=\ln A+\ln B\quad\ln\dfrac AB=\ln A-\ln B\quad\ln A^r=r\ln A$ :: Úsalas siempre antes de derivar. Ojo: $\ln(A+B)$ no se puede separar.
@G dlog
* $\ln A^r=r\ln A$: el logaritmo baja el exponente.
+ El problema de $x^x$ :: La variable está abajo y arriba. "Bajar el exponente" exige exponente fijo, y la regla de $a^x$ exige base fija. Ninguna sirve. El objetivo es bajar el exponente, y eso lo hace el logaritmo.
+ Aplica logaritmo a los dos lados :: Si dos cosas son iguales, sus logaritmos también. Ahora el exponente baja a multiplicar. :: = y=x^x ;; \ln y=\ln x^x ;; \ln y=x\cdot\ln x ~ ya es un producto común
* $(\ln y)'=\dfrac{y'}{y}$ y $(fg)'=f'g+fg'$
+ Deriva los dos lados :: A la izquierda, $y$ depende de $x$: por la regla del logaritmo sale $\frac{y'}{y}$. A la derecha hay un producto. :: = \frac{y'}{y}=1\cdot\ln x+x\cdot\frac1x ;; \frac{y'}{y}=\ln x+1 ~ x por 1/x es 1
+ Despeja $y'$ :: Buscamos $y'$, así que pasamos $y$ multiplicando. Luego cambiamos $y$ por lo que era. :: = y'=y(\ln x+1) ;; y'=x^x(\ln x+1)
! Pasos: 1) aplica $\ln$, 2) baja el exponente, 3) deriva, 4) multiplica por $y$ :: Úsalo cuando hay variable en la base y en el exponente. El paso 4 es el que más se olvida.
@G arc
* $\arctan x$ es el ángulo cuya tangente es $x$.
+ Qué pregunta un arco :: $\arctan x$ pregunta: "¿qué ángulo tiene tangente igual a $x$?". Es una función al revés: entra la tangente y sale el ángulo. :: = \tan\frac\pi4=1 ~ entra el ángulo, sale 1 ;; \arctan1=\frac\pi4 ~ entra 1, sale el ángulo
* $(\tan u)'=\sec^2u\cdot u'$ y $\sec^2y=1+\tan^2y$
+ De dónde sale su derivada :: Si $y=\arctan x$, entonces $\tan y=x$. Derivamos esa igualdad más simple y despejamos. :: = \tan y=x ;; \sec^2y\cdot y'=1 ~ deriva; y depende de x ;; y'=\frac{1}{\sec^2y}=\frac{1}{1+\tan^2y} ~ identidad ;; y'=\frac{1}{1+x^2} ~ porque tan y = x
* $(\arctan u)'=\dfrac{u'}{1+u^2}$
+ Con algo adentro :: Lo de adentro va al cuadrado abajo, y su derivada va arriba. :: = \arctan(5x) ;; u=5x,\quad u'=5,\quad u^2=25x^2 ;; \frac{5}{1+25x^2}
+ No confundas :: $\tan^{-1}x$ es otra forma de escribir $\arctan x$. No es $\frac{1}{\tan x}$. El $-1$ aquí significa "función inversa", no exponente.
! $(\arctan u)'=\dfrac{u'}{1+u^2}$ :: Arcotangente: suma y sin raíz.
! $(\arcsen u)'=\dfrac{u'}{\sqrt{1-u^2}}\qquad(\arccos u)'=-\dfrac{u'}{\sqrt{1-u^2}}$ :: Arcoseno: resta y con raíz. El arcocoseno es igual pero negativo.
@G finv
* La inversa intercambia entrada y salida.
+ La inversa deshace :: Si $f$ convierte $2$ en $4$, la inversa $f^{-1}$ convierte $4$ en $2$. Se intercambian la entrada y la salida. :: = f(2)=4 ;; f^{-1}(4)=2
+ Las pendientes se voltean :: Al intercambiar los ejes, "subir entre avanzar" se convierte en "avanzar entre subir". Por eso $4$ se vuelve $\frac14$. :: inversa
* $(f^{-1})'(b)=\dfrac{1}{f'(a)}$, donde $f(a)=b$
+ El objetivo :: Piden $(f^{-1})'(3)$ con $f(x)=x^3+x+1$. No conviene despejar la inversa: es muy difícil. Basta la pendiente de $f$ en el lugar correcto.
+ Busca el lugar correcto :: El $3$ es una salida de $f$. ¿Qué entrada produce $3$? Prueba números sencillos: $0$, $1$, $-1$. :: = f(0)=0+0+1=1 ~ no ;; f(1)=1+1+1=3 ~ sí: a = 1
+ Deriva y voltea :: Calcula la pendiente de $f$ en $1$ y luego toma su recíproco. :: = f'(x)=3x^2+1 ;; f'(1)=3\cdot1+1=4 ;; (f^{-1})'(3)=\frac14
! $(f^{-1})'(b)=\dfrac{1}{f'(a)}$, donde $f(a)=b$ :: Primero halla $a$, el número que entra en $f$ y da $b$. Después voltea $f'(a)$, nunca $f'(b)$.
@G finv2
* $(f^{-1})''(b)=-\dfrac{f''(a)}{[f'(a)]^3}$, donde $f(a)=b$
+ Qué piden :: $(f^{-1})''$ es la segunda derivada de la inversa: la derivada de su derivada. Se obtiene derivando $\frac{1}{f'(x)}$ y usando la cadena. El resultado es una fórmula con tres datos.
+ Reúne los tres datos :: Con $f(x)=x^3+x+1$ y $b=3$. El lugar es $a=1$, porque $f(1)=3$. :: = f'(x)=3x^2+1\ \Rightarrow\ f'(1)=4 ;; f''(x)=6x\ \Rightarrow\ f''(1)=6
+ Reemplaza :: El denominador va al cubo: $4\times4\times4=64$. :: = -\frac{f''(1)}{[f'(1)]^3}=-\frac{6}{64} ;; -\frac{3}{32} ~ divide arriba y abajo entre 2
! $(f^{-1})''(b)=-\dfrac{f''(a)}{[f'(a)]^3}$ :: Lleva un menos y un cubo. No es $\frac{1}{f''(a)}$.
@G impl
+ Cuando $y$ no está despejada :: En $x^2+y^2=25$ la $y$ está mezclada con la $x$. Es una circunferencia de radio $5$. Queremos la pendiente sin despejar $y$. :: circ
* Al derivar algo con $y$ aparece $y'$: $(y^2)'=2y\,y'$ y $(xy)'=y+xy'$.
+ La idea nueva :: $y$ cambia cuando $x$ cambia, así que $y$ es una función escondida. Al derivar algo con $y$ se usa la cadena y aparece el factor $y'$. :: = (x^2)'=2x ~ con x, lo de siempre ;; (y^2)'=2y\cdot y' ~ con y, aparece y′ ;; (xy)'=1\cdot y+x\cdot y' ~ producto
+ Deriva cada término :: Lo que haces a un lado lo haces al otro. El $25$ es un número fijo y su derivada es $0$. :: = x^2+y^2=25 ;; 2x+2y\,y'=0
+ Despeja $y'$ :: Nuestro objetivo es dejar $y'$ sola, como en cualquier ecuación. :: = 2y\,y'=-2x ~ 2x pasa restando ;; y'=\frac{-2x}{2y} ~ 2y pasa dividiendo ;; y'=-\frac xy
+ Usa el punto :: En $(3;4)$, $x=3$ y $y=4$. El resultado es negativo y en el gráfico la recta baja: tiene sentido. :: = y'=-\frac34
! $(y^n)'=n\,y^{n-1}\,y'\qquad(xy)'=y+xy'$ :: Cada vez que derives algo con $y$, pega un $y'$.
@G impl2
* $(fg)'=f'g+fg'$. Al derivar $y$ sale $y'$; al derivar $y'$ sale $y''$.
+ Derivar otra vez :: $y''$ es la derivada de $y'$. En vez de derivar la fracción, conviene derivar de nuevo la ecuación que ya tenías: es más corto. :: = x+y\,y'=0 ~ viene de x² + y² = 25, dividida entre 2
+ Deriva término a término :: $y\cdot y'$ es un producto de dos funciones: derivada de la primera por la segunda, más la primera por la derivada de la segunda. :: = 1+\big(y'\cdot y'+y\cdot y''\big)=0 ;; 1+(y')^2+y\,y''=0
+ Reemplaza el punto :: En $(3;4)$ ya sabemos que $y'=-\frac34$. Su cuadrado es $\frac{9}{16}$. :: = 1+\frac{9}{16}+4y''=0 ;; \frac{25}{16}+4y''=0 ~ 16/16 + 9/16
+ Despeja :: Pasa la fracción restando y divide entre $4$. :: = 4y''=-\frac{25}{16} ;; y''=-\frac{25}{64}
! $(y\,y')'=(y')^2+y\,y''$ :: Aparece en casi todos los ejercicios de $y''$ implícita. Olvidar $(y')^2$ es el error típico.
@G para
+ Un punto que se mueve :: $t$ es el tiempo. En cada instante, una fórmula da la posición horizontal $x$ y otra la altura $y$. Con $t=2$: $x=2^2=4$ y $y=2^3-3\cdot2=2$. :: param
* $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$: lo que sube entre lo que avanza.
+ La pendiente del camino :: $x'(t)$ dice qué tan rápido avanza a la derecha; $y'(t)$, qué tan rápido sube. La pendiente es subir entre avanzar. :: = \frac{dy}{dx}=\frac{y'(t)}{x'(t)}
+ Calcula :: Deriva cada fórmula respecto de $t$ y luego pon $t=2$. :: = x=t^2\Rightarrow x'=2t\to4 ;; y=t^3-3t\Rightarrow y'=3t^2-3\to9 ;; \frac{dy}{dx}=\frac94
+ La segunda derivada :: Es la derivada de la pendiente, pero respecto de $x$, no de $t$. Por eso, después de derivar respecto de $t$, se divide otra vez entre $x'(t)$. :: = \frac{d^2y}{dx^2}=\frac{\left(\frac{dy}{dx}\right)'_t}{x'(t)}
! $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$ :: La $y$ arriba, como en toda pendiente.
! $\dfrac{d^2y}{dx^2}=\dfrac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{x'(t)}$ :: Deriva la pendiente y divide otra vez entre $x'(t)$. No es $\frac{y''}{x''}$.
@G rtan
* Recta: $y-f(a)=f'(a)(x-a)$. La función da el punto y la derivada da la pendiente.
+ Qué necesitas :: Para escribir una recta bastan dos datos: un punto por donde pasa y su pendiente. La función da el punto y la derivada da la pendiente.
+ El punto :: Curva $y=x^2$ en $a=1$. Para el punto usa la función original. :: = f(1)=1\times1=1 ;; P(1;\,1)
+ La pendiente :: Para la pendiente usa la derivada. :: = f'(x)=2x ;; f'(1)=2\times1=2
+ Escribe la recta :: Pon el punto y la pendiente en la fórmula de la recta. Luego despeja $y$. :: = y-1=2(x-1) ;; y-1=2x-2 ~ reparte el 2 ;; y=2x-1 ~ suma 1 a ambos lados
* Pendiente de la normal: $-\dfrac{1}{f'(a)}$. Se voltea y se cambia el signo.
+ La recta normal :: Es la que cruza a la tangente formando un ángulo recto. Su pendiente se obtiene volteando y cambiando el signo: de $2$ pasa a $-\frac12$. :: normal
! $y-f(a)=f'(a)\,(x-a)$ :: Recta tangente. $f(a)$ es la altura del punto y $f'(a)$ la pendiente.
! $m_N=-\dfrac{1}{f'(a)}$ :: Pendiente de la normal: voltea y cambia el signo.
@G rext
* Tangente en $a$: $y-f(a)=f'(a)(x-a)$, con $f(x)=x^2$ y $f'(x)=2x$.
+ El punto está fuera :: Dan $y=x^2$ y el punto $(1;-3)$. Primero comprueba si está en la curva: $1\times1=1$, no $-3$. Está fuera. Desde ahí salen dos tangentes. :: exter
+ Por qué no usar $x=1$ :: La recta no toca la curva en $x=1$, sino en otro lugar que no conocemos. Llamamos $a$ a ese lugar. Todo se escribe con $a$. :: = (a;\,a^2) ~ punto de contacto ;; 2a ~ pendiente en ese punto
+ La condición :: La tangente en $a$ debe pasar por $(1;-3)$. Reemplaza $x=1$, $y=-3$ en su ecuación. :: = y-a^2=2a(x-a) ;; -3-a^2=2a(1-a) ~ pasa por (1; −3)
+ Resuelve :: Reparte, lleva todo a un lado y factoriza: busca dos números que multiplicados den $-3$ y sumados $-2$. Son $-3$ y $1$. :: = -3-a^2=2a-2a^2 ;; a^2-2a-3=0 ;; (a-3)(a+1)=0 ;; a=3\quad\text{o}\quad a=-1
+ Escribe las rectas :: Reemplaza cada $a$ en la ecuación de la tangente. :: = a=3:\ y-9=6(x-3)\Rightarrow y=6x-9 ;; a=-1:\ y-1=-2(x+1)\Rightarrow y=-2x-1
! Punto fuera de la curva: llama $a$ al contacto y exige que la tangente pase por el punto :: Primero comprueba siempre si el punto está en la curva. De eso depende todo el método.
@G rang
* $\tan\theta=\left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$, donde $m_1$ y $m_2$ son las pendientes.
+ Dos curvas que se cruzan :: $y=x^2$ y $y=x^3$ se cruzan en $(1;1)$. El ángulo entre las curvas es el ángulo entre sus tangentes en ese punto. :: angulo
+ Las dos pendientes :: Deriva cada curva y evalúa en $x=1$. :: = m_1=2x\to2\cdot1=2 ;; m_2=3x^2\to3\cdot1=3
+ La fórmula del ángulo :: Las barras quitan el signo, porque buscamos el ángulo agudo. :: = \tan\theta=\left|\frac{3-2}{1+3\cdot2}\right| ;; \tan\theta=\frac17 ~ unos 8°
* Dos curvas son tangentes si tienen la misma altura y la misma pendiente en ese punto.
+ Curvas tangentes entre sí :: Si dos curvas son tangentes, se tocan en el mismo punto y con la misma pendiente. Son dos condiciones, así que dan dos ecuaciones. :: = f(a)=g(a) ~ misma altura ;; f'(a)=g'(a) ~ misma pendiente
! $\tan\theta=\left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$ :: Resta arriba; uno más el producto abajo. Si abajo sale $0$, las curvas son perpendiculares.
@G dsup
* $(x^n)'=n\,x^{n-1}$, aplicada una y otra vez.
+ Derivar varias veces :: Si derivas $f$ obtienes $f'$. Si derivas $f'$ obtienes $f''$, y así. Si $f$ es la posición de un auto, $f'$ es su velocidad y $f''$ su aceleración. :: = x^4\to4x^3\to12x^2\to24x\to24\to0
+ Cuando piden la número $n$ :: No puedes derivar infinitas veces. El objetivo es descubrir un patrón. Calcula tres y no juntes las cuentas a ciegas. :: = f=x^{-1} ;; f'=-1\,x^{-2} ;; f''=(-1)(-2)x^{-3}=2x^{-3} ;; f'''=2(-3)x^{-4}=-6x^{-4}
+ Mira tres cosas por separado :: El signo alterna. Los números son $1,2,6$. El exponente siempre es uno más que el número de derivadas. :: = \text{signo: }-,+,-\ \to\ (-1)^n ;; 1,\ 2,\ 6\ \to\ n! ~ 1; 1·2; 1·2·3 ;; x^{-2},x^{-3},x^{-4}\ \to\ x^{-(n+1)}
+ Escribe la fórmula :: Junta las tres piezas. Compruébala con $n=1$: da $-\frac{1}{x^2}$, que es correcto. :: = f^{(n)}(x)=\frac{(-1)^n\,n!}{x^{n+1}}
! $\left(\dfrac{1}{x+a}\right)^{(n)}=\dfrac{(-1)^n\,n!}{(x+a)^{n+1}}$ :: Signo que alterna, factorial arriba, exponente uno más. $n!=1\cdot2\cdot3\cdots n$.
! $(e^{ax})^{(n)}=a^ne^{ax}\qquad(\operatorname{sen}ax)^{(n)}=a^n\operatorname{sen}\!\left(ax+\frac{n\pi}{2}\right)$ :: Cada derivada saca un factor $a$. En el seno, además, gira un cuarto de vuelta.
@G dfrac
* $\left(\dfrac{1}{x+a}\right)^{(n)}=\dfrac{(-1)^n\,n!}{(x+a)^{n+1}}$
+ El problema :: Derivar $\frac{1}{x^2-1}$ muchas veces se vuelve enorme. En cambio, ya sabemos derivar $\frac{1}{x-1}$ las veces que sea. Objetivo: partirla en fracciones así.
* $A^2-B^2=(A-B)(A+B)$
+ Factoriza abajo :: Es una diferencia de cuadrados, porque $1=1^2$. :: = x^2-1=(x-1)(x+1)
* La suma de las dos fracciones debe ser igual a la fracción original.
+ Plantea las piezas :: Buscamos dos números $A$ y $B$. Al sumar las fracciones, el numerador debe dar $1$. :: = \frac{1}{(x-1)(x+1)}=\frac{A}{x-1}+\frac{B}{x+1} ;; A(x+1)+B(x-1)=1
+ Halla $A$ y $B$ :: Elige valores de $x$ que hagan cero un paréntesis: así queda una sola incógnita. :: = x=1:\ 2A=1\Rightarrow A=\tfrac12 ;; x=-1:\ -2B=1\Rightarrow B=-\tfrac12
* $\left(\dfrac{1}{x+a}\right)^{(n)}=\dfrac{(-1)^n\,n!}{(x+a)^{n+1}}$
+ Deriva cada pieza :: Usa el patrón conocido en cada fracción y conserva el $\frac12$. :: = \frac{(-1)^nn!}{2}\left[\frac{1}{(x-1)^{n+1}}-\frac{1}{(x+1)^{n+1}}\right]
! $\dfrac{1}{(x-a)(x-b)}=\dfrac{1}{a-b}\left[\dfrac{1}{x-a}-\dfrac{1}{x-b}\right]$ :: Comprueba con $a=1$, $b=-1$: el factor es $\frac12$, como en el ejemplo.
@G leib
* $(fg)'=f'g+fg'$
+ Derivar un producto muchas veces :: Aplica la regla del producto dos veces y mira los números que quedan adelante. :: = (fg)'=f'g+fg' ~ 1, 1 ;; (fg)''=f''g+2f'g'+fg'' ~ 1, 2, 1
+ El patrón :: En la tercera salen $1,3,3,1$. Son los números del triángulo de Pascal. $\binom nk$ es la forma de escribirlos. :: = \binom n0=1 ;; \binom n1=n ;; \binom n2=\frac{n(n-1)}{2}
* $(fg)^{(n)}=\sum\limits_{k=0}^{n}\binom nkf^{(k)}g^{(n-k)}$
+ Por qué conviene :: Si un factor es $x$, su derivada es $1$ y la siguiente ya es $0$. Casi todos los sumandos desaparecen. Por eso se elige como primer factor el polinomio.
+ Un ejemplo :: Derivada número $5$ de $xe^x$. Solo sobreviven dos sumandos. La derivada de $e^x$ siempre es $e^x$. :: = \binom50x\,e^x+\binom51\cdot1\cdot e^x ;; xe^x+5e^x ;; (x+5)e^x
! $(fg)^{(n)}=\sum\limits_{k=0}^{n}\binom nkf^{(k)}g^{(n-k)}$ :: Se parece a $(a+b)^n$: las derivadas de $f$ suben mientras las de $g$ bajan.
@G rmet
* Orden: dibujo, datos, ecuación, derivar respecto de $t$ y, al final, reemplazar.
+ Cosas que cambian juntas :: Una escalera de $5$ m resbala. Si la base se aleja de la pared, la punta baja. Una rapidez obliga a la otra, y eso es lo que calculamos. :: escalera
+ Anota qué sabes y qué buscas :: $\frac{dx}{dt}$ se lee "cuánto cambia $x$ por cada segundo". Una razón es un dato y la otra es la pregunta. :: = \frac{dx}{dt}=1 ~ dato: la base se aleja a 1 m/s ;; \frac{dy}{dt}=\ ? ~ pregunta: qué tan rápido baja la punta ;; x=3 ~ el instante que nos piden
* Pitágoras: $x^2+y^2=L^2$, con $L=5$ m. Los números se reemplazan al final.
+ Halla la ecuación que las une :: Pared, piso y escalera forman un triángulo rectángulo. Pitágoras une a $x$ y $y$ en todo momento. :: = x^2+y^2=5^2 ;; 3^2+y^2=25 ~ en ese instante ;; y^2=16\Rightarrow y=4
+ Deriva respecto del tiempo :: $x$ y $y$ cambian con el tiempo, así que aparece $\frac{dx}{dt}$ y $\frac{dy}{dt}$. Todavía no pongas números: si los pones, dejarían de ser variables. :: = 2x\frac{dx}{dt}+2y\frac{dy}{dt}=0
+ Ahora sí, reemplaza :: El menos significa que la altura disminuye: la punta baja a $0{,}75$ m/s. :: = 2(3)(1)+2(4)\frac{dy}{dt}=0 ;; 6+8\frac{dy}{dt}=0 ;; \frac{dy}{dt}=-\frac68=-\frac34
! 1) Dibuja 2) Anota datos 3) Ecuación 4) Deriva respecto de $t$ 5) Reemplaza :: El orden es la clave. Reemplazar va siempre al final.
@G rgeo
+ El dibujo elige la fórmula :: ¿Hay un triángulo rectángulo? Pitágoras. ¿Dos triángulos con la misma forma? Semejanza. ¿Un recipiente? Volumen. ¿Un ángulo? Tangente.
* $V_{cono}=\dfrac13\pi r^2h$
+ El tanque cónico :: El tanque tiene radio $4$ y altura $12$. El agua forma un cono más pequeño, de radio $r$ y altura $h$. Los dos cambian mientras se llena. :: cono
* $V_{cono}=\dfrac13\pi r^2h$. Triángulos semejantes: $\dfrac rh=\dfrac{4}{12}$.
+ El objetivo: una sola variable :: El volumen tiene $r$ y $h$. Como piden $h$, eliminamos $r$. Los dos conos tienen la misma forma, así que sus proporciones son iguales. :: = \frac rh=\frac{4}{12}=\frac13 ;; r=\frac h3
+ Reemplaza en el volumen :: Ahora el volumen depende solo de $h$. :: = V=\tfrac13\pi r^2h ;; V=\tfrac13\pi\left(\frac h3\right)^2h ;; V=\frac{\pi h^3}{27} ~ 3 × 9 = 27
+ Deriva respecto de $t$ :: Usa la receta de potencias y agrega $\frac{dh}{dt}$, porque $h$ cambia con el tiempo. :: = \frac{dV}{dt}=\frac{3\pi h^2}{27}\cdot\frac{dh}{dt} ;; \frac{dV}{dt}=\frac{\pi h^2}{9}\cdot\frac{dh}{dt}
! $V_{esfera}=\frac43\pi r^3\qquad V_{cono}=\frac13\pi r^2h\qquad V_{cilindro}=\pi r^2h$ :: No te las darán en la práctica. El cono es un tercio del cilindro.
! $x^2+y^2=L^2$ (Pitágoras) :: Solo en triángulos rectángulos. $L$ es el lado más largo, frente al ángulo recto.
@G rol
* Rolle: sin saltos, sin esquinas y $f(a)=f(b)$; entonces hay un $c$ con $f'(c)=0$.
+ La idea :: Si empiezas y terminas a la misma altura, sin saltos ni esquinas, en algún momento dejaste de bajar para subir. Ahí la pendiente es $0$. :: rolle
+ Quién es quién :: $a$ y $b$ son el inicio y el final del tramo, sobre el eje $x$. $c$ es el lugar entre ellos donde la tangente es horizontal. :: rolle
+ Revisa las tres condiciones :: Con $f(x)=x^2-4x+5$ entre $0$ y $4$. Es un polinomio, así que no tiene saltos ni esquinas. Falta ver las alturas. :: = f(0)=0-0+5=5 ;; f(4)=16-16+5=5 ~ iguales: cumple
+ Halla $c$ :: Buscamos pendiente cero, así que igualamos la derivada a $0$. :: = f'(x)=2x-4 ;; 2c-4=0 ;; c=2 ~ está entre 0 y 4
+ Para contar raíces :: Una raíz es donde la curva cruza el eje $x$, es decir, altura $0$. Entre dos raíces, Rolle exige una pendiente cero. Si $f'$ nunca vale $0$, no puede haber dos raíces.
! Rolle: continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$ $\Rightarrow$ existe $c$ con $f'(c)=0$ :: Escribe las tres condiciones en tu práctica, aunque parezcan obvias: suelen dar puntaje.
@G tvm
* $f'(c)=\dfrac{f(b)-f(a)}{b-a}$: pendiente en $c$ igual a pendiente promedio.
+ La idea :: Si en un viaje tu velocidad promedio fue $60$ km/h, en algún instante el velocímetro marcó exactamente $60$. Eso dice el teorema.
+ En la gráfica :: La recta que une el inicio $A$ con el final $B$ da la pendiente promedio. En algún lugar $c$ la tangente es paralela a ella. :: tvm
+ La pendiente promedio :: $f(x)=x^2$ entre $a=0$ y $b=2$. Calcula las alturas y divide lo que sube entre lo que avanza. :: = f(0)=0,\quad f(2)=2\times2=4 ;; \frac{4-0}{2-0}=2
+ Busca el lugar :: Queremos una tangente con esa misma pendiente. Iguala la derivada a $2$. :: = f'(c)=2c ;; 2c=2 ;; c=1 ~ está entre 0 y 2: sirve
! $f'(c)=\dfrac{f(b)-f(a)}{b-a}$ :: Pendiente en un instante igual a pendiente promedio. Condiciones: continua en $[a,b]$ y derivable en $(a,b)$.
@G lh
* Si sale $\dfrac00$ o $\dfrac\infty\infty$: $\lim\dfrac fg=\lim\dfrac{f'}{g'}$
+ Primero reemplaza :: Para calcular un límite, empieza poniendo el número. Si sale un número normal, terminaste. :: = \lim_{x\to2}\frac{x^2-4}{x-2} ;; \frac{2^2-4}{2-2}=\frac00 ~ todavía no se sabe
+ Qué significa $\frac00$ :: No es cero ni infinito. Significa que arriba y abajo se hacen cero a la vez y hay que ver cuál llega más rápido. Se llama forma indeterminada.
+ La regla :: La rapidez con que cambia algo es su derivada. Por eso comparamos derivadas: arriba por su lado, abajo por su lado. No es la regla del cociente. :: = \frac{(x^2-4)'}{(x-2)'}=\frac{2x}{1} ;; \text{con }x=2:\ \frac41=4
+ Cuándo parar :: Si vuelve a salir $\frac00$, repite. En cuanto salga un número, esa es la respuesta. Si sigues derivando, te equivocas.
! Si sale $\frac00$ o $\frac\infty\infty$: $\lim\dfrac fg=\lim\dfrac{f'}{g'}$ :: Antes de usarla, escribe la forma que salió. Si no es una de esas dos, está prohibida.
@G lhi
* L'Hospital solo acepta $\dfrac00$ o $\dfrac\infty\infty$. Las otras formas se convierten primero.
+ Otras formas que no se saben :: L'Hospital solo acepta $\frac00$ y $\frac\infty\infty$. Si sale otra forma, el objetivo es convertirla en fracción. :: = 0\cdot\infty\qquad\infty-\infty ;; 1^\infty\qquad0^0\qquad\infty^0
+ Producto $0\cdot\infty$ :: Baja un factor al denominador volteándolo. Multiplicar por $x$ es igual que dividir entre $\frac1x$. :: = x\ln x=\frac{\ln x}{1/x} ~ ahora es ∞/∞ ;; \frac{1/x}{-1/x^2}=-x ~ deriva arriba y abajo ;; -x\to0 ~ cuando x → 0⁺
+ Resta $\infty-\infty$ :: Junta las fracciones con común denominador. Así queda una sola fracción, y puedes ver qué forma tiene. :: = \frac{1}{x}-\frac{1}{\operatorname{sen}x}=\frac{\operatorname{sen}x-x}{x\operatorname{sen}x} ~ ahora es 0/0
* Forma $1^\infty$: $\lim f^g=e^{\lim g(f-1)}$
+ Exponentes :: En $(1+2x)^{1/x}$ con $x\to0$ sale $1^\infty$. Para esa forma hay un atajo: el resultado es $e$ elevado a un límite más fácil. Aquí $f=1+2x$ y $g=\frac1x$. :: = \lim g\,(f-1)=\lim\frac1x\cdot2x=2 ;; \text{Respuesta: }e^2
! Forma $1^\infty$: $\lim f^g=e^{\lim g(f-1)}$ :: "e elevado al exponente por la base menos uno". Solo vale para $1^\infty$.
@G cre
* $f'>0$: sube. $f'<0$: baja. $f'=0$: horizontal.
+ La derivada dice si sube o baja :: Pendiente positiva: la curva sube. Negativa: baja. Cero: está un instante horizontal. :: extre
+ Encuentra los lugares especiales :: La curva solo puede cambiar de subir a bajar donde la pendiente es $0$ o no existe. Con $f(x)=x^3-3x$, iguala la derivada a cero. :: = f'(x)=3x^2-3 ;; 3x^2-3=0 ;; x^2=1 ;; x=1\ \text{o}\ x=-1 ~ puntos críticos
+ Prueba un número en cada tramo :: Los críticos parten el eje en tres tramos. En cada tramo el signo no cambia, así que basta probar un número. :: = f'(-2)=3\cdot4-3=9 ~ positivo: sube ;; f'(0)=0-3=-3 ~ negativo: baja ;; f'(2)=3\cdot4-3=9 ~ positivo: sube
+ Concluye :: En $x=-1$ pasa de subir a bajar: es una cima, un máximo relativo. En $x=1$ pasa de bajar a subir: es un valle, un mínimo relativo. :: extre
! $f'>0$: crece. $f'<0$: decrece. $f'$ de $+$ a $-$: máximo. De $-$ a $+$: mínimo :: Imagina el dibujo: subir y luego bajar deja una cima.
@G conc
* $f''>0$: taza. $f''<0$: paraguas.
+ Dos formas de curvarse :: Como una taza (cóncava hacia arriba) o como un paraguas (cóncava hacia abajo). Lo dice el signo de la segunda derivada. :: conca
+ Calcula la segunda derivada :: Con $f(x)=x^3-3x$, deriva dos veces y mira su signo. :: = f'(x)=3x^2-3 ;; f''(x)=6x ;; f''(-1)=-6 ~ negativa: paraguas ;; f''(1)=6 ~ positiva: taza
+ El punto de inflexión :: Es donde cambia de paraguas a taza o al revés. Para hallarlo, iguala $f''$ a cero y comprueba que el signo cambie. :: = 6x=0\Rightarrow x=0 ;; f(0)=0 ~ inflexión en (0; 0)
+ Atajo para cimas y valles :: En un punto crítico, si la curva es una taza, estás en el fondo: mínimo. Si es un paraguas, estás en la cima: máximo. :: conca
! $f''>0$: taza, mínimo. $f''<0$: paraguas, máximo :: Parece al revés, por eso confunde. Positivo sonríe y el valle está abajo.
@G abso
* Evalúa $f$ en los críticos de adentro y en los dos extremos, y compara.
+ El más alto de todo un tramo :: Ahora tomamos solo un pedazo de la curva, de $x=0$ a $x=3$. Buscamos su punto más alto y el más bajo. :: absol
+ Solo hay tres candidatos :: El más alto puede estar al inicio, al final o en un punto crítico de adentro. En ningún otro lugar, porque ahí la curva sigue subiendo o bajando.
+ Haz la lista :: Con $f(x)=x^3-3x+1$. El crítico $x=-1$ no sirve porque está fuera del tramo. :: = f(0)=0-0+1=1 ~ inicio ;; f(1)=1-3+1=-1 ~ crítico ;; f(3)=27-9+1=19 ~ final
+ Compara :: El mayor es $19$ y el menor es $-1$. No hace falta nada más. :: absol
! En $[a,b]$: evalúa $f$ en los críticos de adentro, en $a$ y en $b$, y compara :: El error típico es olvidar los extremos del tramo.
@G opt
* Orden: dibuja, escribe la función con una sola variable, deriva, iguala a $0$ y responde.
+ Qué es optimizar :: Encontrar lo más grande o lo más pequeño posible: más área, menos costo, menos material. Es buscar una cima o un valle, pero antes tú escribes la función.
+ Dibuja y nombra :: Hay $200$ m de malla para un terreno junto a un río, que no lleva malla. Los dos lados que salen del río miden $x$. Gastan $2x$ y para el otro lado quedan $200-2x$. :: cerca
+ Escribe lo que quieres maximizar :: Queremos el área, que es largo por ancho. Debe quedar con una sola letra, porque solo sabemos derivar respecto de una. :: = A=x\,(200-2x) ;; A=200x-2x^2
+ Busca la cima :: En la cima la pendiente es cero. :: = A'=200-4x ;; 200-4x=0 ;; x=50 ;; A''=-4<0 ~ paraguas: es máximo
+ Responde lo que preguntan :: Lee otra vez el enunciado: ¿piden el lado, las medidas o el área? :: = x=50\text{ m} ;; 200-2(50)=100\text{ m} ;; A=50\times100=5000\text{ m}^2
! Pasos: 1) dibuja 2) función a optimizar 3) una sola variable 4) deriva e iguala a $0$ 5) comprueba y responde :: Si te trabas, casi siempre es en el paso 3: busca el dato que relaciona las variables.
`;

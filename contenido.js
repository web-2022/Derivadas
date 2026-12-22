/* Contenido de Tangente. Formato por líneas:
   @U id :: título :: corto        unidad
   @T id :: título                 ficha de teoría (= fórmula, ! trampa, texto)
   @P id :: nivel :: teorías       ejercicio (Q enunciado, A correcta, X distractor ~ por qué falla, S paso)
   @F frente :: reverso            flashcard
   @R f :: f'                      par para relámpago y parejas
   @C enunciado                    caza del error (- paso, * paso con error, ! explicación, t teoría) */
window.RAW = String.raw`
@U def :: Definición y derivabilidad :: Definición
@T base :: Antes de empezar: función, punto y pendiente
= \text{pendiente}=\frac{\text{lo que sube}}{\text{lo que avanza}}=\frac{y_2-y_1}{x_2-x_1}
$a$ es el valor de $x$ donde calculas la pendiente. $f(a)$ es la altura de la curva en ese valor. El punto se escribe $(a,\,f(a))$.
! No confundas $a$ (el valor de $x$ que eliges) con $f(a)$ (la altura de la curva en ese valor).
@T def :: La derivada es un límite
La derivada mide qué tan rápido cambia $f$ en un punto. Geométricamente es la pendiente de la recta tangente: el valor al que tienden las pendientes de las secantes.
= f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}
Las dos formas son equivalentes. La primera conviene para hallar $f'(x)$ en general; la segunda, para un punto fijo y para reconocer límites que son derivadas disfrazadas.
! Si te piden "por definición", usar las reglas no da puntaje. Escribe el cociente, simplifica la $h$ y recién toma límite.
@T disf :: Límites que son derivadas disfrazadas
Si $f$ es derivable en $a$, reescribe el límite para que aparezca el cociente incremental.
= \lim_{h\to0}\frac{f(a+mh)-f(a+nh)}{h}=(m-n)\,f'(a)
Truco: suma y resta $f(a)$ en el numerador, separa en dos cocientes y ajusta cada denominador.
! El incremento de arriba y el de abajo deben ser iguales. Si arriba hay $3h$, abajo necesitas $3h$: multiplica y divide por 3.
@T lat :: Derivadas laterales
En los puntos donde la función cambia de regla (valor absoluto, función por tramos) se calculan por separado:
= f'_-(a)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}{h}
= f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}
$f$ es derivable en $a$ si y solo si ambas existen, son finitas e iguales. Si son distintas, la gráfica tiene un punto anguloso.
! No basta derivar cada tramo e igualar: primero comprueba que $f$ sea continua en $a$.
@T cont :: Derivable implica continua
= f\text{ derivable en }a\ \Rightarrow\ f\text{ continua en }a
El recíproco es falso: $|x|$ es continua en $0$ pero no derivable. Para hallar parámetros $a,b$ en una función por tramos planteas dos ecuaciones: continuidad y derivadas laterales iguales.
! Que $f'(a)$ exista no garantiza que $f'$ sea continua en $a$. El ejemplo clásico es $x^2\operatorname{sen}(1/x)$.
@P d1 :: 1 :: def
Q Usando la definición, calcula $f'(2)$ si $f(x)=x^2+3x$.
A $7$
X $10$ ~ Ese es $f(2)$, el valor de la función, no la pendiente.
X $4$ ~ Derivaste $x^2$ pero olvidaste el aporte de $3x$.
X $5$ ~ Sumaste $2+3$: falta evaluar $2x$ en $x=2$.
S Cociente: $\dfrac{(2+h)^2+3(2+h)-10}{h}$.
S Desarrolla: $4+4h+h^2+6+3h-10=7h+h^2$.
S Divide entre $h$: $7+h$. Cuando $h\to0$ queda $7$.
@P d2 :: 2 :: disf,def
Q Si $f$ es derivable en $a$, calcula $\displaystyle\lim_{h\to0}\frac{f(a+3h)-f(a-h)}{h}$.
A $4f'(a)$
X $2f'(a)$ ~ Restaste $3-1$, pero el segundo incremento es $-h$: la resta es $3-(-1)$.
X $3f'(a)$ ~ Solo contaste el primer incremento.
X $f'(a)$ ~ Ignoraste que los incrementos son $3h$ y $-h$, no $h$.
S Suma y resta $f(a)$: $\dfrac{f(a+3h)-f(a)}{h}-\dfrac{f(a-h)-f(a)}{h}$.
S Primer término: $3\cdot\dfrac{f(a+3h)-f(a)}{3h}\to3f'(a)$.
S Segundo término: $-(-1)\cdot\dfrac{f(a-h)-f(a)}{-h}\to+f'(a)$.
S Total: $3f'(a)+f'(a)=4f'(a)$.
@P d3 :: 2 :: lat
Q Sea $f(x)=|x^2-4|$. Halla $f'_-(2)$ y $f'_+(2)$.
A $-4$ y $4$
X $4$ y $-4$ ~ Invertiste los tramos: a la izquierda de 2, $x^2-4$ es negativo.
X $4$ y $4$ ~ Olvidaste el valor absoluto a la izquierda de 2.
X $0$ y $0$ ~ Confundiste $f(2)=0$ con la derivada.
S Cerca de $2$ por la izquierda $x^2-4<0$, entonces $f(x)=4-x^2$.
S $f'_-(2)=-2x\big|_{2}=-4$.
S Por la derecha $f(x)=x^2-4$, entonces $f'_+(2)=2x\big|_2=4$.
S Son distintas: $f$ no es derivable en $2$ (punto anguloso).
@P d4 :: 2 :: cont,lat
Q ¿Para qué $a$ y $b$ la función $f(x)=\begin{cases}x^2, & x\le1\\ ax+b, & x>1\end{cases}$ es derivable en $x=1$?
A $a=2,\ b=-1$
X $a=2,\ b=1$ ~ La pendiente está bien; revisa la continuidad: $a+b=1$.
X $a=1,\ b=0$ ~ Es continua, pero las laterales son $2$ y $1$.
X $a=2,\ b=0$ ~ Igualaste derivadas pero no impusiste continuidad.
S Continuidad en $1$: $1^2=a+b$.
S Derivadas laterales: $f'_-(1)=2$ y $f'_+(1)=a$. Luego $a=2$.
S Reemplaza: $b=1-2=-1$.
@P d5 :: 2 :: lat,def
Q Sea $f(x)=x|x|$. ¿Qué afirmación es correcta?
A $f'(0)=0$, pero $f''(0)$ no existe
X $f$ no es derivable en $0$ ~ El factor $x$ suaviza el pico de $|x|$: usa la definición.
X $f'(0)=0$ y $f''(0)=0$ ~ Revisa las laterales de $f'(x)=2|x|$ en $0$.
X $f'(0)=1$ ~ El cociente es $|h|$, y tiende a $0$.
S $f'(0)=\lim\limits_{h\to0}\dfrac{h|h|}{h}=\lim\limits_{h\to0}|h|=0$.
S Fuera de $0$: $f'(x)=2x$ si $x>0$ y $f'(x)=-2x$ si $x<0$. Es decir, $f'(x)=2|x|$.
S $2|x|$ tiene laterales $-2$ y $2$ en $0$, así que $f''(0)$ no existe.
@P d6 :: 3 :: cont,def
Q Sea $f(x)=x^2\operatorname{sen}\dfrac1x$ si $x\neq0$ y $f(0)=0$. Entonces:
A $f'(0)=0$ y $f'$ no es continua en $0$
X $f'(0)$ no existe ~ Aplica la definición: $h\operatorname{sen}(1/h)$ sí tiene límite.
X $f'(0)=0$ y $f'$ es continua en $0$ ~ Calcula $f'(x)$ para $x\ne0$: aparece $\cos(1/x)$, que oscila.
X $f$ no es continua en $0$ ~ $|f(x)|\le x^2\to0$, así que sí es continua.
S Por definición: $f'(0)=\lim\limits_{h\to0}\dfrac{h^2\operatorname{sen}(1/h)}{h}=\lim\limits_{h\to0}h\operatorname{sen}(1/h)$.
S Como $|h\operatorname{sen}(1/h)|\le|h|$, por el teorema del sándwich $f'(0)=0$.
S Para $x\ne0$: $f'(x)=2x\operatorname{sen}\frac1x-\cos\frac1x$.
S $\cos\frac1x$ no tiene límite en $0$, luego $f'$ no es continua ahí.
@P d7 :: 3 :: def
Q Si $f(x)=(x-1)(x-2)(x-3)\cdots(x-10)$, halla $f'(1)$.
A $-9!$
X $9!$ ~ Cuenta los signos: hay nueve factores negativos.
X $-10!$ ~ El factor $(x-1)$ se cancela: quedan nueve factores.
X $0$ ~ $f(1)=0$, pero eso no implica $f'(1)=0$.
S Usa $f'(1)=\lim\limits_{x\to1}\dfrac{f(x)-f(1)}{x-1}$ con $f(1)=0$.
S Se cancela $(x-1)$: $\lim\limits_{x\to1}(x-2)(x-3)\cdots(x-10)$.
S $=(-1)(-2)\cdots(-9)=(-1)^9\,9!=-9!$
@P d8 :: 3 :: def,disf
Q $f$ cumple $f(x+y)=f(x)+f(y)+2xy$ para todo $x,y$ real, y $f'(0)=3$. Halla $f'(x)$.
A $2x+3$
X $2x$ ~ Falta el término que aporta $f'(0)$.
X $3$ ~ Olvidaste el término $2xh$ al formar el cociente.
X $x^2+3x$ ~ Esa es $f(x)$, no su derivada.
S Con $x=y=0$: $f(0)=2f(0)$, luego $f(0)=0$.
S $\dfrac{f(x+h)-f(x)}{h}=\dfrac{f(h)+2xh}{h}=\dfrac{f(h)-f(0)}{h}+2x$.
S Toma límite: $f'(x)=f'(0)+2x=2x+3$.
@F ¿Con qué fórmula se calcula la derivada $f'(a)$? Usa un segundo punto que está a una distancia $h$ de $a$. :: $f'(a)=\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ :: Arriba está lo que sube la curva: altura en $a+h$ menos altura en $a$. Abajo, lo que avanzas: $h$. El límite acerca los dos puntos hasta obtener la pendiente exacta en $a$. :: partes
@F ¿Cómo se escribe $f'(a)$ si al segundo punto lo llamas $x$, en vez de $a+h$? :: $f'(a)=\lim\limits_{x\to a}\dfrac{f(x)-f(a)}{x-a}$ :: Es la misma idea: sube $f(x)-f(a)$ y avanza $x-a$. Como el segundo punto se llama $x$, acercarlo se escribe $x\to a$. :: tvm
@F Si una función tiene derivada en un punto, ¿es continua ahí? ¿Y si es continua, tiene derivada? :: Derivada $\Rightarrow$ continua: **sí**. Continua $\Rightarrow$ derivada: **no siempre**. :: Ejemplo: $|x|$ se dibuja sin levantar el lápiz, así que es continua en $0$. Pero ahí tiene una esquina y no hay una sola pendiente. :: abs
@F ¿Qué debe cumplirse por la izquierda y por la derecha para que exista $f'(a)$? :: $f'_-(a)=f'_+(a)$ :: El signo $-$ es la pendiente llegando por la izquierda y el $+$ por la derecha. Las dos deben existir y ser iguales. Si no, la gráfica tiene una esquina. :: abs
@F Calcula en función de $f'(a)$: $\lim\limits_{h\to0}\dfrac{f(a+mh)-f(a+nh)}{h}$ :: $(m-n)\,f'(a)$ :: Entre los dos puntos hay una distancia $mh-nh=(m-n)h$, pero abajo solo dice $h$. Por eso sobra el factor $m-n$. Ejemplo: con $3h$ y $-h$ sale $4f'(a)$.

@U reg :: Reglas de derivación :: Reglas
@T pot :: Potencia, suma y constante
= (x^n)'=n\,x^{n-1},\quad (cf)'=c\,f',\quad (f\pm g)'=f'\pm g'
Vale para cualquier exponente real. Convierte raíces y fracciones a potencias antes de derivar: $\sqrt x=x^{1/2}$, $\dfrac{1}{x^3}=x^{-3}$.
= (\sqrt x)'=\frac{1}{2\sqrt x},\qquad \left(\frac1x\right)'=-\frac{1}{x^2}
! Al bajar un exponente negativo, el nuevo es más negativo: $(x^{-2})'=-2x^{-3}$.
@T prod :: Regla del producto
= (fg)'=f'g+fg'
Con tres factores se deriva uno a la vez: $(fgh)'=f'gh+fg'h+fgh'$.
! $(fg)'\neq f'g'$. Es el error más caro de la primera práctica.
@T coc :: Regla del cociente
= \left(\frac fg\right)'=\frac{f'g-fg'}{g^2}
El orden importa: primero derivada de arriba por el de abajo, menos lo contrario.
= \left(\frac{ax+b}{cx+d}\right)'=\frac{ad-bc}{(cx+d)^2}
! Si el denominador es una constante o un monomio, reparte la división y evita el cociente.
@T simp :: Simplifica antes de derivar
Factoriza, divide polinomios o usa identidades antes de aplicar reglas. En ejercicios de práctica calificada muchas veces la expresión se reduce a algo inmediato.
= x^4+x^2+1=(x^2+x+1)(x^2-x+1)
! Diferencia de cubos, trinomio cuadrado y racionalización son las tres primeras cosas que debes probar.
@P r1 :: 1 :: pot
Q Deriva $f(x)=4x^3-5x+\dfrac2x$.
A $12x^2-5-\dfrac{2}{x^2}$
X $12x^2-5+\dfrac{2}{x^2}$ ~ $2x^{-1}$ deriva en $-2x^{-2}$: perdiste el signo.
X $12x^2-5+2$ ~ La derivada de $\frac1x$ no es $1$.
X $12x^2-\dfrac{2}{x^2}$ ~ Falta la derivada de $-5x$.
S Escribe $\frac2x=2x^{-1}$.
S Potencia: $(4x^3)'=12x^2$, $(-5x)'=-5$, $(2x^{-1})'=-2x^{-2}$.
S $f'(x)=12x^2-5-\dfrac{2}{x^2}$.
@P r2 :: 1 :: pot,prod
Q Si $f(x)=\sqrt x\,(x-3)$, entonces $f'(x)$ es:
A $\dfrac{3(x-1)}{2\sqrt x}$
X $\dfrac{1}{2\sqrt x}$ ~ Multiplicaste las derivadas: $(fg)'\ne f'g'$.
X $\dfrac{x-3}{2\sqrt x}$ ~ Falta el segundo sumando $\sqrt x\cdot1$.
X $\dfrac{3(x+1)}{2\sqrt x}$ ~ Signo: $-3x^{1/2}$ deriva en $-\frac{3}{2}x^{-1/2}$.
S Expande: $f(x)=x^{3/2}-3x^{1/2}$.
S $f'(x)=\frac32x^{1/2}-\frac32x^{-1/2}$.
S Factoriza $\dfrac{3}{2\sqrt x}$: queda $\dfrac{3(x-1)}{2\sqrt x}$.
@P r3 :: 1 :: coc
Q Deriva $f(x)=\dfrac{2x+1}{x-3}$.
A $-\dfrac{7}{(x-3)^2}$
X $\dfrac{7}{(x-3)^2}$ ~ Invertiste el orden de la resta en el numerador.
X $2$ ~ Dividiste las derivadas: $(f/g)'\ne f'/g'$.
X $-\dfrac{5}{(x-3)^2}$ ~ Error de signo: $-(2x+1)$ también cambia el $1$.
S $f'(x)=\dfrac{2(x-3)-(2x+1)(1)}{(x-3)^2}$.
S Numerador: $2x-6-2x-1=-7$.
S Atajo: $ad-bc=2(-3)-1\cdot1=-7$.
@P r4 :: 2 :: coc
Q Deriva $f(x)=\dfrac{x^2+1}{x^2-1}$.
A $-\dfrac{4x}{(x^2-1)^2}$
X $\dfrac{4x}{(x^2-1)^2}$ ~ El numerador es $f'g-fg'$, en ese orden.
X $\dfrac{4x^3}{(x^2-1)^2}$ ~ Sumaste los términos cúbicos en vez de restarlos.
X $-\dfrac{4x}{x^2-1}$ ~ Falta elevar al cuadrado el denominador.
S $f'(x)=\dfrac{2x(x^2-1)-(x^2+1)2x}{(x^2-1)^2}$.
S Factoriza $2x$: $2x\,[x^2-1-x^2-1]=2x(-2)=-4x$.
S $f'(x)=-\dfrac{4x}{(x^2-1)^2}$.
@P r5 :: 2 :: coc
Q Si $f(2)=3$, $f'(2)=-1$, $g(2)=4$ y $g'(2)=5$, halla $\left(\dfrac fg\right)'(2)$.
A $-\dfrac{19}{16}$
X $-\dfrac15$ ~ Dividiste $f'(2)$ entre $g'(2)$.
X $\dfrac{11}{16}$ ~ Signo: $f'g=-4$ y se le resta $15$.
X $-\dfrac{19}{4}$ ~ El denominador es $g(2)^2=16$.
S $\left(\frac fg\right)'(2)=\dfrac{f'(2)g(2)-f(2)g'(2)}{g(2)^2}$.
S $=\dfrac{(-1)(4)-(3)(5)}{16}=\dfrac{-4-15}{16}$.
S $=-\dfrac{19}{16}$.
@P r6 :: 2 :: prod
Q Sea $h(x)=x\,f(x)$. Si $f(1)=2$ y $h'(1)=5$, halla $f'(1)$.
A $3$
X $5$ ~ Usaste $h'=1\cdot f'$: falta el término $f(x)$.
X $7$ ~ Sumaste $f(1)$ en vez de despejarlo.
X $\dfrac52$ ~ Dividiste; la regla del producto es una suma.
S $h'(x)=f(x)+x f'(x)$.
S En $1$: $5=2+f'(1)$.
S $f'(1)=3$.
@P r7 :: 3 :: simp,coc
Q Deriva $f(x)=\dfrac{x^4+x^2+1}{x^2+x+1}$.
A $2x-1$
X $2x+1$ ~ El cociente es $x^2-x+1$: revisa el signo al factorizar.
X $\dfrac{4x^3+2x}{2x+1}$ ~ Dividiste las derivadas.
X $x^2-x+1$ ~ Simplificaste bien, pero falta derivar.
S $x^4+x^2+1=(x^2+1)^2-x^2=(x^2+x+1)(x^2-x+1)$.
S Entonces $f(x)=x^2-x+1$ (el denominador nunca es $0$).
S $f'(x)=2x-1$.
@P r8 :: 3 :: prod,def
Q Si $f(x)=(1+x)(1+2x)(1+3x)\cdots(1+10x)$, halla $f'(0)$.
A $55$
X $10!$ ~ Multiplicaste las derivadas de los factores.
X $1$ ~ Ese es $f(0)$.
X $10$ ~ Cada factor aporta su coeficiente $k$, no $1$.
S Al derivar un producto de diez factores se obtienen diez sumandos, cada uno con un solo factor derivado.
S En $x=0$ los factores no derivados valen $1$ y el factor $k$ aporta $k$.
S $f'(0)=1+2+\cdots+10=\dfrac{10\cdot11}{2}=55$.
@F Dos funciones se multiplican. ¿Cuál es la derivada de $f\cdot g$? :: $(fg)'=f'g+fg'$ :: Derivas una y dejas la otra, por turnos, y sumas. En el rectángulo se ve por qué: al crecer los dos lados aparecen dos franjas. :: rect
@F Una función divide a otra. ¿Cuál es la derivada de $\dfrac fg$? :: $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$ :: Empieza siempre derivando el de arriba. El orden importa porque hay una resta: si lo inviertes, el signo sale al revés.
@F ¿Cuál es la derivada de la raíz cuadrada, $\sqrt x$? :: $(\sqrt x)'=\dfrac{1}{2\sqrt x}$ :: Sale de la regla de la potencia con $\sqrt x=x^{1/2}$: baja $\frac12$ y el exponente queda en $-\frac12$. Ejemplo: en $x=4$ la pendiente es $\frac14$.
@F ¿Cuál es la derivada de $\dfrac1x$? :: $\left(\dfrac1x\right)'=-\dfrac{1}{x^2}$ :: Es $x^{-1}$: baja el $-1$ y el exponente queda en $-2$. El signo menos dice que la curva siempre baja.
@F Atajo: ¿cuál es la derivada de $\dfrac{ax+b}{cx+d}$, con $a,b,c,d$ números? :: $\dfrac{ad-bc}{(cx+d)^2}$ :: Es la regla del cociente ya simplificada: los términos con $x$ se cancelan. Ejemplo: en $\frac{2x+1}{x-3}$, arriba queda $2(-3)-1(1)=-7$.
@R x^5 :: 5x^4
@R \sqrt x :: \dfrac{1}{2\sqrt x}
@R \dfrac1x :: -\dfrac{1}{x^2}
@R \dfrac{1}{x^2} :: -\dfrac{2}{x^3}
@R \sqrt[3]{x} :: \dfrac{1}{3\sqrt[3]{x^2}}
@R x\sqrt x :: \dfrac32\sqrt x

@U trig :: Funciones trigonométricas :: Trigonométricas
@T tri :: Derivadas trigonométricas
= (\operatorname{sen}x)'=\cos x\qquad(\cos x)'=-\operatorname{sen}x
= (\tan x)'=\sec^2x\qquad(\cot x)'=-\csc^2x
= (\sec x)'=\sec x\tan x\qquad(\csc x)'=-\csc x\cot x
Para memorizar: todas las que empiezan con "co" llevan signo menos.
! Estas fórmulas valen con $x$ en radianes.
@T iden :: Identidades que ahorran trabajo
= \operatorname{sen}^2x+\cos^2x=1,\quad 1+\tan^2x=\sec^2x
= \operatorname{sen}2x=2\operatorname{sen}x\cos x,\quad \cos2x=\cos^2x-\operatorname{sen}^2x
Úsalas dos veces: antes de derivar, para simplificar, y al final, para reconocer tu respuesta entre las alternativas.
! Si tu resultado no está en las alternativas, casi siempre falta aplicar una identidad.
@P t1 :: 1 :: tri,prod
Q Deriva $f(x)=x^2\operatorname{sen}x$.
A $2x\operatorname{sen}x+x^2\cos x$
X $2x\cos x$ ~ Multiplicaste las derivadas; falta la regla del producto.
X $2x\operatorname{sen}x-x^2\cos x$ ~ La derivada de $\operatorname{sen}x$ es $+\cos x$.
X $2x+\cos x$ ~ Sumaste las derivadas como si fuera una suma.
S Producto con $u=x^2$, $v=\operatorname{sen}x$.
S $u'=2x$, $v'=\cos x$.
S $f'(x)=2x\operatorname{sen}x+x^2\cos x$.
@P t2 :: 1 :: tri,iden
Q Si $f(x)=\tan x-x$, entonces $f'(x)$ es igual a:
A $\tan^2x$
X $\sec^2x$ ~ Falta restar la derivada de $x$.
X $\cot^2x$ ~ La identidad es $\sec^2x-1=\tan^2x$.
X $\sec x\tan x-1$ ~ Esa es la derivada de $\sec x$.
S $f'(x)=\sec^2x-1$.
S Identidad: $1+\tan^2x=\sec^2x$.
S $f'(x)=\tan^2x$.
@P t3 :: 2 :: tri,coc,iden
Q Deriva $f(x)=\dfrac{\operatorname{sen}x}{1+\cos x}$.
A $\dfrac{1}{1+\cos x}$
X $\dfrac{1}{(1+\cos x)^2}$ ~ El numerador es $1+\cos x$, no $1$.
X $-\cot x$ ~ Dividiste las derivadas.
X $\dfrac{\cos x}{1+\cos x}$ ~ Falta el término $-fg'=+\operatorname{sen}^2x$.
S $f'(x)=\dfrac{\cos x(1+\cos x)+\operatorname{sen}^2x}{(1+\cos x)^2}$.
S Numerador: $\cos x+\cos^2x+\operatorname{sen}^2x=1+\cos x$.
S Cancela un factor: $\dfrac{1}{1+\cos x}$.
@P t4 :: 2 :: tri,prod
Q Deriva $f(x)=\sec x\tan x$.
A $\sec x(\sec^2x+\tan^2x)$
X $\sec^3x\tan x$ ~ Multiplicaste las derivadas.
X $\sec x(\sec^2x-\tan^2x)$ ~ La regla del producto suma; no resta.
X $2\sec^2x\tan x$ ~ Esa es la derivada de $\sec^2x$.
S $(\sec x)'\tan x+\sec x(\tan x)'$.
S $=\sec x\tan^2x+\sec x\cdot\sec^2x$.
S Factoriza $\sec x$.
@P t5 :: 2 :: tri,coc,iden
Q Deriva $f(x)=\dfrac{\operatorname{sen}x+\cos x}{\operatorname{sen}x-\cos x}$.
A $\dfrac{2}{\operatorname{sen}2x-1}$
X $\dfrac{2}{1-\operatorname{sen}2x}$ ~ Signo: el numerador da $-2$.
X $0$ ~ Los términos no se cancelan: ambos cuadrados se suman.
X $\dfrac{2\operatorname{sen}2x}{\operatorname{sen}2x-1}$ ~ Los dobles productos se cancelan entre sí.
S Numerador: $(\cos x-\operatorname{sen}x)(\operatorname{sen}x-\cos x)-(\operatorname{sen}x+\cos x)(\cos x+\operatorname{sen}x)$.
S $=-(\operatorname{sen}x-\cos x)^2-(\operatorname{sen}x+\cos x)^2=-2$.
S Denominador: $(\operatorname{sen}x-\cos x)^2=1-\operatorname{sen}2x$.
S $f'(x)=\dfrac{-2}{1-\operatorname{sen}2x}=\dfrac{2}{\operatorname{sen}2x-1}$.
@P t6 :: 3 :: iden,simp,cad
Q Deriva $f(x)=\cos^4x-\operatorname{sen}^4x$.
A $-2\operatorname{sen}2x$
X $2\operatorname{sen}2x$ ~ La derivada del coseno lleva signo menos.
X $-\operatorname{sen}2x$ ~ Falta el factor $2$ de la derivada interna de $2x$.
X $-4\operatorname{sen}2x$ ~ Revisa la simplificación: $f(x)=\cos2x$.
S Diferencia de cuadrados: $(\cos^2x-\operatorname{sen}^2x)(\cos^2x+\operatorname{sen}^2x)$.
S $=\cos2x\cdot1$.
S $f'(x)=-2\operatorname{sen}2x$.
@P t7 :: 3 :: disf,tri
Q Calcula $\displaystyle\lim_{x\to\pi/4}\frac{\tan x-1}{x-\pi/4}$.
A $2$
X $1$ ~ Ese es $\tan(\pi/4)$. El límite es su derivada.
X $\sqrt2$ ~ Es $\sec(\pi/4)$: falta elevar al cuadrado.
X No existe ~ Es una forma $0/0$ que corresponde a una derivada.
S Como $\tan(\pi/4)=1$, el límite es $f'(\pi/4)$ con $f(x)=\tan x$.
S $f'(x)=\sec^2x$.
S $\sec^2(\pi/4)=(\sqrt2)^2=2$.
@F ¿Cuál es la derivada de $\cos x$? :: $(\cos x)'=-\operatorname{sen}x$ :: Lleva signo menos: justo después de $x=0$ el coseno empieza a bajar. Regla útil: las que empiezan con "co" tienen derivada negativa.
@F ¿Cuál es la derivada de $\tan x$? :: $(\tan x)'=\sec^2x$ :: Un cuadrado nunca es negativo: por eso la tangente siempre sube. Sale de derivar $\frac{\operatorname{sen}x}{\cos x}$ como cociente.
@F ¿Cuál es la derivada de $\cot x$? :: $(\cot x)'=-\csc^2x$ :: Es la pareja de la tangente: cambia secante por cosecante y agrega el menos, porque empieza con "co".
@F ¿Cuál es la derivada de $\sec x$? :: $(\sec x)'=\sec x\tan x$ :: Se repite la secante y se multiplica por la tangente. Sale de derivar $\frac{1}{\cos x}$.
@F ¿Cuál es la derivada de $\csc x$? :: $(\csc x)'=-\csc x\cot x$ :: Igual que la secante, con sus compañeras "co" y signo menos.
@R \operatorname{sen}x :: \cos x
@R \cos x :: -\operatorname{sen}x
@R \tan x :: \sec^2x
@R \cot x :: -\csc^2x
@R \sec x :: \sec x\tan x
@R \csc x :: -\csc x\cot x

@U cad :: Regla de la cadena :: Cadena
@T cad :: Derivar de afuera hacia adentro
= \big(f(g(x))\big)'=f'(g(x))\cdot g'(x)
Deriva la función exterior dejando intacto lo de adentro y multiplica por la derivada de lo de adentro.
= (u^n)'=n\,u^{n-1}u',\quad(\sqrt u)'=\frac{u'}{2\sqrt u},\quad(\operatorname{sen}u)'=u'\cos u
! No reemplaces lo de adentro por su derivada: $(\operatorname{sen}x^2)'$ es $2x\cos x^2$, no $\cos2x$.
@T capas :: Varias capas
Con tres funciones: $\big(f(g(h(x)))\big)'=f'(g(h(x)))\cdot g'(h(x))\cdot h'(x)$.
Identifica las capas en orden. En $\operatorname{sen}^3(2x)$ son: cubo, seno, $2x$.
! $\operatorname{sen}^3u$ significa $(\operatorname{sen}u)^3$: la capa exterior es la potencia.
@T cadf :: Cadena con funciones desconocidas
Si $h(x)=f(g(x))$ y solo conoces valores en tablas o datos: $h'(a)=f'(g(a))\cdot g'(a)$.
Distingue dos notaciones: $\big[f(3x)\big]'=3f'(3x)$, mientras que $f'(3x)$ es $f'$ evaluada en $3x$.
! $f'$ se evalúa en $g(a)$, no en $a$.
@P c1 :: 1 :: cad
Q Deriva $f(x)=(3x^2-1)^5$.
A $30x(3x^2-1)^4$
X $5(3x^2-1)^4$ ~ Falta multiplicar por la derivada interior $6x$.
X $5(6x)^4$ ~ Lo de adentro queda intacto en $f'(g(x))$.
X $30x(3x^2-1)^5$ ~ El exponente debe bajar a $4$.
S Exterior: $5u^4$ con $u=3x^2-1$.
S Interior: $u'=6x$.
S $5(3x^2-1)^4\cdot6x=30x(3x^2-1)^4$.
@P c2 :: 1 :: cad,pot
Q Deriva $f(x)=\sqrt{x^2+4x}$.
A $\dfrac{x+2}{\sqrt{x^2+4x}}$
X $\dfrac{1}{2\sqrt{x^2+4x}}$ ~ Falta la derivada interior $2x+4$.
X $\dfrac{2x+4}{\sqrt{x^2+4x}}$ ~ Falta el $2$ del denominador.
X $\sqrt{2x+4}$ ~ No se deriva solo lo de adentro de la raíz.
S $f'(x)=\dfrac{u'}{2\sqrt u}$ con $u=x^2+4x$.
S $=\dfrac{2x+4}{2\sqrt{x^2+4x}}$.
S Simplifica el $2$.
@P c3 :: 2 :: capas,tri
Q Deriva $f(x)=\operatorname{sen}^3(2x)$.
A $6\operatorname{sen}^2(2x)\cos(2x)$
X $3\operatorname{sen}^2(2x)\cos(2x)$ ~ Falta la tercera capa: $(2x)'=2$.
X $3\operatorname{sen}^2(2x)$ ~ Solo derivaste la potencia.
X $6\cos^2(2x)$ ~ La potencia se aplica al seno, que queda intacto.
S Capas: cubo, seno, $2x$.
S $3\operatorname{sen}^2(2x)\cdot\cos(2x)\cdot2$.
S $=6\operatorname{sen}^2(2x)\cos(2x)$.
@P c4 :: 1 :: cad,tri
Q Deriva $f(x)=\tan(\sqrt x)$.
A $\dfrac{\sec^2\sqrt x}{2\sqrt x}$
X $\sec^2\sqrt x$ ~ Falta multiplicar por $(\sqrt x)'$.
X $\sec^2\!\left(\dfrac{1}{2\sqrt x}\right)$ ~ Reemplazaste lo de adentro por su derivada.
X $\dfrac{\sec\sqrt x\tan\sqrt x}{2\sqrt x}$ ~ Esa sería la derivada de $\sec\sqrt x$.
S Exterior: $\sec^2u$; interior: $u=\sqrt x$.
S $u'=\dfrac{1}{2\sqrt x}$.
S Producto: $\dfrac{\sec^2\sqrt x}{2\sqrt x}$.
@P c5 :: 2 :: cadf
Q Sea $h(x)=f(x^2+1)$ con $f'(5)=3$. Halla $h'(2)$.
A $12$
X $3$ ~ Falta multiplicar por la derivada interior $2x=4$.
X $6$ ~ La derivada interior es $2x=4$ en $x=2$, no $2$.
X $15$ ~ Multiplicaste por $g(2)=5$ en vez de $g'(2)=4$.
S $h'(x)=f'(x^2+1)\cdot2x$.
S En $x=2$: $f'(5)\cdot4$.
S $3\cdot4=12$.
@P c6 :: 2 :: cad,coc
Q Deriva $f(x)=\left(\dfrac{x-1}{x+1}\right)^3$.
A $\dfrac{6(x-1)^2}{(x+1)^4}$
X $\dfrac{3(x-1)^2}{(x+1)^2}$ ~ Falta la derivada interior $\frac{2}{(x+1)^2}$.
X $\dfrac{6(x-1)^2}{(x+1)^2}$ ~ Los denominadores se multiplican: $(x+1)^2(x+1)^2$.
X $\dfrac{-6(x-1)^2}{(x+1)^4}$ ~ $ad-bc=1\cdot1-(-1)\cdot1=+2$.
S $3\left(\frac{x-1}{x+1}\right)^2\cdot\left(\frac{x-1}{x+1}\right)'$.
S Interior: $\dfrac{2}{(x+1)^2}$.
S Producto: $\dfrac{6(x-1)^2}{(x+1)^4}$.
@P c7 :: 3 :: cad,capas
Q Deriva $f(x)=\sqrt{x+\sqrt x}$.
A $\dfrac{2\sqrt x+1}{4\sqrt x\,\sqrt{x+\sqrt x}}$
X $\dfrac{1}{2\sqrt{x+\sqrt x}}$ ~ Falta la derivada de $x+\sqrt x$.
X $\dfrac{2\sqrt x+1}{2\sqrt{x+\sqrt x}}$ ~ $(x+\sqrt x)'=\frac{2\sqrt x+1}{2\sqrt x}$: perdiste ese denominador.
X $\dfrac{1}{4\sqrt x\,\sqrt{x+\sqrt x}}$ ~ Olvidaste derivar el primer $x$, que aporta $1$.
S $f'(x)=\dfrac{1+\frac{1}{2\sqrt x}}{2\sqrt{x+\sqrt x}}$.
S $1+\dfrac{1}{2\sqrt x}=\dfrac{2\sqrt x+1}{2\sqrt x}$.
S Junta denominadores: $4\sqrt x\,\sqrt{x+\sqrt x}$.
@P c8 :: 3 :: cadf
Q Si $\dfrac{d}{dx}\big[f(3x)\big]=6x^2$, halla $f'(x)$.
A $\dfrac{2x^2}{9}$
X $2x^2$ ~ Eso es $f'(3x)$: falta cambiar $3x$ por $u$.
X $6x^2$ ~ $\frac{d}{dx}f(3x)$ no es $f'(x)$.
X $\dfrac{2x^2}{3}$ ~ Al reemplazar $x=u/3$, el cuadrado da $u^2/9$.
S Cadena: $3f'(3x)=6x^2$, luego $f'(3x)=2x^2$.
S Haz $u=3x$, es decir $x=u/3$: $f'(u)=2\cdot\dfrac{u^2}{9}$.
S $f'(x)=\dfrac{2x^2}{9}$.
@F Una función está dentro de otra. ¿Cuál es la derivada de $f(g(x))$? :: $f'(g(x))\cdot g'(x)$ :: Se llama regla de la cadena. Derivas la de afuera sin tocar lo de adentro, y multiplicas por la derivada de lo de adentro. :: flujo
@F ¿Cuál es la derivada de $\sqrt u$, si $u$ es una expresión con $x$? :: $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ :: Es la derivada de la raíz por la derivada de lo de adentro. Ejemplo: $\sqrt{6x+1}$ da $\frac{6}{2\sqrt{6x+1}}$.
@F ¿Cuál es la derivada de $\operatorname{sen}^nu$, que significa $(\operatorname{sen}u)^n$? :: $n\operatorname{sen}^{n-1}u\cdot\cos u\cdot u'$ :: Hay tres capas: la potencia, el seno y $u$. Se deriva cada una de afuera hacia adentro y se multiplica todo.
@F ¿Cuál es la derivada de $f(3x)$ respecto de $x$? :: $[f(3x)]'=3f'(3x)$ :: El $3$ sale por la cadena, porque es la derivada de $3x$. No es lo mismo que $f'(3x)$, que no lleva ese factor.
@R \operatorname{sen}5x :: 5\cos5x
@R \cos x^2 :: -2x\operatorname{sen}x^2
@R \operatorname{sen}^2x :: \operatorname{sen}2x
@R (2x+1)^3 :: 6(2x+1)^2
@R \sqrt{x^2+1} :: \dfrac{x}{\sqrt{x^2+1}}

@U exp :: Exponencial, logaritmo y derivación logarítmica :: Exp y log
@T expo :: Exponenciales
= (e^u)'=e^u\,u',\qquad (a^u)'=a^u\ln a\cdot u'
! $(2^x)'$ no es $x2^{x-1}$: la regla de la potencia solo sirve cuando el exponente es constante.
@T log :: Logaritmos
= (\ln u)'=\frac{u'}{u},\qquad(\log_a u)'=\frac{u'}{u\ln a}
También $(\ln|u|)'=\dfrac{u'}{u}$. Antes de derivar, expande con propiedades:
= \ln\frac{ab}{c}=\ln a+\ln b-\ln c,\qquad \ln a^r=r\ln a
! $\ln(a+b)$ no se separa.
@T dlog :: Derivación logarítmica
Úsala cuando la variable está en la base y en el exponente, o cuando hay muchos factores.
= y=f^g\ \Rightarrow\ \ln y=g\ln f\ \Rightarrow\ y'=f^g\left(g'\ln f+g\,\frac{f'}{f}\right)
Pasos: toma $\ln$, expande, deriva ambos lados ($\frac{y'}{y}$ a la izquierda) y despeja $y'$.
! Al final multiplica por $y$. Es el paso que más se olvida.
@P e1 :: 1 :: expo,prod
Q Deriva $f(x)=x^2e^{3x}$.
A $xe^{3x}(3x+2)$
X $6xe^{3x}$ ~ Multiplicaste las derivadas.
X $xe^{3x}(x+2)$ ~ Falta el factor $3$ de la derivada de $3x$.
X $2xe^{3x}+3x^3e^{3x-1}$ ~ $e^{3x}$ no se deriva como potencia.
S Producto: $2xe^{3x}+x^2\cdot3e^{3x}$.
S Factor común $xe^{3x}$.
S $xe^{3x}(2+3x)$.
@P e2 :: 1 :: log,cad
Q Deriva $f(x)=\ln(x^2+1)$.
A $\dfrac{2x}{x^2+1}$
X $\dfrac{1}{x^2+1}$ ~ Falta la derivada interior $2x$.
X $\dfrac{1}{2x}$ ~ El denominador es $u$, no $u'$.
X $2x\ln(x^2+1)$ ~ La derivada de $\ln u$ es $u'/u$.
S $(\ln u)'=u'/u$ con $u=x^2+1$.
S $u'=2x$.
S $f'(x)=\dfrac{2x}{x^2+1}$.
@P e3 :: 2 :: log,simp
Q Deriva $f(x)=\ln\sqrt{\dfrac{1+x}{1-x}}$.
A $\dfrac{1}{1-x^2}$
X $\dfrac{2}{1-x^2}$ ~ Falta el $\frac12$ de la raíz.
X $\dfrac{-x}{1-x^2}$ ~ Signo: $-\ln(1-x)$ deriva en $+\frac{1}{1-x}$.
X $\sqrt{\dfrac{1-x}{1+x}}$ ~ Falta la derivada interior; mejor expande el logaritmo.
S Expande: $f(x)=\frac12[\ln(1+x)-\ln(1-x)]$.
S Deriva: $\frac12\left[\dfrac{1}{1+x}+\dfrac{1}{1-x}\right]$.
S Suma: $\frac12\cdot\dfrac{2}{1-x^2}=\dfrac{1}{1-x^2}$.
@P e4 :: 2 :: dlog
Q Deriva $y=x^x$, $x>0$.
A $x^x(1+\ln x)$
X $x\cdot x^{x-1}$ ~ La regla de la potencia exige exponente constante.
X $x^x\ln x$ ~ La regla $a^x\ln a$ exige base constante.
X $1+\ln x$ ~ Olvidaste multiplicar por $y$ al final.
S $\ln y=x\ln x$.
S $\dfrac{y'}{y}=\ln x+1$.
S $y'=x^x(\ln x+1)$.
@P e5 :: 2 :: dlog,tri
Q Deriva $y=(\operatorname{sen}x)^x$, $0<x<\pi$.
A $(\operatorname{sen}x)^x\left(\ln\operatorname{sen}x+x\cot x\right)$
X $x(\operatorname{sen}x)^{x-1}\cos x$ ~ Trataste el exponente $x$ como constante.
X $(\operatorname{sen}x)^x\ln\operatorname{sen}x$ ~ Trataste la base como constante.
X $(\operatorname{sen}x)^x\left(\ln\operatorname{sen}x+x\tan x\right)$ ~ $\frac{\cos x}{\operatorname{sen}x}$ es cotangente.
S $\ln y=x\ln(\operatorname{sen}x)$.
S $\dfrac{y'}{y}=\ln(\operatorname{sen}x)+x\cdot\dfrac{\cos x}{\operatorname{sen}x}$.
S Multiplica por $y$.
@P e6 :: 3 :: log,cad
Q Deriva $f(x)=\ln\!\left(x+\sqrt{x^2+1}\right)$.
A $\dfrac{1}{\sqrt{x^2+1}}$
X $\dfrac{1}{x+\sqrt{x^2+1}}$ ~ Falta la derivada interior.
X $\dfrac{x}{\sqrt{x^2+1}}$ ~ Revisa la simplificación: se cancela todo el factor $x+\sqrt{x^2+1}$.
X $\dfrac{2x}{x+\sqrt{x^2+1}}$ ~ Mal calculada la derivada interior: es $1+\frac{x}{\sqrt{x^2+1}}$.
S $u'=1+\dfrac{x}{\sqrt{x^2+1}}=\dfrac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}$.
S $f'(x)=\dfrac{u'}{u}$: el factor $x+\sqrt{x^2+1}$ se cancela.
S Queda $\dfrac{1}{\sqrt{x^2+1}}$.
@P e7 :: 3 :: log,coc
Q Deriva $f(x)=\log_x2$, con $x>0$, $x\ne1$.
A $-\dfrac{\ln2}{x\ln^2x}$
X $\dfrac{1}{2\ln x}$ ~ Aquí la variable es la base, no el argumento.
X $\dfrac{1}{x\ln2}$ ~ Esa es la derivada de $\log_2x$.
X $\dfrac{\ln2}{x\ln^2x}$ ~ Signo: $(1/u)'=-u'/u^2$.
S Cambio de base: $f(x)=\dfrac{\ln2}{\ln x}$.
S $\left(\dfrac{1}{\ln x}\right)'=-\dfrac{1/x}{\ln^2x}$.
S $f'(x)=-\dfrac{\ln2}{x\ln^2x}$.
@P e8 :: 3 :: dlog,log
Q Si $y=\dfrac{x^2\sqrt{x+3}}{(x+1)^3}$, halla $y'(1)$.
A $\dfrac{5}{32}$
X $\dfrac58$ ~ Eso es $y'/y$: falta multiplicar por $y(1)=\frac14$.
X $\dfrac14$ ~ Ese es $y(1)$.
X $\dfrac{29}{32}$ ~ El término del denominador se resta, no se suma.
S $\ln y=2\ln x+\frac12\ln(x+3)-3\ln(x+1)$.
S $\dfrac{y'}{y}=\dfrac2x+\dfrac{1}{2(x+3)}-\dfrac{3}{x+1}$. En $1$: $2+\frac18-\frac32=\frac58$.
S $y(1)=\dfrac{1\cdot2}{8}=\dfrac14$.
S $y'(1)=\dfrac14\cdot\dfrac58=\dfrac{5}{32}$.
@F La base es un número y la variable está arriba. ¿Cuál es la derivada de $a^x$? :: $(a^x)'=a^x\ln a$ :: La exponencial se copia y se multiplica por $\ln a$. No bajes la $x$: eso solo vale cuando el exponente es un número. Con $a=e$, $\ln e=1$ y queda $e^x$. :: expo
@F ¿Cuál es la derivada de $\log_ax$, un logaritmo de base $a$? :: $(\log_ax)'=\dfrac{1}{x\ln a}$ :: Sale del cambio de base: $\log_ax=\frac{\ln x}{\ln a}$. Como $\ln a$ es un número, solo se deriva $\ln x$, que da $\frac1x$. :: ln
@F ¿Cuál es la derivada de $\ln u$, si $u$ es una expresión con $x$? :: $(\ln u)'=\dfrac{u'}{u}$ :: Derivada de lo de adentro, sobre lo de adentro. Ejemplo: $\ln(x^2+1)$ da $\frac{2x}{x^2+1}$.
@F La variable está abajo y arriba. ¿Cuál es la derivada de $x^x$? :: $(x^x)'=x^x(1+\ln x)$ :: Se aplica logaritmo para bajar el exponente: $\ln y=x\ln x$. Al derivar sale $\frac{y'}{y}=\ln x+1$, y luego se multiplica por $y=x^x$.
@F ¿Cuándo conviene aplicar logaritmo antes de derivar? :: Cuando hay $x$ en la base **y** en el exponente, o muchos factores multiplicados y divididos :: El logaritmo baja exponentes y convierte productos en sumas, que son mucho más fáciles de derivar.
@R e^{2x} :: 2e^{2x}
@R 2^x :: 2^x\ln2
@R \ln x :: \dfrac1x
@R \log_2x :: \dfrac{1}{x\ln2}
@R \ln(\cos x) :: -\tan x
@R x\ln x-x :: \ln x
@R xe^x :: (x+1)e^x

@U inv :: Función inversa y trigonométricas inversas :: Inversas
@T arc :: Derivadas de los arcos
= (\arcsen u)'=\frac{u'}{\sqrt{1-u^2}},\qquad(\arccos u)'=-\frac{u'}{\sqrt{1-u^2}}
= (\arctan u)'=\frac{u'}{1+u^2},\qquad(\operatorname{arccot}u)'=-\frac{u'}{1+u^2}
= (\operatorname{arcsec}u)'=\frac{u'}{|u|\sqrt{u^2-1}}
! $\arctan x$ no es $\dfrac{1}{\tan x}$. El exponente $-1$ en $\tan^{-1}$ indica función inversa.
@T finv :: Derivada de la función inversa
Si $f$ es derivable e inyectiva cerca de $a$, con $f(a)=b$ y $f'(a)\neq0$:
= (f^{-1})'(b)=\frac{1}{f'(a)}
Pasos: resuelve $f(a)=b$ (casi siempre a ojo), calcula $f'(a)$ e invierte.
! $f'$ se evalúa en $a$, no en $b$.
@T finv2 :: Segunda derivada de la inversa
Derivando de nuevo $(f^{-1})'(y)=\dfrac{1}{f'(x)}$ con $x=f^{-1}(y)$:
= (f^{-1})''(b)=-\frac{f''(a)}{[f'(a)]^3}
@P i1 :: 1 :: arc
Q Deriva $f(x)=\arctan(3x)$.
A $\dfrac{3}{1+9x^2}$
X $\dfrac{1}{1+9x^2}$ ~ Falta la derivada interior $3$.
X $\dfrac{3}{1+3x^2}$ ~ $(3x)^2=9x^2$.
X $\dfrac{3}{\sqrt{1-9x^2}}$ ~ Esa es la fórmula del arcoseno.
S $u=3x$, $u'=3$.
S $\dfrac{u'}{1+u^2}=\dfrac{3}{1+9x^2}$.
@P i2 :: 2 :: arc,cad
Q Deriva $f(x)=\arcsen(\sqrt x)$, $0<x<1$.
A $\dfrac{1}{2\sqrt{x-x^2}}$
X $\dfrac{1}{\sqrt{1-x}}$ ~ Falta la derivada de $\sqrt x$.
X $\dfrac{1}{2\sqrt x\,\sqrt{1-x^2}}$ ~ $u^2=x$, no $x^2$.
X $\dfrac{1}{2\sqrt{1-x}}$ ~ Perdiste el $\sqrt x$ del denominador.
S $u=\sqrt x$, $u^2=x$, $u'=\dfrac{1}{2\sqrt x}$.
S $f'(x)=\dfrac{1}{2\sqrt x\,\sqrt{1-x}}$.
S $=\dfrac{1}{2\sqrt{x-x^2}}$.
@P i3 :: 2 :: arc,coc
Q Deriva $f(x)=\arctan\dfrac{1+x}{1-x}$, $x\neq1$.
A $\dfrac{1}{1+x^2}$
X $\dfrac{2}{1+x^2}$ ~ El denominador simplifica a $2(1+x^2)$: se cancela el $2$.
X $\dfrac{2}{(1-x)^2}$ ~ Esa es solo la derivada interior.
X $\dfrac{(1-x)^2}{2(1+x^2)}$ ~ Falta multiplicar por la derivada interior.
S $u'=\dfrac{2}{(1-x)^2}$.
S $1+u^2=\dfrac{(1-x)^2+(1+x)^2}{(1-x)^2}=\dfrac{2(1+x^2)}{(1-x)^2}$.
S Cociente: $\dfrac{2}{2(1+x^2)}=\dfrac{1}{1+x^2}$.
S Tiene sentido: $f(x)=\arctan x+$ constante en cada intervalo.
@P i4 :: 2 :: arc,prod
Q Deriva $f(x)=x\arcsen x+\sqrt{1-x^2}$.
A $\arcsen x$
X $\arcsen x+\dfrac{2x}{\sqrt{1-x^2}}$ ~ Signo: $(\sqrt{1-x^2})'=\frac{-x}{\sqrt{1-x^2}}$.
X $\dfrac{1-x}{\sqrt{1-x^2}}$ ~ Falta la regla del producto en $x\arcsen x$.
X $\arccos x$ ~ Los términos con raíz se cancelan y queda el arcoseno.
S $(x\arcsen x)'=\arcsen x+\dfrac{x}{\sqrt{1-x^2}}$.
S $(\sqrt{1-x^2})'=-\dfrac{x}{\sqrt{1-x^2}}$.
S Suma: $\arcsen x$.
@P i5 :: 2 :: finv
Q Si $f(x)=x^3+x+1$, halla $(f^{-1})'(3)$.
A $\dfrac14$
X $\dfrac{1}{28}$ ~ Evaluaste $f'$ en $3$; debe ser en $a=f^{-1}(3)=1$.
X $4$ ~ Falta invertir.
X $\dfrac{1}{31}$ ~ Usaste $1/f(3)$: la inversa no es el recíproco.
S Resuelve $a^3+a+1=3$: $a=1$.
S $f'(x)=3x^2+1\Rightarrow f'(1)=4$.
S $(f^{-1})'(3)=\dfrac14$.
@P i6 :: 2 :: finv,expo
Q Si $f(x)=x+e^x$, halla $(f^{-1})'(1)$.
A $\dfrac12$
X $\dfrac{1}{1+e}$ ~ Evaluaste en $1$; primero resuelve $f(a)=1$.
X $1$ ~ $f'(0)=1+e^0=2$.
X $2$ ~ Falta tomar el recíproco.
S $a+e^a=1$ se cumple con $a=0$.
S $f'(x)=1+e^x\Rightarrow f'(0)=2$.
S $(f^{-1})'(1)=\dfrac12$.
@P i7 :: 3 :: finv2,finv
Q Si $f(x)=x^3+x+1$, halla $(f^{-1})''(3)$.
A $-\dfrac{3}{32}$
X $\dfrac16$ ~ La segunda derivada de la inversa no es $1/f''$.
X $\dfrac{3}{32}$ ~ Falta el signo menos de la fórmula.
X $-\dfrac38$ ~ El denominador es $[f'(1)]^3=64$, no $16$.
S $f(1)=3$, $f'(1)=4$, $f''(x)=6x\Rightarrow f''(1)=6$.
S $(f^{-1})''(3)=-\dfrac{f''(1)}{[f'(1)]^3}=-\dfrac{6}{64}$.
S $=-\dfrac{3}{32}$.
@F ¿Cuál es la derivada de $\arcsen x$, el ángulo cuyo seno es $x$? :: $(\arcsen x)'=\dfrac{1}{\sqrt{1-x^2}}$ :: Arcoseno: resta y con raíz. La raíz solo existe si $x$ está entre $-1$ y $1$, igual que los valores del seno.
@F ¿Cuál es la derivada de $\arctan x$, el ángulo cuya tangente es $x$? :: $(\arctan x)'=\dfrac{1}{1+x^2}$ :: Arcotangente: suma y sin raíz. En $x=0$ la pendiente es $1$ y luego disminuye, porque el ángulo casi deja de crecer.
@F ¿Cuál es la derivada de $\operatorname{arcsec}x$, el ángulo cuya secante es $x$? :: $(\operatorname{arcsec}x)'=\dfrac{1}{|x|\sqrt{x^2-1}}$ :: Se parece a la del arcoseno, con la resta al revés, porque la secante nunca está entre $-1$ y $1$. El $|x|$ hace que siempre sea positiva.
@F $f$ lleva $a$ a $b$, es decir, $f(a)=b$. ¿Cuál es la derivada de la inversa en $b$? :: $(f^{-1})'(b)=\dfrac{1}{f'(a)}$ :: La inversa intercambia los ejes, así que la pendiente se voltea. Primero busca $a$, el número que entra en $f$ y da $b$. :: inversa
@R \arcsen x :: \dfrac{1}{\sqrt{1-x^2}}
@R \arccos x :: -\dfrac{1}{\sqrt{1-x^2}}
@R \arctan x :: \dfrac{1}{1+x^2}
@R \arctan 2x :: \dfrac{2}{1+4x^2}

@U imp :: Derivación implícita y paramétrica :: Implícita
@T impl :: Derivación implícita
Cuando $y$ no está despejada, deriva ambos lados respecto de $x$ recordando que $y$ depende de $x$.
= \frac{d}{dx}\,y^n=n\,y^{n-1}y',\qquad\frac{d}{dx}(xy)=y+xy'
Luego agrupa los términos con $y'$, factoriza y despeja. Si la curva es $F(x,y)=0$: $y'=-\dfrac{F_x}{F_y}$, donde $F_x$ trata a $y$ como constante y $F_y$ a $x$.
! Cada vez que derivas algo con $y$ aparece un $y'$.
@T impl2 :: Segunda derivada implícita
Deriva otra vez la ecuación ya derivada (sin despejar) y reemplaza $x$, $y$, $y'$ del punto. Es más corto que derivar el cociente.
! $(y')^2$ aparece al derivar $2yy'$: $\big(2yy'\big)'=2(y')^2+2yy''$.
@T para :: Ecuaciones paramétricas
Con $x=x(t)$, $y=y(t)$ y $x'(t)\ne0$:
= \frac{dy}{dx}=\frac{y'(t)}{x'(t)},\qquad\frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{x'(t)}
! La segunda derivada no es $\dfrac{y''(t)}{x''(t)}$.
@P m1 :: 1 :: impl
Q Halla $y'$ en el punto $(3,4)$ de $x^2+y^2=25$.
A $-\dfrac34$
X $\dfrac34$ ~ Al despejar, $2x$ pasa con signo menos.
X $-\dfrac43$ ~ Invertiste: es $-x/y$.
X $-6$ ~ Olvidaste que $(y^2)'=2yy'$.
S Deriva: $2x+2yy'=0$.
S $y'=-\dfrac xy$.
S En $(3,4)$: $-\dfrac34$.
@P m2 :: 2 :: impl
Q Halla $y'$ si $x^3+y^3=6xy$.
A $\dfrac{2y-x^2}{y^2-2x}$
X $\dfrac{x^2-2y}{y^2-2x}$ ~ Signo al despejar: revisa qué pasa a cada lado.
X $\dfrac{2-x^2}{y^2}$ ~ $6xy$ es un producto: su derivada es $6y+6xy'$.
X $\dfrac{2y-x^2}{y^2}$ ~ Falta el término $6xy'$.
S $3x^2+3y^2y'=6y+6xy'$.
S $y'(3y^2-6x)=6y-3x^2$.
S Divide entre $3$: $y'=\dfrac{2y-x^2}{y^2-2x}$.
@P m3 :: 2 :: impl,expo
Q La ecuación $xe^y+y=1$ define $y$ como función de $x$. Halla $y'$ en $(1,0)$.
A $-\dfrac12$
X $-1$ ~ Falta el $y'$ que aporta el término $y$.
X $\dfrac12$ ~ Signo al despejar.
X $0$ ~ $xe^y$ es un producto: el primer sumando es $e^y$, que vale $1$.
S $e^y+xe^yy'+y'=0$.
S En $(1,0)$: $1+y'+y'=0$.
S $y'=-\dfrac12$.
@P m4 :: 3 :: impl2,impl
Q Si $x^2+xy+y^2=3$, halla $y''$ en $(1,1)$.
A $-\dfrac23$
X $0$ ~ Olvidaste el término $2(y')^2$.
X $-2$ ~ El coeficiente de $y''$ es $x+2y=3$, no $1$.
X $-1$ ~ Ese es $y'$.
S Primera: $2x+y+xy'+2yy'=0$. En $(1,1)$: $3+3y'=0\Rightarrow y'=-1$.
S Segunda: $2+y'+y'+xy''+2(y')^2+2yy''=0$.
S En $(1,1)$: $2-2+y''+2+2y''=0$.
S $3y''=-2\Rightarrow y''=-\dfrac23$.
@P m5 :: 1 :: para
Q Si $x=t^2$, $y=t^3-3t$, halla $\dfrac{dy}{dx}$ en $t=2$.
A $\dfrac94$
X $\dfrac49$ ~ Invertiste: es $y'(t)/x'(t)$.
X $9$ ~ Falta dividir entre $x'(2)=4$.
X $\dfrac12$ ~ Dividiste $y(2)$ entre $x(2)$.
S $x'(t)=2t$, $y'(t)=3t^2-3$.
S En $t=2$: $4$ y $9$.
S $\dfrac{dy}{dx}=\dfrac94$.
@P m6 :: 3 :: para,tri
Q Para la cicloide $x=t-\operatorname{sen}t$, $y=1-\cos t$, halla $\dfrac{d^2y}{dx^2}$.
A $-\dfrac{1}{(1-\cos t)^2}$
X $\cot t$ ~ Dividiste $y''(t)$ entre $x''(t)$.
X $-\dfrac{1}{1-\cos t}$ ~ Falta dividir otra vez entre $x'(t)$.
X $\dfrac{1}{(1-\cos t)^2}$ ~ Signo: el numerador da $\cos t-1$.
S $\dfrac{dy}{dx}=\dfrac{\operatorname{sen}t}{1-\cos t}$.
S Su derivada en $t$: $\dfrac{\cos t(1-\cos t)-\operatorname{sen}^2t}{(1-\cos t)^2}=\dfrac{\cos t-1}{(1-\cos t)^2}=-\dfrac{1}{1-\cos t}$.
S Divide entre $x'(t)=1-\cos t$.
S $\dfrac{d^2y}{dx^2}=-\dfrac{1}{(1-\cos t)^2}$.
@P m7 :: 3 :: impl,dlog
Q Si $x^y=y^x$, halla $y'$ en el punto $(2,4)$.
A $\dfrac{4\ln2-4}{2\ln2-1}$
X $\dfrac{4-4\ln2}{2\ln2-1}$ ~ Signo al agrupar los términos con $y'$.
X $1$ ~ $x$ e $y$ no son simétricas en $(2,4)$.
X $\dfrac{2\ln2-1}{4\ln2-4}$ ~ Está invertida: despeja $y'$, no $x'$.
S Toma $\ln$: $y\ln x=x\ln y$.
S Deriva: $y'\ln x+\dfrac yx=\ln y+\dfrac{x}{y}y'$.
S En $(2,4)$: $y'\ln2+2=2\ln2+\dfrac12y'$.
S $y'\left(\ln2-\frac12\right)=2\ln2-2$. Multiplica por $2$ arriba y abajo.
@F $y$ depende de $x$. ¿Cuál es la derivada del producto $x\cdot y$? :: $(xy)'=y+x\,y'$ :: Es la regla del producto: la derivada de $x$ es $1$ y la de $y$ es $y'$. El error común es escribir solo $y'$.
@F $y$ depende de $x$. ¿Cuál es la derivada de $y^2$ respecto de $x$? :: $(y^2)'=2y\,y'$ :: $y$ es una función escondida, así que se usa la cadena: $2y$ por la derivada de $y$. En cambio, $(x^2)'$ es solo $2x$. :: circ
@F $x$ y $y$ dependen del tiempo $t$. ¿Cuál es la pendiente de la curva? :: $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$ :: $y'(t)$ es qué tan rápido sube y $x'(t)$ qué tan rápido avanza. Subir entre avanzar: es la pendiente de siempre. :: param
@F $x$ y $y$ dependen de $t$, y ya tienes $\dfrac{dy}{dx}$. ¿Cómo hallas la segunda derivada $\dfrac{d^2y}{dx^2}$? :: Deriva $\dfrac{dy}{dx}$ respecto de $t$ y divide entre $x'(t)$ :: La división final es necesaria porque piden el cambio respecto de $x$, no de $t$. No sirve dividir $y''(t)$ entre $x''(t)$.

@U tan :: Recta tangente y recta normal :: Tangente
@T rtan :: Recta tangente y normal
= L_T:\ y-f(a)=f'(a)(x-a)
= L_N:\ y-f(a)=-\frac{1}{f'(a)}(x-a),\quad f'(a)\ne0
Tangente horizontal: $f'(a)=0$. Tangente vertical: $|f'(x)|\to\infty$ cuando $x\to a$.
! El producto de pendientes de rectas perpendiculares es $-1$.
@T rext :: Tangente desde un punto exterior
Si el punto $P$ no está en la curva, no puedes evaluar $f'$ en $P$. Llama $a$ a la abscisa de tangencia, escribe la tangente en $a$ y exige que pase por $P$:
= y_P-f(a)=f'(a)(x_P-a)
Cada solución $a$ da una tangente.
! Comprueba siempre primero si el punto pertenece a la curva.
@T rang :: Curvas tangentes y ángulo entre curvas
Dos curvas son tangentes en $x=a$ si $f(a)=g(a)$ y $f'(a)=g'(a)$. El ángulo entre curvas que se cortan es el ángulo entre sus tangentes:
= \tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|
@P g1 :: 1 :: rtan,pot
Q Halla la recta tangente a $y=x^3-2x$ en $x=1$.
A $y=x-2$
X $y=x$ ~ El punto es $(1,-1)$: revisa la ordenada.
X $y=-x$ ~ $f'(1)=3-2=1$, no $-1$.
X $y=3x-4$ ~ Olvidaste derivar $-2x$.
S Punto: $f(1)=-1$.
S Pendiente: $f'(x)=3x^2-2\Rightarrow f'(1)=1$.
S $y+1=1(x-1)\Rightarrow y=x-2$.
@P g2 :: 1 :: rtan
Q Halla la recta normal a $y=\sqrt x$ en $(4,2)$.
A $y=-4x+18$
X $y=\dfrac x4+1$ ~ Esa es la tangente.
X $y=4x-14$ ~ La pendiente normal es $-1/f'(4)$: falta el signo.
X $y=-\dfrac x4+3$ ~ Cambiaste el signo pero no invertiste la pendiente.
S $f'(x)=\dfrac{1}{2\sqrt x}\Rightarrow f'(4)=\dfrac14$.
S Pendiente normal: $-4$.
S $y-2=-4(x-4)\Rightarrow y=-4x+18$.
@P g3 :: 2 :: rext
Q Halla las tangentes a $y=x^2$ que pasan por $(1,-3)$.
A $y=6x-9$ y $y=-2x-1$
X $y=2x-5$ ~ Evaluaste $f'$ en $1$, pero $(1,-3)$ no está en la curva.
X $y=6x-9$ solamente ~ La ecuación en $a$ es cuadrática: hay dos soluciones.
X $y=-6x+3$ y $y=2x-5$ ~ Los puntos de tangencia son $a=3$ y $a=-1$.
S Tangente en $a$: $y=2ax-a^2$.
S Pasa por $(1,-3)$: $-3=2a-a^2\Rightarrow a^2-2a-3=0$.
S $a=3$ o $a=-1$.
S Rectas: $y=6x-9$ y $y=-2x-1$.
@P g4 :: 2 :: rtan,expo
Q ¿En qué punto la curva $y=xe^{-x}$ tiene tangente horizontal?
A $\left(1,\frac1e\right)$
X $(0,0)$ ~ $f'(0)=1$, no es horizontal.
X $(-1,-e)$ ~ Signo: $f'(x)=(1-x)e^{-x}$.
X No existe tal punto ~ $1-x=0$ sí tiene solución.
S $y'=e^{-x}-xe^{-x}=(1-x)e^{-x}$.
S $y'=0\Rightarrow x=1$ (la exponencial nunca se anula).
S $y(1)=e^{-1}$.
@P g5 :: 2 :: rang
Q La parábola $y=x^2+bx+c$ es tangente a la recta $y=x$ en $(1,1)$. Halla $b+c$.
A $0$
X $1$ ~ Revisa la condición del punto: $1+b+c=1$.
X $2$ ~ $b=-1$ y $c=1$: cuida el signo de $b$.
X $-1$ ~ Ese es solo $b$.
S Pasa por $(1,1)$: $1+b+c=1$.
S Pendiente $1$: $2+b=1\Rightarrow b=-1$ y $c=1$.
S $b+c=0$.
@P g6 :: 2 :: rang
Q Halla la tangente del ángulo entre $y=x^2$ y $y=x^3$ en $(1,1)$.
A $\dfrac17$
X $1$ ~ Restaste las pendientes; falta dividir entre $1+m_1m_2$.
X $\dfrac57$ ~ En el numerador va la diferencia, no la suma.
X $\dfrac15$ ~ El denominador es $1+m_1m_2=7$, no $|1-m_1m_2|=5$.
S $m_1=2x\big|_1=2$ y $m_2=3x^2\big|_1=3$.
S $\tan\theta=\left|\dfrac{3-2}{1+6}\right|$.
S $=\dfrac17$.
@P g7 :: 3 :: rtan,coc
Q La tangente a la hipérbola $xy=4$ en un punto cualquiera forma con los ejes un triángulo. Su área es:
A Siempre $8$
X Siempre $4$ ~ Los cortes son $2a$ y $8/a$: el producto es $16$, y el área la mitad.
X Siempre $16$ ~ Falta el factor $\frac12$ del área.
X Depende del punto ~ Haz el producto de los cortes: la $a$ se cancela.
S En $x=a$: punto $\left(a,\frac4a\right)$, pendiente $-\dfrac{4}{a^2}$.
S Tangente: $y=-\dfrac{4}{a^2}x+\dfrac8a$.
S Cortes: $\left(0,\frac8a\right)$ y $(2a,0)$.
S Área: $\frac12\left|2a\cdot\dfrac8a\right|=8$.
@P g8 :: 3 :: rang,rext
Q Halla las tangentes comunes a $y=x^2$ y $y=-(x-2)^2$.
A $y=0$ y $y=4x-4$
X $y=0$ solamente ~ La condición de discriminante da dos valores de $a$.
X $y=2x-1$ y $y=0$ ~ $a=1$ no cumple: verifica con la segunda parábola.
X $y=4x+4$ y $y=0$ ~ La tangente en $a=2$ es $y=4x-4$.
S Tangente a $y=x^2$ en $a$: $y=2ax-a^2$.
S Con la segunda: $-(x-2)^2=2ax-a^2\Rightarrow x^2+(2a-4)x+4-a^2=0$.
S Tangencia: discriminante cero. $(2a-4)^2-4(4-a^2)=8a^2-16a=0$.
S $a=0$ o $a=2$: $y=0$ y $y=4x-4$.
@F ¿Cuál es la ecuación de la recta tangente a la curva en $x=a$? :: $y-f(a)=f'(a)\,(x-a)$ :: Es la recta que pasa por el punto $(a;f(a))$ con pendiente $f'(a)$. La función da el punto; la derivada, la pendiente. :: normal
@F La recta normal es perpendicular a la tangente. ¿Cuál es su pendiente? :: $m_N=-\dfrac{1}{f'(a)}$ :: Voltea la pendiente de la tangente y cámbiale el signo. Ejemplo: si la tangente tiene pendiente $2$, la normal tiene $-\frac12$. :: normal
@F ¿Qué dos condiciones cumplen dos curvas $f$ y $g$ que son tangentes entre sí en $x=a$? :: $f(a)=g(a)$ y $f'(a)=g'(a)$ :: Primera: se tocan, tienen la misma altura. Segunda: van en la misma dirección, tienen la misma pendiente.
@F Quieres la tangente desde un punto que **no** está en la curva. ¿Cuál es la incógnita? :: $a$, el valor de $x$ donde la recta toca la curva :: No sabes dónde toca, así que llámalo $a$. Escribe la tangente en $a$ y exige que pase por el punto dado: sale una ecuación para $a$. :: exter

@U sup :: Derivadas de orden superior :: Orden superior
@T dsup :: Derivadas sucesivas
= f''=(f')',\qquad f^{(n)}=\big(f^{(n-1)}\big)'
Para hallar $f^{(n)}$: calcula tres o cuatro derivadas, busca el patrón (signo, factorial, exponente) y pruébalo por inducción si lo piden.
= (e^{ax})^{(n)}=a^ne^{ax},\qquad\left(\frac{1}{x+a}\right)^{(n)}=\frac{(-1)^nn!}{(x+a)^{n+1}}
= \big(\operatorname{sen}ax\big)^{(n)}=a^n\operatorname{sen}\!\left(ax+\tfrac{n\pi}{2}\right)
= \big(\cos ax\big)^{(n)}=a^n\cos\!\left(ax+\tfrac{n\pi}{2}\right)
@T dfrac :: Descomponer antes de derivar $n$ veces
Una fracción como $\dfrac{1}{x^2-1}$ no muestra patrón directamente. Sepárala en fracciones parciales y deriva cada una.
= \frac{1}{(x-a)(x-b)}=\frac{1}{a-b}\left[\frac{1}{x-a}-\frac{1}{x-b}\right]
@T leib :: Fórmula de Leibniz
= (fg)^{(n)}=\sum_{k=0}^{n}\binom nk f^{(k)}g^{(n-k)}
Es muy corta cuando un factor es un polinomio de grado bajo: sus derivadas se anulan y quedan pocos sumandos.
! No olvides los coeficientes binomiales.
@P s1 :: 1 :: dsup
Q Si $f(x)=x^4-3x^2$, halla $f''(1)$.
A $6$
X $-2$ ~ Ese es $f'(1)$.
X $12$ ~ Falta el término $-6$.
X $24$ ~ Derivaste una vez más de lo pedido y evaluaste.
S $f'(x)=4x^3-6x$.
S $f''(x)=12x^2-6$.
S $f''(1)=6$.
@P s2 :: 2 :: dsup
Q La derivada $n$-ésima de $f(x)=\dfrac1x$ es:
A $\dfrac{(-1)^nn!}{x^{n+1}}$
X $\dfrac{n!}{x^{n+1}}$ ~ El signo alterna en cada derivada.
X $\dfrac{(-1)^nn!}{x^{n}}$ ~ Comprueba con $n=1$: $-1/x^2$.
X $\dfrac{(-1)^n}{x^{n+1}}$ ~ Falta el factorial: $f''=2/x^3$, $f'''=-6/x^4$.
S $f'=-x^{-2}$, $f''=2x^{-3}$, $f'''=-6x^{-4}$.
S Signo $(-1)^n$, coeficiente $n!$, exponente $-(n+1)$.
S $f^{(n)}(x)=\dfrac{(-1)^nn!}{x^{n+1}}$.
@P s3 :: 2 :: dsup,tri
Q La derivada $n$-ésima de $f(x)=\operatorname{sen}3x$ es:
A $3^n\operatorname{sen}\!\left(3x+\frac{n\pi}{2}\right)$
X $\operatorname{sen}\!\left(3x+\frac{n\pi}{2}\right)$ ~ Cada derivada saca un factor $3$.
X $3^n\cos\!\left(3x+\frac{n\pi}{2}\right)$ ~ Con $n=0$ debe dar $\operatorname{sen}3x$.
X $3n\operatorname{sen}\!\left(3x+\frac{n\pi}{2}\right)$ ~ Los factores se multiplican: $3^n$, no $3n$.
S $f'=3\cos3x=3\operatorname{sen}\left(3x+\frac\pi2\right)$.
S Cada derivada multiplica por $3$ y suma $\frac\pi2$ al ángulo.
S $f^{(n)}(x)=3^n\operatorname{sen}\left(3x+\frac{n\pi}{2}\right)$.
@P s4 :: 2 :: leib,expo
Q La derivada $n$-ésima de $f(x)=xe^x$ es:
A $(x+n)e^x$
X $xe^x$ ~ Solo $e^x$ queda igual; el factor $x$ aporta términos.
X $nxe^x$ ~ Comprueba con $n=1$: $(x+1)e^x$.
X $(x+n!)e^x$ ~ El coeficiente es $\binom n1=n$.
S Leibniz: $\binom n0xe^x+\binom n1\cdot1\cdot e^x$.
S Los demás sumandos se anulan porque $x''=0$.
S $=(x+n)e^x$.
@P s5 :: 2 :: dsup,expo
Q Si $y=e^{2x}\cos x$, entonces $y''-4y'$ es igual a:
A $-5y$
X $5y$ ~ Signo: $y''-4y'+5y=0$.
X $-4y$ ~ Recalcula $y''=e^{2x}(3\cos x-4\operatorname{sen}x)$.
X $3y$ ~ Los términos con seno se cancelan, pero $3-8=-5$.
S $y'=e^{2x}(2\cos x-\operatorname{sen}x)$.
S $y''=e^{2x}(3\cos x-4\operatorname{sen}x)$.
S $y''-4y'=e^{2x}(3\cos x-8\cos x)=-5e^{2x}\cos x$.
S $=-5y$.
@P s6 :: 3 :: dfrac,dsup
Q La derivada $n$-ésima de $f(x)=\dfrac{1}{x^2-1}$ es:
A $\dfrac{(-1)^nn!}{2}\left[\dfrac{1}{(x-1)^{n+1}}-\dfrac{1}{(x+1)^{n+1}}\right]$
X $\dfrac{(-1)^nn!}{(x^2-1)^{n+1}}$ ~ Falta la cadena: el patrón de $1/u$ no vale con $u=x^2-1$.
X $\dfrac{(-1)^nn!}{2}\left[\dfrac{1}{(x-1)^{n+1}}+\dfrac{1}{(x+1)^{n+1}}\right]$ ~ Las fracciones parciales se restan.
X $(-1)^nn!\left[\dfrac{1}{(x-1)^{n+1}}-\dfrac{1}{(x+1)^{n+1}}\right]$ ~ Falta el factor $\frac12$.
S $\dfrac{1}{x^2-1}=\dfrac12\left[\dfrac{1}{x-1}-\dfrac{1}{x+1}\right]$.
S $\left(\dfrac{1}{x\mp1}\right)^{(n)}=\dfrac{(-1)^nn!}{(x\mp1)^{n+1}}$.
S Combina ambos con el factor $\frac12$.
@P s7 :: 3 :: leib,tri
Q Si $f(x)=x^2\operatorname{sen}x$, halla $f^{(11)}(0)$.
A $110$
X $55$ ~ Falta el factor $(x^2)''=2$.
X $-110$ ~ $\operatorname{sen}^{(9)}=\cos$, y $\cos0=+1$.
X $0$ ~ El sumando $k=2$ no se anula en $0$.
S Leibniz: solo $k=0,1,2$ para $x^2$. En $x=0$ los sumandos con $x^2$ y $2x$ se anulan.
S Queda $\binom{11}{2}\cdot2\cdot(\operatorname{sen}x)^{(9)}\big|_0$.
S $(\operatorname{sen}x)^{(9)}=\cos x$ porque $9=4\cdot2+1$.
S $55\cdot2\cdot1=110$.
@F ¿Cuál es la derivada número $n$ de $\dfrac{1}{x+a}$? :: $\dfrac{(-1)^n\,n!}{(x+a)^{n+1}}$ :: El signo se alterna, los números $1,2,6,24$ son factoriales y el exponente es uno más que el número de derivadas.
@F ¿Cuál es la derivada número $n$ de $\operatorname{sen}(ax)$? :: $a^n\operatorname{sen}\!\left(ax+\frac{n\pi}{2}\right)$ :: Cada derivada saca un factor $a$ y adelanta la ola un cuarto de vuelta, $\frac\pi2$. Con $n=1$ da $a\cos(ax)$, como debe ser.
@F ¿Con qué fórmula se deriva $n$ veces un producto $f\cdot g$? :: $\sum\limits_{k=0}^n\binom nkf^{(k)}g^{(n-k)}$ :: Se llama fórmula de Leibniz. $f^{(k)}$ es la derivada número $k$ de $f$. Conviene cuando $f$ es un polinomio, porque sus derivadas se acaban.
@F ¿Cuál es la derivada número $n$ de $\ln x$? :: $\dfrac{(-1)^{n-1}(n-1)!}{x^n}$ :: La primera derivada es $\frac1x$. Desde ahí se repite el patrón de $\frac1x$, pero con una derivada menos: por eso aparece $n-1$.

@U raz :: Razones de cambio relacionadas :: Razones
@T rmet :: Método en cinco pasos
Dibuja y nombra las variables. Escribe qué razón conoces y cuál buscas. Halla una ecuación que relacione las variables. Deriva respecto de $t$. Recién al final reemplaza los valores del instante.
= \frac{dy}{dt}=\frac{dy}{dx}\cdot\frac{dx}{dt}
! Si reemplazas los números antes de derivar, conviertes variables en constantes y todo da cero.
@T rgeo :: Ecuaciones que más se usan
= V_{esfera}=\tfrac43\pi r^3,\quad V_{cono}=\tfrac13\pi r^2h,\quad x^2+y^2=L^2
En un cono, usa semejanza para escribir $r$ en función de $h$ antes de derivar. Con sombras, plantea triángulos semejantes. Con ángulos de elevación, usa $\tan\theta$.
! Una razón negativa indica que la cantidad disminuye.
@P z1 :: 1 :: rmet,rgeo
Q El radio de una esfera crece a $2$ cm/s. ¿A qué razón crece su volumen cuando $r=5$ cm?
A $200\pi\text{ cm}^3/\text{s}$
X $100\pi\text{ cm}^3/\text{s}$ ~ Falta multiplicar por $dr/dt=2$.
X $\frac{500\pi}{3}\text{ cm}^3/\text{s}$ ~ Ese es el volumen, no su razón de cambio.
X $50\pi\text{ cm}^3/\text{s}$ ~ La derivada es $4\pi r^2$: perdiste el $4$.
S $V=\frac43\pi r^3\Rightarrow\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$.
S $=4\pi(25)(2)$.
S $=200\pi\text{ cm}^3/\text{s}$.
@P z2 :: 1 :: rmet,impl
Q Una escalera de $5$ m se apoya en una pared. Su base se aleja a $1$ m/s. ¿Con qué rapidez baja el extremo superior cuando la base está a $3$ m de la pared?
A $\frac34$ m/s
X $\frac43$ m/s ~ Invertiste: es $x/y$ con $x=3$, $y=4$.
X $1$ m/s ~ Las dos rapideces no son iguales: depende de $x/y$.
X $\frac35$ m/s ~ Dividiste entre la longitud de la escalera, no entre la altura.
S $x^2+y^2=25$. Con $x=3$, $y=4$.
S Deriva: $x\frac{dx}{dt}+y\frac{dy}{dt}=0$.
S $3(1)+4\frac{dy}{dt}=0\Rightarrow\frac{dy}{dt}=-\frac34$.
S Baja a $\frac34$ m/s.
@P z3 :: 2 :: rgeo,rmet
Q Un tanque cónico invertido tiene radio $4$ m y altura $12$ m. Entra agua a $2\text{ m}^3/\text{min}$. ¿Con qué rapidez sube el nivel cuando la profundidad es $6$ m?
A $\dfrac{1}{2\pi}$ m/min
X $\dfrac{1}{8\pi}$ m/min ~ Usaste el radio del tanque; el radio del agua es $r=h/3=2$.
X $\dfrac{3}{2\pi}$ m/min ~ Derivaste con $r$ constante: $r$ también varía.
X $\dfrac{2}{9\pi}$ m/min ~ Evalúa $h=6$: $\frac{\pi h^2}{9}=4\pi$.
S Semejanza: $\dfrac rh=\dfrac{4}{12}\Rightarrow r=\dfrac h3$.
S $V=\frac13\pi\left(\frac h3\right)^2h=\dfrac{\pi h^3}{27}$.
S $\dfrac{dV}{dt}=\dfrac{\pi h^2}{9}\dfrac{dh}{dt}$. Con $h=6$: $2=4\pi\dfrac{dh}{dt}$.
S $\dfrac{dh}{dt}=\dfrac{1}{2\pi}$ m/min.
@P z4 :: 2 :: rmet,impl
Q Dos autos salen del mismo cruce: uno al norte a $60$ km/h y otro al este a $80$ km/h. ¿A qué razón se separan cuando están a $30$ km y $40$ km del cruce?
A $100$ km/h
X $140$ km/h ~ No se suman las rapideces: las direcciones son perpendiculares.
X $70$ km/h ~ No es el promedio; deriva $D^2=x^2+y^2$.
X $50$ km/h ~ Esa es la distancia, $50$ km.
S $D^2=x^2+y^2$. Con $30$ y $40$, $D=50$.
S $D\,D'=x\,x'+y\,y'$.
S $50D'=30\cdot60+40\cdot80=5000$.
S $D'=100$ km/h.
@P z5 :: 2 :: rgeo,rmet
Q Una persona de $1{,}8$ m se aleja de un poste de luz de $6$ m a $1{,}2$ m/s. ¿Con qué rapidez se mueve la punta de su sombra?
A $\dfrac{12}{7}$ m/s
X $\dfrac{18}{35}$ m/s ~ Esa es la rapidez con que crece la sombra; la punta además avanza con la persona.
X $1{,}2$ m/s ~ La punta avanza más rápido que la persona.
X $4$ m/s ~ Revisa la semejanza: $\frac{6}{x+s}=\frac{1{,}8}{s}$.
S $x$: distancia al poste; $s$: sombra. Semejanza: $\dfrac{6}{x+s}=\dfrac{1{,}8}{s}$.
S $4{,}2s=1{,}8x\Rightarrow s=\dfrac37x$.
S La punta está en $x+s=\dfrac{10}{7}x$.
S Rapidez: $\dfrac{10}{7}(1{,}2)=\dfrac{12}{7}$ m/s.
@P z6 :: 2 :: rgeo,arc
Q Un globo sube verticalmente a $3$ m/s. Un observador está a $40$ m del punto de despegue. ¿Con qué rapidez crece el ángulo de elevación cuando el globo está a $30$ m de altura?
A $\dfrac{6}{125}$ rad/s
X $\dfrac{3}{40}$ rad/s ~ Falta dividir entre $\sec^2\theta$.
X $\dfrac{15}{128}$ rad/s ~ Multiplicaste por $\sec^2\theta$ en vez de dividir.
X $\dfrac{3}{50}$ rad/s ~ Falta un factor $\cos\theta$: se divide entre $\sec^2\theta$.
S $\tan\theta=\dfrac{h}{40}$.
S Deriva: $\sec^2\theta\,\theta'=\dfrac{h'}{40}=\dfrac{3}{40}$.
S Con $h=30$, hipotenusa $50$: $\sec^2\theta=\left(\frac{50}{40}\right)^2=\dfrac{25}{16}$.
S $\theta'=\dfrac{3}{40}\cdot\dfrac{16}{25}=\dfrac{6}{125}$ rad/s.
@P z7 :: 3 :: rmet,cad
Q Un punto se mueve sobre $y=\sqrt x$ con $\dfrac{dx}{dt}=4$. ¿A qué razón cambia su distancia al origen cuando pasa por $(4,2)$?
A $\dfrac{9\sqrt5}{5}$
X $\dfrac{8\sqrt5}{5}$ ~ Falta el aporte de $y$: $D^2=x^2+x$.
X $18$ ~ Falta dividir entre $D=2\sqrt5$.
X $\dfrac{18\sqrt5}{5}$ ~ Falta el $2$ de $2DD'$.
S $D^2=x^2+y^2=x^2+x$.
S $2DD'=(2x+1)x'$.
S En $(4,2)$: $D=\sqrt{20}=2\sqrt5$, así que $4\sqrt5\,D'=9\cdot4=36$.
S $D'=\dfrac{9}{\sqrt5}=\dfrac{9\sqrt5}{5}$.
@F En un problema de razones de cambio, ¿en qué momento reemplazas los números del instante? :: Al final, **después** de derivar respecto del tiempo :: Si los pones antes, las variables se vuelven números fijos y sus derivadas dan $0$. Primero ecuación, luego derivada, al final los datos. :: escalera
@F El radio de una esfera cambia con el tiempo. ¿Cómo cambia su volumen, $\dfrac{dV}{dt}$? :: $\dfrac{dV}{dt}=4\pi r^2\,\dfrac{dr}{dt}$ :: Se deriva $V=\frac43\pi r^3$ con la cadena. $4\pi r^2$ es la superficie de la esfera: al crecer se le agrega una capa.
@F En un tanque cónico cambian el radio $r$ y la altura $h$ del agua. ¿Qué haces antes de derivar? :: Escribir $r$ usando $h$, por semejanza de triángulos :: El volumen tiene dos variables y conviene dejar una. El agua tiene la misma forma que el tanque, así que $\frac rh$ es igual en los dos. :: cono

@U teo :: Rolle, valor medio y L'Hospital :: Teoremas
@T rol :: Teorema de Rolle
Si $f$ es continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$, existe $c\in(a,b)$ con
= f'(c)=0
Uso típico: probar que una ecuación tiene a lo más cierto número de raíces. Si $f'$ no se anula, $f$ tiene como máximo una raíz.
! Verifica las tres hipótesis por escrito: en una práctica valen puntos.
@T tvm :: Teorema del valor medio
Si $f$ es continua en $[a,b]$ y derivable en $(a,b)$, existe $c\in(a,b)$ con
= f'(c)=\frac{f(b)-f(a)}{b-a}
La tangente en $c$ es paralela a la secante. Sirve para acotar: si $f'\le M$, entonces $f(b)-f(a)\le M(b-a)$.
! El valor $c$ debe quedar dentro del intervalo: descarta los que no.
@T lh :: Regla de L'Hospital
Si el límite es de la forma $\frac00$ o $\frac\infty\infty$ y existe el límite del cociente de derivadas:
= \lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}
Se puede repetir mientras siga la indeterminación.
! Se derivan numerador y denominador por separado; no es la regla del cociente. Y comprueba la indeterminación cada vez.
@T lhi :: Otras formas indeterminadas
$0\cdot\infty$: pasa un factor al denominador. $\infty-\infty$: común denominador. Para $1^\infty$, $0^0$, $\infty^0$:
= \lim f^g=e^{\lim g\ln f}
En el caso $1^\infty$ hay un atajo: $\lim f^g=e^{\lim g(f-1)}$.
! No olvides regresar a la exponencial al final.
@P v1 :: 1 :: tvm
Q Halla el $c$ del teorema del valor medio para $f(x)=x^3-x$ en $[0,2]$.
A $\dfrac{2\sqrt3}{3}$
X $1$ ~ $c$ no es siempre el punto medio.
X $\dfrac{\sqrt3}{3}$ ~ Resolviste $f'(c)=0$, no $f'(c)=3$.
X $\pm\dfrac{2\sqrt3}{3}$ ~ El valor negativo está fuera de $(0,2)$.
S Pendiente media: $\dfrac{f(2)-f(0)}{2}=\dfrac62=3$.
S $3c^2-1=3\Rightarrow c^2=\dfrac43$.
S En $(0,2)$: $c=\dfrac{2}{\sqrt3}=\dfrac{2\sqrt3}{3}$.
@P v2 :: 1 :: rol
Q ¿Cuál función cumple las hipótesis del teorema de Rolle en $[-1,1]$?
A $f(x)=x^4-x^2$
X $f(x)=|x|$ ~ No es derivable en $0$.
X $f(x)=x^3$ ~ $f(-1)\ne f(1)$.
X $f(x)=\dfrac{1}{x^2}$ ~ No es continua en $0$.
S Se necesita: continua en $[-1,1]$, derivable en $(-1,1)$ y $f(-1)=f(1)$.
S $x^4-x^2$ es polinomio y vale $0$ en ambos extremos: cumple.
S Las otras fallan en derivabilidad, igualdad de extremos o continuidad.
@P v3 :: 2 :: lh
Q Calcula $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$.
A $\dfrac12$
X $0$ ~ Después de derivar una vez sigue siendo $0/0$: repite.
X $1$ ~ El denominador deriva en $2x$ y luego en $2$.
X $\infty$ ~ Comprueba la indeterminación antes de concluir.
S Es $0/0$. Deriva: $\dfrac{e^x-1}{2x}$, otra vez $0/0$.
S Deriva de nuevo: $\dfrac{e^x}{2}$.
S En $0$: $\dfrac12$.
@P v4 :: 2 :: lhi
Q Calcula $\displaystyle\lim_{x\to0^+}x^2\ln x$.
A $0$
X $-\infty$ ~ $0\cdot\infty$ es indeterminada: la potencia gana al logaritmo.
X $-\dfrac12$ ~ Al simplificar queda $-\frac{x^2}{2}$, que tiende a $0$.
X $1$ ~ No es una forma exponencial.
S Forma $0\cdot(-\infty)$: escribe $\dfrac{\ln x}{x^{-2}}$.
S L'Hospital: $\dfrac{1/x}{-2x^{-3}}=-\dfrac{x^2}{2}$.
S Tiende a $0$.
@P v5 :: 2 :: lhi,lh
Q Calcula $\displaystyle\lim_{x\to1}\left(\frac{1}{\ln x}-\frac{1}{x-1}\right)$.
A $\dfrac12$
X $0$ ~ $\infty-\infty$ no es $0$.
X $1$ ~ Revisa la segunda derivada del denominador: tiende a $2$.
X $-\dfrac12$ ~ Orden de la resta: $\frac{x-1-\ln x}{(x-1)\ln x}$.
S Común denominador: $\dfrac{x-1-\ln x}{(x-1)\ln x}$, forma $0/0$.
S L'Hospital: $\dfrac{1-\frac1x}{\ln x+\frac{x-1}{x}}=\dfrac{x-1}{x\ln x+x-1}$.
S Otra vez: $\dfrac{1}{\ln x+2}\to\dfrac12$.
@P v6 :: 3 :: lhi,lh
Q Calcula $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}$.
A $e^{-1/2}$
X $1$ ~ $1^\infty$ es indeterminada.
X $-\dfrac12$ ~ Ese es el límite del exponente: falta regresar a $e$.
X $e^{1/2}$ ~ Signo: $\ln(\cos x)$ es negativo cerca de $0$.
S Forma $1^\infty$: $L=e^{\lim\frac{\ln\cos x}{x^2}}$.
S L'Hospital: $\dfrac{-\tan x}{2x}$.
S Como $\frac{\tan x}{x}\to1$, el exponente tiende a $-\frac12$.
S $L=e^{-1/2}$.
@P v7 :: 2 :: rol
Q ¿Cuántas raíces reales tiene $x^3+3x-7=0$?
A Exactamente una
X Tres ~ Su derivada nunca se anula: no puede haber dos raíces.
X Ninguna ~ Un polinomio de grado impar siempre tiene al menos una.
X Dos ~ Por Rolle, dos raíces exigirían $f'(c)=0$.
S Existencia: $f(1)=-3<0$ y $f(2)=7>0$; por el valor intermedio hay una raíz.
S Unicidad: $f'(x)=3x^2+3>0$ siempre.
S Si hubiera dos raíces, por Rolle existiría $c$ con $f'(c)=0$: contradicción.
@P v8 :: 3 :: tvm
Q Si $f(0)=-3$ y $f'(x)\le5$ para todo $x$, ¿cuál es el mayor valor posible de $f(2)$?
A $7$
X $10$ ~ Falta sumar $f(0)=-3$.
X $2$ ~ El intervalo mide $2$: el aumento máximo es $5\cdot2$.
X $13$ ~ Restaste $f(0)$ con el signo cambiado.
S Valor medio en $[0,2]$: $f(2)-f(0)=f'(c)\cdot2$.
S $f(2)=-3+2f'(c)\le-3+10$.
S Máximo: $7$ (se alcanza con $f(x)=5x-3$).
@F ¿Qué tres condiciones pide el teorema de Rolle en el intervalo de $a$ a $b$? :: Continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$ :: Sin saltos, sin esquinas y con la misma altura al inicio y al final. Entonces en algún lugar la tangente es horizontal. :: rolle
@F ¿Qué asegura el teorema del valor medio? :: Existe $c$ entre $a$ y $b$ con $f'(c)=\dfrac{f(b)-f(a)}{b-a}$ :: En algún lugar la pendiente exacta es igual a la pendiente promedio. En la gráfica, la tangente es paralela a la recta que une el inicio y el final. :: tvm
@F ¿Con qué formas puedes usar directamente la regla de L'Hospital? :: Solo con $\dfrac00$ y $\dfrac\infty\infty$ :: Son formas indeterminadas: no dicen cuánto vale el límite. Si sale otra, como $0\cdot\infty$, primero conviértela en fracción.
@F Sale la forma $1^\infty$. ¿Cuál es el atajo para $\lim f^g$? :: $\lim f^g=e^{\lim g\,(f-1)}$ :: $1^\infty$ no es $1$: la base solo se acerca a $1$. El atajo cambia el problema por un límite más fácil, en el exponente de $e$.

@U ext :: Extremos, concavidad y optimización :: Extremos
@T cre :: Crecimiento y puntos críticos
$f'>0$ en un intervalo: $f$ crece. $f'<0$: decrece. Un punto crítico es un $c$ del dominio con $f'(c)=0$ o donde $f'(c)$ no existe.
Criterio de la primera derivada: si $f'$ cambia de $+$ a $-$ hay máximo relativo; de $-$ a $+$, mínimo.
! $f'(c)=0$ no garantiza extremo: mira $x^3$ en $0$.
@T conc :: Concavidad e inflexión
$f''>0$: cóncava hacia arriba. $f''<0$: cóncava hacia abajo. Hay punto de inflexión donde $f$ es continua y la concavidad cambia.
= f'(c)=0,\ f''(c)<0\Rightarrow\text{máximo};\qquad f'(c)=0,\ f''(c)>0\Rightarrow\text{mínimo}
! Si $f''(c)=0$ el criterio no decide: usa la primera derivada.
@T abso :: Extremos absolutos en $[a,b]$
Por Weierstrass, si $f$ es continua en $[a,b]$ alcanza máximo y mínimo. Evalúa $f$ en los puntos críticos interiores y en los extremos $a$ y $b$, y compara.
! Olvidar los extremos del intervalo es el error típico.
@T opt :: Optimización
Escribe la cantidad a optimizar, usa la restricción para dejarla en una sola variable, indica el dominio, deriva, iguala a cero y justifica que es máximo o mínimo.
! Lee qué piden: el valor de $x$, las dimensiones o el valor óptimo.
@P x1 :: 1 :: cre
Q Sea $f(x)=x^3-3x^2-9x+5$. ¿Dónde alcanza su máximo y mínimo relativos?
A Máximo en $x=-1$, mínimo en $x=3$
X Máximo en $x=3$, mínimo en $x=-1$ ~ Mira el signo de $f'$: pasa de $+$ a $-$ en $-1$.
X Máximo en $x=-3$, mínimo en $x=1$ ~ Factoriza bien: $x^2-2x-3=(x-3)(x+1)$.
X No tiene extremos ~ $f'$ tiene dos raíces reales con cambio de signo.
S $f'(x)=3x^2-6x-9=3(x-3)(x+1)$.
S $f'>0$ si $x<-1$, $f'<0$ en $(-1,3)$, $f'>0$ si $x>3$.
S Máximo relativo en $-1$ y mínimo relativo en $3$.
@P x2 :: 2 :: conc
Q Halla los puntos de inflexión de $f(x)=x^4-4x^3$.
A $(0,0)$ y $(2,-16)$
X $(0,0)$ y $(3,-27)$ ~ Esos son los puntos críticos, donde $f'=0$.
X $(2,-16)$ solamente ~ En $0$ la concavidad también cambia.
X $(0,0)$ solamente ~ $f''(2)=0$ y también cambia de signo.
S $f''(x)=12x^2-24x=12x(x-2)$.
S Signos: $+$ si $x<0$, $-$ en $(0,2)$, $+$ si $x>2$.
S Cambia en $0$ y en $2$: $f(0)=0$, $f(2)=16-32=-16$.
@P x3 :: 1 :: abso
Q Halla el máximo y el mínimo absolutos de $f(x)=x^3-3x+1$ en $[0,3]$.
A Máximo $19$, mínimo $-1$
X Máximo $3$, mínimo $-1$ ~ $x=-1$ está fuera de $[0,3]$.
X Máximo $19$, mínimo $1$ ~ Falta evaluar el punto crítico $x=1$.
X Máximo $1$, mínimo $-1$ ~ Falta evaluar el extremo $x=3$.
S $f'(x)=3x^2-3=0\Rightarrow x=1$ (el $-1$ no está en $[0,3]$).
S $f(0)=1$, $f(1)=-1$, $f(3)=27-9+1=19$.
S Máximo $19$ y mínimo $-1$.
@P x4 :: 2 :: cre,log
Q El valor máximo de $f(x)=\dfrac{\ln x}{x}$, $x>0$, es:
A $\dfrac1e$
X $e$ ~ Esa es la abscisa; piden el valor de la función.
X $1$ ~ $f(1)=0$; el crítico es $x=e$.
X $0$ ~ $f(e)=\frac{\ln e}{e}$, no $0$.
S $f'(x)=\dfrac{1-\ln x}{x^2}$.
S $f'(x)=0\Rightarrow x=e$. Pasa de $+$ a $-$: máximo.
S $f(e)=\dfrac1e$.
@P x5 :: 2 :: opt
Q De una lámina cuadrada de $12$ cm se cortan cuadrados iguales en las esquinas y se dobla para formar una caja sin tapa. ¿Cuál es el volumen máximo?
A $128\text{ cm}^3$
X $2\text{ cm}^3$ ~ Ese es el lado del corte, no el volumen.
X $108\text{ cm}^3$ ~ Con $x=3$ se obtiene $108$, pero no es el crítico.
X $200\text{ cm}^3$ ~ Se descuentan dos cortes por lado: $12-2x$.
S $V(x)=x(12-2x)^2$, $0<x<6$.
S $V'(x)=(12-2x)(12-6x)=0\Rightarrow x=2$ (el $6$ da volumen cero).
S $V(2)=2\cdot8^2=128$.
@P x6 :: 3 :: opt,rgeo
Q Una lata cilíndrica con tapa debe contener un volumen fijo $V$. ¿Qué relación minimiza el material?
A $h=2r$
X $h=r$ ~ Esa es la relación para un cilindro sin tapa.
X $h=4r$ ~ Revisa: $4\pi r^3=2V$ y $V=\pi r^2h$.
X $r=2h$ ~ Está invertida.
S $S=2\pi r^2+2\pi rh$ con $h=\dfrac{V}{\pi r^2}$: $S(r)=2\pi r^2+\dfrac{2V}{r}$.
S $S'(r)=4\pi r-\dfrac{2V}{r^2}=0\Rightarrow V=2\pi r^3$.
S $S''>0$: es mínimo. $h=\dfrac{2\pi r^3}{\pi r^2}=2r$.
@P x7 :: 3 :: opt,cad
Q Halla el área máxima de un rectángulo inscrito en un semicírculo de radio $R$, con un lado sobre el diámetro.
A $R^2$
X $2R^2$ ~ Con $x=R/\sqrt2$: $2x\cdot y=2\cdot\frac{R}{\sqrt2}\cdot\frac{R}{\sqrt2}$.
X $\dfrac{R^2}{2}$ ~ La base es $2x$, no $x$.
X $\dfrac{\pi R^2}{4}$ ~ Esa es la mitad del área del semicírculo.
S $A(x)=2x\sqrt{R^2-x^2}$, $0<x<R$.
S $A'(x)=\dfrac{2(R^2-2x^2)}{\sqrt{R^2-x^2}}=0\Rightarrow x=\dfrac{R}{\sqrt2}$.
S $A=2\cdot\dfrac{R}{\sqrt2}\cdot\dfrac{R}{\sqrt2}=R^2$. En los bordes $A=0$, así que es máximo.
@P x8 :: 3 :: cre,conc
Q $f(x)=x^3+ax^2+bx$ tiene máximo relativo en $x=-1$ y mínimo relativo en $x=3$. Halla $a+b$.
A $-12$
X $12$ ~ Signos: $a=-3$ y $b=-9$.
X $-6$ ~ $a=-3$; revisa $b=3(-1)(3)$.
X $6$ ~ La suma de raíces es $-\frac{2a}{3}=2$.
S $f'(x)=3x^2+2ax+b$ tiene raíces $-1$ y $3$.
S $f'(x)=3(x+1)(x-3)=3x^2-6x-9$.
S $2a=-6\Rightarrow a=-3$ y $b=-9$. Suma: $-12$.
@F ¿Qué es un punto crítico de $f$? :: Un $c$ del dominio donde $f'(c)=0$ o $f'(c)$ no existe :: Son los únicos lugares donde la curva puede pasar de subir a bajar o al revés. Por eso ahí se buscan los máximos y mínimos. :: extre
@F $f'$ pasa de positiva a negativa en $c$. ¿Qué hay en $c$? :: Un **máximo** relativo :: Positiva significa que sube y negativa que baja. Subir y luego bajar deja una cima. :: extre
@F En $c$ la pendiente es cero, $f'(c)=0$, y además $f''(c)>0$. ¿Qué hay en $c$? :: Un **mínimo** relativo :: $f''$ positiva dice que la curva se dobla como una taza. Con pendiente cero, estás en el fondo de la taza. :: conca
@F Buscas el punto más alto y el más bajo en el tramo de $a$ a $b$. ¿Dónde evalúas $f$? :: En los puntos críticos de adentro, en $a$ y en $b$ :: Solo ahí puede estar el más alto o el más bajo. Calcula la altura en cada uno y compara. :: absol

@C Deriva $f(x)=\operatorname{sen}(x^2)$
- Exterior: $\operatorname{sen}u$. Interior: $u=x^2$.
- $u'=2x$.
* $f'(x)=\cos(2x)\cdot2x$.
! Lo de adentro queda intacto: $f'(x)=2x\cos(x^2)$.
t cad
@C Deriva $f(x)=\dfrac{x}{x^2+1}$
- $f'(x)=\dfrac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}$.
* $=\dfrac{x^2+1+2x^2}{(x^2+1)^2}$.
- Se agrupan los términos semejantes del numerador.
! El segundo término se resta: el numerador es $x^2+1-2x^2=1-x^2$.
t coc
@C Deriva $y=2^x$
- La base es constante y el exponente, variable.
* Por la regla de la potencia, $y'=x\cdot2^{x-1}$.
- Se evalúa donde haga falta.
! Con base constante se usa $(a^x)'=a^x\ln a$: $y'=2^x\ln2$.
t expo
@C Halla $y'$ si $x^2+xy=4$
* Deriva: $2x+y'=0$.
- Despeja: $y'$ queda en función de $x$.
- Se evalúa en el punto.
! $xy$ es un producto: $(xy)'=y+xy'$. Queda $2x+y+xy'=0$.
t impl
@C Halla $a,b$ para que $f(x)=\begin{cases}x^2+1,&x\le1\\ax+b,&x>1\end{cases}$ sea derivable en $1$
- Derivadas laterales: $2$ y $a$. Entonces $a=2$.
- Continuidad: $1^2+1=a+b$.
* $b=2+2=4$.
! Despeja $b=2-a=0$.
t cont
@C Calcula $\displaystyle\lim_{x\to0}\frac{\operatorname{sen}x}{x+1}$
- Evalúa: numerador $0$, denominador $1$.
* Aplica L'Hospital: $\lim\dfrac{\cos x}{1}$.
- $=1$.
! No es $\frac00$: el límite es directo, $\frac01=0$. L'Hospital exige indeterminación.
t lh
@C Agua entra a un cono con $r=\frac h2$. Halla $\frac{dh}{dt}$
- $V=\frac13\pi r^2h$.
- $V=\frac{\pi h^3}{12}$.
* $\dfrac{dV}{dt}=\dfrac{\pi h^2}{4}$.
- Se despeja la razón pedida.
! Falta la cadena: $\dfrac{dV}{dt}=\dfrac{\pi h^2}{4}\cdot\dfrac{dh}{dt}$.
t rmet
@C Halla la tangente a $y=x^2$ que pasa por $(0,-1)$, con $a>0$
- $y'=2x$.
* La pendiente es $2(0)=0$, así que la recta es $y=-1$.
- Se verifica el resultado.
! $(0,-1)$ no está en la curva. Con tangencia en $a$: $-1-a^2=-2a^2$, $a=1$, y la recta es $y=2x-1$.
t rext
@C Con $x=t^2$, $y=t^3$, halla $\dfrac{d^2y}{dx^2}$
- $x'=2t$, $y'=3t^2$.
- $\dfrac{dy}{dx}=\dfrac{3t}{2}$.
* $\dfrac{d^2y}{dx^2}=\dfrac32$.
! Falta dividir entre $x'(t)=2t$: el resultado es $\dfrac{3}{4t}$.
t para
@C Deriva $y=x^{x^2}$
- $\ln y=x^2\ln x$.
- $\dfrac{y'}{y}=2x\ln x+x$.
* $y'=2x\ln x+x$.
! Falta multiplicar por $y$: $y'=x^{x^2}(2x\ln x+x)$.
t dlog
@C Halla los extremos absolutos de $f(x)=x^2-2x$ en $[0,4]$
- $f'(x)=2x-2=0\Rightarrow x=1$.
- $f(1)=-1$.
* Como $f(0)=0$, el máximo absoluto es $0$.
! Falta evaluar el otro extremo: $f(4)=8$ es el máximo absoluto.
t abso
@C Si $f(x)=x^3+2x$, halla $(f^{-1})'(3)$
- $f'(x)=3x^2+2$.
* $f'(3)=29$, entonces $(f^{-1})'(3)=\dfrac{1}{29}$.
- Se expresa como fracción irreducible.
! Primero resuelve $f(a)=3$: $a=1$. Luego $(f^{-1})'(3)=\dfrac{1}{f'(1)}=\dfrac15$.
t finv
`;

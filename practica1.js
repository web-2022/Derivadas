/* Más ejercicios de práctica: Definición (hasta 20), Reglas (hasta 30) y Cadena (hasta 40).
   Mismo formato que contenido.js (ejercicios), pistas.js y graficos.js; aquí van juntos y se suman. */
window.RAW += String.raw`
@U def
@P d9 :: 1 :: base
Q Si $f(x)=x^2-3x$, halla $f(-2)$.
A $10$
X $-2$ ~ $-3$ por $-2$ da $+6$, no $-6$: menos por menos es más.
X $2$ ~ $(-2)^2$ es $+4$, porque se multiplica $-2$ por sí mismo.
X $-10$ ~ Los dos términos salen positivos: $4$ y $6$.
S Cambia cada $x$ por $-2$: $(-2)^2-3(-2)$.
S $(-2)\times(-2)=4$ y $-3\times(-2)=6$.
S $4+6=10$.
@P d10 :: 1 :: base
Q Halla la pendiente de la recta que pasa por $(-1;2)$ y $(3;10)$.
A $2$
X $4$ ~ El avance es $3-(-1)=4$, no $3-1=2$: cuidado con el signo.
X $\dfrac12$ ~ Está volteada: lo que sube va arriba.
X $8$ ~ Eso es lo que sube. Falta dividir entre lo que avanza.
S Sube: $10-2=8$.
S Avanza: $3-(-1)=3+1=4$.
S Pendiente: $8\div4=2$.
@P d11 :: 1 :: def
Q Usando la definición, halla $f'(x)$ si $f(x)=7x+4$.
A $7$
X $7x$ ~ La $x$ se cancela al restar: queda solo el número.
X $11$ ~ El $4$ no aporta: un número solo no cambia.
X $4$ ~ $4$ es la altura en $x=0$. La pendiente es el número que multiplica a $x$.
S Cociente: $\dfrac{[7(x+h)+4]-[7x+4]}{h}$.
S Al abrir y restar solo queda $\dfrac{7h}{h}$.
S $\dfrac{7h}{h}=7$. No queda $h$, así que el límite es $7$.
@P d12 :: 1 :: def
Q Usando la definición, calcula $f'(1)$ si $f(x)=3x^2$.
A $6$
X $3$ ~ Ese es $f(1)$, la altura. Piden la pendiente.
X $2$ ~ Olvidaste el $3$ que multiplica.
X $9$ ~ El término $3h^2$ dividido entre $h$ da $3h$, que se hace $0$.
S Cociente: $\dfrac{3(1+h)^2-3}{h}$.
S Desarrolla: $3(1+2h+h^2)-3=6h+3h^2$.
S Divide entre $h$: $6+3h$. Cuando $h\to0$ queda $6$.
@P d13 :: 1 :: def
Q En $f(x)=x^2$, ¿cuál es la pendiente de la secante entre $x=1$ y $x=1+h$?
A $2+h$
X $2$ ~ Ese es el límite, la pendiente de la tangente. La secante todavía tiene $h$.
X $2h+h^2$ ~ Eso es lo que sube. Falta dividir entre $h$.
X $h$ ~ Falta el doble producto $2h$ al desarrollar $(1+h)^2$.
S Sube: $(1+h)^2-1^2=1+2h+h^2-1=2h+h^2$.
S Avanza: $(1+h)-1=h$.
S Pendiente: $\dfrac{2h+h^2}{h}=2+h$.
@P d14 :: 1 :: lat
Q ¿Qué ocurre con la derivada de $f(x)=|x-5|$ en $x=5$?
A No existe: las pendientes laterales son $-1$ y $1$
X Vale $0$ ~ $0$ es la altura $f(5)$, no la pendiente.
X Vale $1$ ~ Esa es solo la pendiente por la derecha.
X No existe porque hay un salto ~ La gráfica no se corta: tiene una esquina.
S A la izquierda de $5$, $|x-5|=5-x$: pendiente $-1$.
S A la derecha, $|x-5|=x-5$: pendiente $1$.
S Como $-1\ne1$, no hay derivada en $5$.
@P d15 :: 1 :: cont
Q ¿Cuál afirmación es siempre verdadera?
A Si $f$ tiene derivada en $2$, entonces es continua en $2$
X Si $f$ es continua en $2$, entonces tiene derivada en $2$ ~ $|x-2|$ es continua en $2$, pero tiene una esquina.
X Si $f(2)=0$, entonces $f'(2)=0$ ~ La altura no decide la pendiente: mira $x-2$.
X Si $f'(2)=0$, entonces $f(2)=0$ ~ Una recta horizontal a altura $5$ tiene pendiente $0$.
S Para tener una tangente, la curva no puede estar rota: derivable obliga a ser continua.
S Al revés falla: una esquina es continua, pero no tiene derivada.
S Altura y pendiente son datos distintos: uno en $0$ no obliga al otro.
@P d16 :: 2 :: def
Q Por definición, calcula $f'(4)$ si $f(x)=\sqrt x$.
A $\dfrac14$
X $2$ ~ Ese es $f(4)$, la altura.
X $\dfrac12$ ~ Abajo queda $\sqrt{4+h}+2$, que tiende a $4$, no a $2$.
X $4$ ~ Está volteado: la suma de raíces queda abajo.
S Cociente: $\dfrac{\sqrt{4+h}-2}{h}$. Con $h=0$ da $\frac00$.
S Multiplica arriba y abajo por $\sqrt{4+h}+2$ para quitar la raíz de arriba.
S Arriba queda $(4+h)-4=h$, y se cancela con la $h$ de abajo.
S Queda $\dfrac{1}{\sqrt{4+h}+2}\to\dfrac{1}{2+2}=\dfrac14$.
@P d17 :: 2 :: disf
Q Si $f$ es derivable en $a$, calcula $\displaystyle\lim_{h\to0}\frac{f(a-2h)-f(a)}{h}$.
A $-2f'(a)$
X $2f'(a)$ ~ El avance es $-2h$: el signo menos también sale.
X $-\dfrac12f'(a)$ ~ Se multiplica por $-2$; no se divide.
X $f'(a)$ ~ Arriba avanzas $-2h$ y abajo dice $h$: no coinciden.
S Dentro de $f$ el avance es $-2h$, así que abajo debe decir $-2h$.
S Multiplica y divide por $-2$: $-2\cdot\dfrac{f(a-2h)-f(a)}{-2h}$.
S La fracción tiende a $f'(a)$: resulta $-2f'(a)$.
@P d18 :: 2 :: def
Q Por definición, calcula $f'(1)$ si $f(x)=\dfrac{1}{x+1}$.
A $-\dfrac14$
X $\dfrac12$ ~ Ese es $f(1)$, la altura.
X $\dfrac14$ ~ Signo: $2-(2+h)=-h$.
X $-\dfrac12$ ~ Abajo queda $2(2+h)$, que tiende a $4$.
S Cociente: $\dfrac{\frac{1}{2+h}-\frac12}{h}$.
S Junta las fracciones: $\dfrac{1}{2+h}-\dfrac12=\dfrac{2-(2+h)}{2(2+h)}=\dfrac{-h}{2(2+h)}$.
S Divide entre $h$: $\dfrac{-1}{2(2+h)}$.
S Con $h\to0$: $-\dfrac14$.
@P d19 :: 2 :: cont,lat
Q ¿Para qué $a$ y $b$ es derivable en $1$ la función $f(x)=\begin{cases}x^2+1, & x\le1\\ ax+b, & x>1\end{cases}$?
A $a=2,\ b=0$
X $a=2,\ b=1$ ~ La pendiente está bien, pero las alturas no coinciden: $2+1\ne2$.
X $a=1,\ b=1$ ~ Se juntan, pero las pendientes son $2$ y $1$.
X $a=2,\ b=2$ ~ En $x=1$ la recta quedaría a altura $4$, y la curva está en $2$.
S Misma altura: $1^2+1=a+b$, es decir $a+b=2$.
S Misma pendiente: $2x$ en $1$ vale $2$, así que $a=2$.
S $2+b=2\Rightarrow b=0$.
@P d20 :: 3 :: disf,def
Q Si $f(3)=5$ y $f'(3)=4$, calcula $\displaystyle\lim_{x\to3}\frac{x\,f(3)-3f(x)}{x-3}$.
A $-7$
X $17$ ~ Signo: el segundo término se resta, $5-12$.
X $-12$ ~ Falta el aporte de $f(3)=5$.
X $1$ ~ Falta el $3$ que multiplica a $f'(3)$.
S Suma y resta $3f(3)$ arriba: $x f(3)-3f(3)-3f(x)+3f(3)$.
S Agrupa: $f(3)(x-3)-3[f(x)-f(3)]$.
S Divide entre $x-3$: $f(3)-3\cdot\dfrac{f(x)-f(3)}{x-3}$.
S El límite es $f(3)-3f'(3)=5-12=-7$.
@U reg
@P r9 :: 1 :: pot
Q Deriva $f(x)=5x^4$.
A $20x^3$
X $20x^4$ ~ Falta restar $1$ al exponente.
X $5x^3$ ~ Falta multiplicar por el $4$ que baja.
X $9x^3$ ~ El $5$ y el $4$ se multiplican; no se suman.
S El exponente $4$ baja: $5\cdot4=20$.
S Arriba queda $4-1=3$.
S $f'(x)=20x^3$.
@P r10 :: 1 :: pot
Q Deriva $f(x)=x^3-4x^2+6$.
A $3x^2-8x$
X $3x^2-8x+6$ ~ La derivada de un número solo es $0$.
X $3x^2-4x$ ~ En $4x^2$ baja el $2$: $4\cdot2=8$.
X $x^2-8x$ ~ En $x^3$ falta bajar el $3$.
S $(x^3)'=3x^2$.
S $(-4x^2)'=-8x$.
S $(6)'=0$. Total: $3x^2-8x$.
@P r11 :: 1 :: pot
Q Deriva $f(x)=\dfrac{1}{x^4}$.
A $-\dfrac{4}{x^5}$
X $-\dfrac{4}{x^3}$ ~ $-4-1=-5$: el exponente se aleja de cero.
X $\dfrac{4}{x^5}$ ~ Al bajar el $-4$, el signo menos también baja.
X $\dfrac{1}{4x^3}$ ~ No se deriva solo lo de abajo: primero escribe $x^{-4}$.
S Reescribe: $x^{-4}$.
S Baja el $-4$ y resta $1$: $-4x^{-5}$.
S Vuelve a fracción: $-\dfrac{4}{x^5}$.
@P r12 :: 1 :: pot
Q Deriva $f(x)=\sqrt[3]x$.
A $\dfrac{1}{3\sqrt[3]{x^2}}$
X $\dfrac{1}{2\sqrt[3]x}$ ~ Esa forma es de la raíz cuadrada. Aquí el exponente es $\frac13$.
X $\dfrac{1}{3\sqrt[3]x}$ ~ $\frac13-1=-\frac23$: abajo va $x$ elevado a $\frac23$.
X $3\sqrt[3]{x^2}$ ~ Baja $\frac13$, que va dividiendo, y el exponente queda negativo.
S Reescribe: $x^{1/3}$.
S Baja $\frac13$ y resta $1$: $\frac13x^{-2/3}$.
S $x^{2/3}=\sqrt[3]{x^2}$, y va abajo por ser negativo.
@P r13 :: 1 :: pot
Q Si $f(x)=2x^3-9x$, halla $f'(2)$.
A $15$
X $-2$ ~ Ese es $f(2)=16-18$, la altura.
X $24$ ~ Falta la derivada de $-9x$, que es $-9$.
X $3$ ~ En $2x^3$ baja el $3$: queda $6x^2$, que en $2$ vale $24$.
S Deriva: $f'(x)=6x^2-9$.
S Pon $x=2$: $6(4)-9$.
S $24-9=15$.
@P r14 :: 1 :: prod
Q Deriva $f(x)=(3x-1)(x+2)$.
A $6x+5$
X $3$ ~ Multiplicaste las derivadas: $3\cdot1$.
X $6x+7$ ~ Signo: el segundo sumando es $3x-1$, no $3x+1$.
X $3x+6$ ~ Falta el segundo sumando, $(3x-1)\cdot1$.
S Piezas: $f=3x-1$, $f'=3$; $g=x+2$, $g'=1$.
S $f'g+fg'=3(x+2)+(3x-1)$.
S $3x+6+3x-1=6x+5$.
@P r15 :: 1 :: prod,pot
Q Deriva $f(x)=x^2(x-4)$.
A $3x^2-8x$
X $2x$ ~ Multiplicaste las derivadas: $2x\cdot1$.
X $3x^2-4x$ ~ Al repartir, $2x\cdot(-4)=-8x$.
X $2x^2-8x$ ~ Falta sumar $x^2\cdot1$.
S $f'g+fg'=2x(x-4)+x^2\cdot1$.
S $2x^2-8x+x^2$.
S $3x^2-8x$.
@P r16 :: 1 :: coc
Q Deriva $f(x)=\dfrac{x}{x+1}$.
A $\dfrac{1}{(x+1)^2}$
X $1$ ~ Dividiste las derivadas: $1\div1$.
X $-\dfrac{1}{(x+1)^2}$ ~ Orden: primero $f'g$ y después se resta $fg'$.
X $\dfrac{2x+1}{(x+1)^2}$ ~ Arriba va una resta, no una suma.
S Piezas: $f=x$, $f'=1$; $g=x+1$, $g'=1$.
S $\dfrac{1\cdot(x+1)-x\cdot1}{(x+1)^2}$.
S Arriba: $x+1-x=1$.
@P r17 :: 1 :: pot
Q Deriva $f(x)=\dfrac5x$.
A $-\dfrac{5}{x^2}$
X $\dfrac{5}{x^2}$ ~ Al bajar el exponente $-1$ aparece el signo menos.
X $5$ ~ $x$ está dividiendo, no multiplicando.
X $-\dfrac5x$ ~ Falta restar $1$ al exponente: queda $-2$.
S Reescribe: $5x^{-1}$.
S Baja el $-1$ y resta $1$: $-5x^{-2}$.
S $=-\dfrac{5}{x^2}$.
@P r18 :: 2 :: simp,pot
Q Deriva $f(x)=\dfrac{x^2+1}{x}$.
A $1-\dfrac{1}{x^2}$
X $2x$ ~ Dividiste las derivadas: $2x\div1$.
X $1+\dfrac{1}{x^2}$ ~ La derivada de $\frac1x$ es negativa.
X $x+\dfrac1x$ ~ Simplificaste bien, pero falta derivar.
S Reparte: $\dfrac{x^2}{x}+\dfrac1x=x+\dfrac1x$.
S Deriva cada término: $1$ y $-\dfrac{1}{x^2}$.
S $f'(x)=1-\dfrac{1}{x^2}$.
@P r19 :: 2 :: simp,prod
Q Deriva $f(x)=(x^2-1)(x^3+x)$.
A $5x^4-1$
X $2x(3x^2+1)$ ~ Multiplicaste las derivadas.
X $5x^4+1$ ~ $-1$ por $x$ da $-x$: su derivada es $-1$.
X $5x^4-2x^2-1$ ~ Al multiplicar, $x^3$ y $-x^3$ se cancelan.
S Multiplica: $x^5+x^3-x^3-x$.
S Se cancelan: $f(x)=x^5-x$.
S $f'(x)=5x^4-1$.
@P r20 :: 2 :: coc
Q Deriva $f(x)=\dfrac{3x-2}{2x+5}$.
A $\dfrac{19}{(2x+5)^2}$
X $\dfrac{11}{(2x+5)^2}$ ~ Signo: $-2(3x-2)=-6x+4$.
X $\dfrac32$ ~ Dividiste las derivadas.
X $-\dfrac{19}{(2x+5)^2}$ ~ Invertiste el orden de la resta.
S $\dfrac{3(2x+5)-(3x-2)\cdot2}{(2x+5)^2}$.
S Arriba: $6x+15-6x+4$.
S $=\dfrac{19}{(2x+5)^2}$.
@P r21 :: 2 :: coc
Q Deriva $f(x)=\dfrac{x^2}{x-1}$.
A $\dfrac{x^2-2x}{(x-1)^2}$
X $\dfrac{3x^2-2x}{(x-1)^2}$ ~ Arriba se resta $x^2$, no se suma.
X $2x$ ~ Dividiste las derivadas.
X $\dfrac{2x-x^2}{(x-1)^2}$ ~ Invertiste el orden de la resta.
S $\dfrac{2x(x-1)-x^2\cdot1}{(x-1)^2}$.
S Arriba: $2x^2-2x-x^2$.
S $=\dfrac{x^2-2x}{(x-1)^2}$.
@P r22 :: 2 :: prod
Q Si $f(1)=4$, $f'(1)=-2$, $g(1)=3$ y $g'(1)=5$, halla $(fg)'(1)$.
A $14$
X $-10$ ~ Multiplicaste las derivadas: $-2\cdot5$.
X $26$ ~ Signo: $f'g=-6$, y $-6+20=14$.
X $-26$ ~ En el producto se suma; la resta es del cociente.
S $(fg)'(1)=f'(1)g(1)+f(1)g'(1)$.
S $=(-2)(3)+(4)(5)$.
S $=-6+20=14$.
@P r23 :: 2 :: pot,simp
Q Deriva $f(x)=\sqrt x\,(x^2+1)$.
A $\dfrac{5x^2+1}{2\sqrt x}$
X $\sqrt x$ ~ Multiplicaste las derivadas: $\frac{1}{2\sqrt x}\cdot2x$.
X $\dfrac{x^2+1}{2\sqrt x}$ ~ Falta el segundo sumando, $\sqrt x\cdot2x$.
X $\dfrac{5x^2-1}{2\sqrt x}$ ~ La derivada de $x^{1/2}$ es positiva.
S Reparte: $x^{1/2}\cdot x^2+x^{1/2}=x^{5/2}+x^{1/2}$.
S Deriva: $\frac52x^{3/2}+\frac12x^{-1/2}$.
S Saca $\dfrac{1}{2\sqrt x}$ de factor: queda $\dfrac{5x^2+1}{2\sqrt x}$.
@P r24 :: 2 :: coc,pot
Q Deriva $f(x)=\dfrac{\sqrt x-1}{\sqrt x+1}$.
A $\dfrac{1}{\sqrt x\,(\sqrt x+1)^2}$
X $\dfrac{1}{2\sqrt x\,(\sqrt x+1)^2}$ ~ Arriba, dentro del paréntesis, queda $2$, que se cancela con el $2$ de abajo.
X $\dfrac{1}{(\sqrt x+1)^2}$ ~ Falta el factor $\frac{1}{\sqrt x}$ de la derivada de la raíz.
X $-\dfrac{1}{\sqrt x\,(\sqrt x+1)^2}$ ~ Signo: $(\sqrt x+1)-(\sqrt x-1)=+2$.
S Arriba y abajo tienen la misma derivada: $\dfrac{1}{2\sqrt x}$.
S Numerador: $\dfrac{1}{2\sqrt x}\big[(\sqrt x+1)-(\sqrt x-1)\big]=\dfrac{1}{2\sqrt x}\cdot2$.
S $=\dfrac{1}{\sqrt x}$. Divide entre $(\sqrt x+1)^2$.
@P r25 :: 2 :: pot
Q ¿En qué valores de $x$ la curva $y=x^3-12x$ tiene tangente horizontal?
A $x=-2$ y $x=2$
X Solo $x=2$ ~ $x^2=4$ tiene dos soluciones.
X $x=0$ ~ Ahí la pendiente es $-12$: la curva baja.
X $x=-4$ y $x=4$ ~ $3x^2=12$ da $x^2=4$, no $x=4$.
S Horizontal significa pendiente $0$.
S $y'=3x^2-12=0\Rightarrow x^2=4$.
S $x=2$ o $x=-2$.
@P r26 :: 2 :: pot
Q Si $f(x)=ax^2+bx$, $f'(1)=5$ y $f'(2)=9$, halla $a$ y $b$.
A $a=2,\ b=1$
X $a=4,\ b=1$ ~ Al derivar $ax^2$ baja el $2$: queda $2ax$.
X $a=1,\ b=2$ ~ Comprueba: $2(1)(1)+2=4$, no $5$.
X $a=2,\ b=5$ ~ $5$ es $f'(1)=2a+b$, no $b$.
S $f'(x)=2ax+b$.
S Dos ecuaciones: $2a+b=5$ y $4a+b=9$.
S Resta la primera a la segunda: $2a=4\Rightarrow a=2$.
S $4+b=5\Rightarrow b=1$.
@P r27 :: 3 :: simp
Q Deriva $f(x)=\dfrac{x^3+8}{x+2}$, con $x\ne-2$.
A $2x-2$
X $2x+2$ ~ En la suma de cubos el término del medio lleva signo menos: $x^2-2x+4$.
X $3x^2$ ~ Dividiste las derivadas.
X $x^2-2x+4$ ~ Simplificaste bien, pero falta derivar.
S $8=2^3$: es una suma de cubos, $A^3+B^3=(A+B)(A^2-AB+B^2)$.
S $x^3+8=(x+2)(x^2-2x+4)$. Se cancela $x+2$.
S $f(x)=x^2-2x+4\Rightarrow f'(x)=2x-2$.
@P r28 :: 3 :: prod,def
Q Si $f(x)=x(x+1)(x+2)(x+3)$, halla $f'(0)$.
A $6$
X $0$ ~ $f(0)=0$ es la altura, no la pendiente.
X $1$ ~ Multiplicaste las derivadas de los factores.
X $24$ ~ Solo se multiplican $1\cdot2\cdot3$: no hay factor $4$.
S Mira $f$ como $x$ por $g(x)$, con $g(x)=(x+1)(x+2)(x+3)$.
S Producto: $f'(x)=1\cdot g(x)+x\,g'(x)$.
S En $x=0$ el segundo sumando desaparece: $f'(0)=g(0)$.
S $g(0)=1\cdot2\cdot3=6$.
@P r29 :: 3 :: coc
Q Deriva $f(x)=\dfrac{x^2+x+1}{x^2-x+1}$.
A $\dfrac{2(1-x^2)}{(x^2-x+1)^2}$
X $\dfrac{2(x^2-1)}{(x^2-x+1)^2}$ ~ Invertiste el orden de la resta.
X $\dfrac{2x+1}{2x-1}$ ~ Dividiste las derivadas.
X $\dfrac{2(1+x^2)}{(x^2-x+1)^2}$ ~ Al restar, los términos con $x^2$ suman $-2x^2$.
S Numerador: $(2x+1)(x^2-x+1)-(x^2+x+1)(2x-1)$.
S Primer producto: $2x^3-x^2+x+1$. Segundo: $2x^3+x^2+x-1$.
S Resta: $-2x^2+2=2(1-x^2)$.
@P r30 :: 3 :: prod,def
Q Si $f(x)=(x-1)\cdot\dfrac{x^5+3x^2-x+4}{x^2+1}$, halla $f'(1)$.
A $\dfrac72$
X $0$ ~ $f(1)=0$ es la altura, no la pendiente.
X $7$ ~ Falta dividir entre $1^2+1=2$.
X $\dfrac{10}{2}$ ~ Dividiste derivadas; aquí basta evaluar la fracción en $1$.
S Llama $g(x)$ a la fracción: $f(x)=(x-1)g(x)$.
S Producto: $f'(x)=1\cdot g(x)+(x-1)g'(x)$.
S En $x=1$ el segundo sumando es $0$: $f'(1)=g(1)$.
S $g(1)=\dfrac{1+3-1+4}{1+1}=\dfrac72$.
@U cad
@P c9 :: 1 :: cad
Q Deriva $f(x)=(4x-3)^6$.
A $24(4x-3)^5$
X $6(4x-3)^5$ ~ Falta multiplicar por la derivada de adentro, $4$.
X $24(4x-3)^6$ ~ Al exponente se le resta $1$.
X $6\cdot4^5$ ~ Lo de adentro queda igual; no se cambia por su derivada.
S Afuera: $6(4x-3)^5$.
S Adentro: $(4x-3)'=4$.
S $6\cdot4=24$.
@P c10 :: 1 :: cad,tri
Q Deriva $f(x)=\operatorname{sen}(7x)$.
A $7\cos(7x)$
X $\cos(7x)$ ~ Falta la derivada de adentro, $7$.
X $-7\cos(7x)$ ~ La derivada del seno es $+\cos$.
X $7\cos x$ ~ Lo de adentro, $7x$, no se toca.
S Afuera: seno pasa a coseno, $\cos(7x)$.
S Adentro: $(7x)'=7$.
S $7\cos(7x)$.
@P c11 :: 1 :: cad,tri
Q Deriva $f(x)=\cos(3x+1)$.
A $-3\operatorname{sen}(3x+1)$
X $3\operatorname{sen}(3x+1)$ ~ La derivada del coseno lleva signo menos.
X $-\operatorname{sen}(3x+1)$ ~ Falta la derivada de adentro, $3$.
X $-3\operatorname{sen}(3)$ ~ Lo de adentro queda igual: $3x+1$.
S Afuera: $-\operatorname{sen}(3x+1)$.
S Adentro: $3$.
S $-3\operatorname{sen}(3x+1)$.
@P c12 :: 1 :: cad
Q Deriva $f(x)=\sqrt{5x-2}$.
A $\dfrac{5}{2\sqrt{5x-2}}$
X $\dfrac{1}{2\sqrt{5x-2}}$ ~ Falta la derivada de adentro, $5$.
X $\dfrac{5}{\sqrt{5x-2}}$ ~ Falta el $2$ de la derivada de la raíz.
X $\sqrt5$ ~ No se deriva solo lo que está dentro de la raíz.
S Afuera: $\dfrac{1}{2\sqrt{5x-2}}$.
S Adentro: $5$.
S Multiplica: $\dfrac{5}{2\sqrt{5x-2}}$.
@P c13 :: 1 :: cad
Q Deriva $f(x)=(x^3+1)^4$.
A $12x^2(x^3+1)^3$
X $4(x^3+1)^3$ ~ Falta la derivada de adentro, $3x^2$.
X $12x^2(x^3+1)^4$ ~ Al exponente se le resta $1$.
X $4(3x^2)^3$ ~ Lo de adentro queda igual en este paso.
S Afuera: $4(x^3+1)^3$.
S Adentro: $3x^2$.
S $4\cdot3x^2=12x^2$.
@P c14 :: 1 :: cad,tri
Q Deriva $f(x)=\tan(4x)$.
A $4\sec^2(4x)$
X $\sec^2(4x)$ ~ Falta la derivada de adentro, $4$.
X $4\sec(4x)\tan(4x)$ ~ Esa es la derivada de $\sec(4x)$.
X $4\sec^2x$ ~ Lo de adentro sigue siendo $4x$.
S Afuera: tangente pasa a secante al cuadrado.
S Adentro: $4$.
S $4\sec^2(4x)$.
@P c15 :: 1 :: cad,iden
Q Deriva $f(x)=\operatorname{sen}^2x$ y simplifica.
A $\operatorname{sen}2x$
X $2\operatorname{sen}x$ ~ Falta multiplicar por la derivada del seno.
X $\cos^2x$ ~ El cuadrado está afuera: primero baja el $2$.
X $\cos2x$ ~ $2\operatorname{sen}x\cos x$ es el seno del ángulo doble, no el coseno.
S $\operatorname{sen}^2x=(\operatorname{sen}x)^2$: afuera está el cuadrado.
S $2\operatorname{sen}x\cdot\cos x$.
S Identidad: $2\operatorname{sen}x\cos x=\operatorname{sen}2x$.
@P c16 :: 1 :: cad
Q Deriva $f(x)=\dfrac{1}{2x+1}$.
A $-\dfrac{2}{(2x+1)^2}$
X $-\dfrac{1}{(2x+1)^2}$ ~ Falta la derivada de adentro, $2$.
X $\dfrac{2}{(2x+1)^2}$ ~ Al bajar el $-1$ sale el signo menos.
X $\dfrac12$ ~ No se deriva solo el denominador.
S Reescribe: $(2x+1)^{-1}$.
S Afuera: $-(2x+1)^{-2}$. Adentro: $2$.
S $-\dfrac{2}{(2x+1)^2}$.
@P c17 :: 1 :: cad,tri
Q Deriva $f(x)=\operatorname{sen}(x^3)$.
A $3x^2\cos(x^3)$
X $\cos(3x^2)$ ~ Lo de adentro queda igual y su derivada va multiplicando.
X $3\operatorname{sen}^2x\cos x$ ~ Esa es la derivada de $\operatorname{sen}^3x$. Aquí el cubo está adentro.
X $\cos(x^3)$ ~ Falta la derivada de adentro, $3x^2$.
S Afuera: $\cos(x^3)$.
S Adentro: $3x^2$.
S $3x^2\cos(x^3)$.
@P c18 :: 1 :: cad
Q Deriva $f(x)=\sqrt{1-x^2}$.
A $-\dfrac{x}{\sqrt{1-x^2}}$
X $\dfrac{1}{2\sqrt{1-x^2}}$ ~ Falta la derivada de adentro, $-2x$.
X $\dfrac{x}{\sqrt{1-x^2}}$ ~ Signo: la derivada de $-x^2$ es $-2x$.
X $-\dfrac{2x}{\sqrt{1-x^2}}$ ~ Falta el $2$ de abajo, que se simplifica.
S $\dfrac{u'}{2\sqrt u}$ con $u=1-x^2$ y $u'=-2x$.
S $\dfrac{-2x}{2\sqrt{1-x^2}}$.
S Simplifica el $2$.
@P c19 :: 1 :: cad
Q Deriva $f(x)=3(2x+1)^5$.
A $30(2x+1)^4$
X $15(2x+1)^4$ ~ Falta la derivada de adentro, $2$.
X $30(2x+1)^5$ ~ Al exponente se le resta $1$.
X $10(2x+1)^4$ ~ Falta el $3$ que multiplica.
S El $3$ espera. Afuera: $5(2x+1)^4$.
S Adentro: $2$.
S $3\cdot5\cdot2=30$.
@P c20 :: 1 :: cad,tri
Q Deriva $f(x)=\sec(2x)$.
A $2\sec(2x)\tan(2x)$
X $\sec(2x)\tan(2x)$ ~ Falta la derivada de adentro, $2$.
X $2\sec^2(2x)$ ~ Esa es la derivada de $\tan(2x)$.
X $2\sec x\tan x$ ~ Lo de adentro sigue siendo $2x$.
S Afuera: $\sec(2x)\tan(2x)$.
S Adentro: $2$.
S $2\sec(2x)\tan(2x)$.
@P c21 :: 1 :: cadf
Q Sea $h(x)=f(5x)$ con $f'(10)=2$. Halla $h'(2)$.
A $10$
X $2$ ~ Falta la derivada de adentro, $5$.
X $20$ ~ Se multiplica por la derivada de adentro, $5$, no por $5\cdot2=10$.
X $7$ ~ Se multiplica, no se suma.
S $h'(x)=f'(5x)\cdot5$.
S En $x=2$, lo de adentro vale $5\cdot2=10$.
S $h'(2)=f'(10)\cdot5=2\cdot5=10$.
@P c22 :: 2 :: cad,tri
Q Deriva $f(x)=\cos^3x$.
A $-3\cos^2x\operatorname{sen}x$
X $3\cos^2x\operatorname{sen}x$ ~ La derivada del coseno lleva signo menos.
X $3\cos^2x$ ~ Falta la derivada del coseno.
X $-3\operatorname{sen}^2x$ ~ Dentro de la potencia el coseno queda igual.
S $\cos^3x=(\cos x)^3$: afuera está el cubo.
S $3\cos^2x\cdot(\cos x)'$.
S $3\cos^2x\cdot(-\operatorname{sen}x)$.
@P c23 :: 2 :: cad,prod
Q Deriva $f(x)=x(2x-1)^4$ y factoriza.
A $(2x-1)^3(10x-1)$
X $8(2x-1)^3$ ~ Multiplicaste las derivadas; falta la regla del producto.
X $(2x-1)^3(6x-1)$ ~ La potencia deriva en $4\cdot2=8$, no en $4$.
X $(2x-1)^3(10x+1)$ ~ Al factorizar queda $(2x-1)+8x$.
S Producto: $1\cdot(2x-1)^4+x\cdot4(2x-1)^3\cdot2$.
S Factor común $(2x-1)^3$: $(2x-1)^3[(2x-1)+8x]$.
S $(2x-1)^3(10x-1)$.
@P c24 :: 2 :: cad,prod
Q Deriva $f(x)=x^2\sqrt{2x+1}$.
A $\dfrac{5x^2+2x}{\sqrt{2x+1}}$
X $\dfrac{2x}{\sqrt{2x+1}}$ ~ Multiplicaste las derivadas.
X $\dfrac{4x^2+2x}{\sqrt{2x+1}}$ ~ Falta sumar el $x^2$ del segundo término.
X $\dfrac{6x^2+2x}{\sqrt{2x+1}}$ ~ La raíz deriva en $\frac{2}{2\sqrt{2x+1}}$: el $2$ se simplifica.
S Producto: $2x\sqrt{2x+1}+x^2\cdot\dfrac{2}{2\sqrt{2x+1}}$.
S Común denominador: $\dfrac{2x(2x+1)+x^2}{\sqrt{2x+1}}$.
S Arriba: $4x^2+2x+x^2=5x^2+2x$.
@P c25 :: 2 :: cad,tri
Q Deriva $f(x)=\sqrt{\operatorname{sen}x}$.
A $\dfrac{\cos x}{2\sqrt{\operatorname{sen}x}}$
X $\dfrac{1}{2\sqrt{\operatorname{sen}x}}$ ~ Falta la derivada del seno.
X $\sqrt{\cos x}$ ~ No se deriva solo lo que está dentro.
X $\dfrac{1}{2\sqrt{\cos x}}$ ~ Dentro de la raíz el seno queda igual.
S Afuera: $\dfrac{1}{2\sqrt{\operatorname{sen}x}}$.
S Adentro: $\cos x$.
S Multiplica.
@P c26 :: 2 :: cad,tri
Q Deriva $f(x)=\operatorname{sen}(\cos x)$.
A $-\operatorname{sen}x\cos(\cos x)$
X $\cos(-\operatorname{sen}x)$ ~ Lo de adentro queda igual; su derivada va multiplicando.
X $\operatorname{sen}x\cos(\cos x)$ ~ La derivada del coseno lleva signo menos.
X $\cos^2x-\operatorname{sen}^2x$ ~ No es un producto: el coseno está dentro del seno.
S Afuera: $\cos(\cos x)$, con el coseno intacto adentro.
S Adentro: $-\operatorname{sen}x$.
S $-\operatorname{sen}x\cos(\cos x)$.
@P c27 :: 2 :: cad,pot
Q Deriva $f(x)=\dfrac{1}{\sqrt{x^2+1}}$.
A $-\dfrac{x}{(x^2+1)^{3/2}}$
X $\dfrac{x}{(x^2+1)^{3/2}}$ ~ Al bajar $-\frac12$ sale el signo menos.
X $-\dfrac{x}{\sqrt{x^2+1}}$ ~ $-\frac12-1=-\frac32$: ese es el nuevo exponente.
X $-\dfrac{1}{2(x^2+1)^{3/2}}$ ~ Falta la derivada de adentro, $2x$.
S Reescribe: $(x^2+1)^{-1/2}$.
S Afuera: $-\frac12(x^2+1)^{-3/2}$. Adentro: $2x$.
S $-\frac12\cdot2x=-x$.
@P c28 :: 2 :: capas,tri
Q Deriva $f(x)=\tan^2(3x)$.
A $6\tan(3x)\sec^2(3x)$
X $2\tan(3x)\sec^2(3x)$ ~ Falta la capa más interna, $(3x)'=3$.
X $6\tan(3x)$ ~ Falta la derivada de la tangente.
X $6\sec^2(3x)$ ~ Al derivar el cuadrado, la tangente se queda.
S Cuadrado: $2\tan(3x)$.
S Tangente: $\sec^2(3x)$.
S $3x$: $3$. Total: $2\cdot3=6$.
@P c29 :: 2 :: cad,coc
Q Deriva $f(x)=\left(\dfrac{2x+1}{x-1}\right)^2$.
A $-\dfrac{6(2x+1)}{(x-1)^3}$
X $\dfrac{2(2x+1)}{x-1}$ ~ Falta la derivada de la fracción.
X $\dfrac{6(2x+1)}{(x-1)^3}$ ~ La fracción deriva en $\frac{-3}{(x-1)^2}$: signo menos.
X $-\dfrac{6(2x+1)}{(x-1)^2}$ ~ Abajo se multiplican $(x-1)$ y $(x-1)^2$.
S Afuera: $2\cdot\dfrac{2x+1}{x-1}$.
S Adentro: $\dfrac{2(x-1)-(2x+1)}{(x-1)^2}=\dfrac{-3}{(x-1)^2}$.
S Multiplica: $-\dfrac{6(2x+1)}{(x-1)^3}$.
@P c30 :: 2 :: iden,cad
Q Deriva $f(x)=\operatorname{sen}^2(2x)+\cos^2(2x)$.
A $0$
X $1$ ~ La función vale $1$; su derivada es $0$.
X $4\operatorname{sen}(4x)$ ~ Las dos derivadas tienen signo contrario y se cancelan.
X $2\operatorname{sen}(4x)$ ~ Esa es solo la derivada del primer término.
S Identidad: seno al cuadrado más coseno al cuadrado del mismo ángulo es $1$.
S Entonces $f(x)=1$ para todo $x$.
S La derivada de un número fijo es $0$.
@P c31 :: 2 :: cadf
Q Sea $h(x)=[f(x)]^2$ con $f(3)=4$ y $f'(3)=-2$. Halla $h'(3)$.
A $-16$
X $8$ ~ Falta multiplicar por $f'(3)$.
X $-8$ ~ Falta el $2$ que baja del cuadrado.
X $4$ ~ No es $[f'(3)]^2$.
S Afuera está el cuadrado: $h'(x)=2f(x)\cdot f'(x)$.
S En $3$: $2\cdot4\cdot(-2)$.
S $=-16$.
@P c32 :: 2 :: cad,prod
Q Deriva $f(x)=x\operatorname{sen}(x^2)$.
A $\operatorname{sen}(x^2)+2x^2\cos(x^2)$
X $2x\cos(x^2)$ ~ Falta la regla del producto.
X $\operatorname{sen}(x^2)+x\cos(x^2)$ ~ Falta la derivada de adentro, $2x$.
X $\operatorname{sen}(x^2)-2x^2\cos(x^2)$ ~ La derivada del seno es positiva.
S Producto: $1\cdot\operatorname{sen}(x^2)+x\cdot[\operatorname{sen}(x^2)]'$.
S Cadena: $[\operatorname{sen}(x^2)]'=2x\cos(x^2)$.
S $\operatorname{sen}(x^2)+2x^2\cos(x^2)$.
@P c33 :: 2 :: cad,pot
Q Deriva $f(x)=\left(x+\dfrac1x\right)^3$.
A $3\left(x+\dfrac1x\right)^2\left(1-\dfrac{1}{x^2}\right)$
X $3\left(x+\dfrac1x\right)^2$ ~ Falta la derivada de adentro.
X $3\left(x+\dfrac1x\right)^2\left(1+\dfrac{1}{x^2}\right)$ ~ La derivada de $\frac1x$ es negativa.
X $3\left(1-\dfrac{1}{x^2}\right)^2$ ~ Lo de adentro queda igual dentro del cuadrado.
S Afuera: $3\left(x+\frac1x\right)^2$.
S Adentro: $1-\dfrac{1}{x^2}$.
S Multiplica las dos partes.
@P c34 :: 2 :: cadf
Q Sea $h(x)=f(g(x))$ con $g(1)=2$, $g'(1)=3$, $f'(1)=7$ y $f'(2)=5$. Halla $h'(1)$.
A $15$
X $21$ ~ $f'$ se evalúa en $g(1)=2$, no en $1$.
X $8$ ~ Se multiplica, no se suma.
X $5$ ~ Falta multiplicar por $g'(1)=3$.
S $h'(1)=f'(g(1))\cdot g'(1)$.
S $g(1)=2$, así que se necesita $f'(2)=5$. El dato $f'(1)$ no se usa.
S $5\cdot3=15$.
@P c35 :: 3 :: capas,tri
Q Deriva $f(x)=\operatorname{sen}(\operatorname{sen}(\operatorname{sen}x))$.
A $\cos(\operatorname{sen}(\operatorname{sen}x))\cdot\cos(\operatorname{sen}x)\cdot\cos x$
X $\cos(\cos(\cos x))$ ~ En cada capa lo de adentro queda igual, y los resultados se multiplican.
X $\cos^3x$ ~ Cada coseno se evalúa en algo distinto.
X $\cos(\operatorname{sen}(\operatorname{sen}x))\cdot\cos x$ ~ Falta la capa del medio.
S Primera capa: $\cos(\operatorname{sen}(\operatorname{sen}x))$.
S Segunda capa: $\cos(\operatorname{sen}x)$.
S Tercera capa: $\cos x$. Se multiplican las tres.
@P c36 :: 3 :: cad,coc
Q Si $f(x)=\sqrt{\dfrac{x}{x+1}}$, halla $f'(1)$.
A $\dfrac{\sqrt2}{8}$
X $\dfrac14$ ~ Esa es la derivada de la fracción; falta la de la raíz.
X $\dfrac{\sqrt2}{4}$ ~ Falta el $2$ del denominador de la raíz.
X $\dfrac{\sqrt2}{2}$ ~ Ese es $f(1)$, la altura.
S Adentro: $\left(\dfrac{x}{x+1}\right)'=\dfrac{1}{(x+1)^2}$, que en $1$ vale $\dfrac14$.
S La raíz en $1$: $\sqrt{\frac12}=\dfrac{\sqrt2}{2}$.
S $\dfrac{u'}{2\sqrt u}=\dfrac{\frac14}{2\cdot\frac{\sqrt2}{2}}=\dfrac{1}{4\sqrt2}$.
S Quita la raíz de abajo: $\dfrac{1}{4\sqrt2}=\dfrac{\sqrt2}{8}$.
@P c37 :: 3 :: cad,prod
Q Si $f(x)=(x^2+1)^3(x-2)^4$, halla $f'(1)$.
A $-8$
X $56$ ~ Signo: $(1-2)^3=-1$, así que el segundo término es $-32$.
X $24$ ~ Falta el segundo sumando del producto.
X $-96$ ~ Multiplicaste las derivadas.
S Derivadas: $3(x^2+1)^2\cdot2x$ y $4(x-2)^3$.
S En $x=1$: la primera vale $3\cdot4\cdot2=24$ y la segunda $4\cdot(-1)=-4$.
S Los factores valen $(1+1)^3=8$ y $(-1)^4=1$.
S $24\cdot1+8\cdot(-4)=24-32=-8$.
@P c38 :: 3 :: cadf
Q Si $\dfrac{d}{dx}\big[f(x^2)\big]=8x^3$ para $x>0$, halla $f'(4)$.
A $16$
X $64$ ~ Eso es la derivada de $f(x^2)$ en $x=2$: falta dividir entre $2x$.
X $32$ ~ Dividiste entre $2$, pero el factor es $2x$.
X $512$ ~ Reemplazaste $x=4$ en $8x^3$, pero $x^2=4$ da $x=2$.
S Cadena: $f'(x^2)\cdot2x=8x^3$.
S Divide entre $2x$: $f'(x^2)=4x^2$.
S Con $x=2$ se tiene $x^2=4$: $f'(4)=4\cdot4=16$.
@P c39 :: 3 :: cadf
Q $f$ es derivable y cumple $f(-x)=f(x)$ para todo $x$. Si $f'(3)=5$, halla $f'(-3)$.
A $-5$
X $5$ ~ Las alturas son iguales, pero la inclinación es la contraria, como en un espejo.
X $-\dfrac15$ ~ Eso sería para rectas perpendiculares.
X No se puede saber ~ La igualdad dada relaciona las dos pendientes.
S Deriva los dos lados: $[f(-x)]'=f'(x)$.
S A la izquierda, cadena: $f'(-x)\cdot(-1)=f'(x)$.
S Con $x=3$: $-f'(-3)=5$.
S $f'(-3)=-5$.
@P c40 :: 3 :: iden,cad
Q Deriva $f(x)=\operatorname{sen}^6x+\cos^6x$ y simplifica.
A $-\dfrac32\operatorname{sen}4x$
X $\dfrac32\operatorname{sen}4x$ ~ Signo: $f(x)=1-\frac34\operatorname{sen}^22x$ tiene un menos.
X $-3\operatorname{sen}4x$ ~ $\operatorname{sen}2x\cos2x=\frac12\operatorname{sen}4x$: falta el $\frac12$.
X $0$ ~ La suma vale $1$ solo con cuadrados, no con sextas potencias.
S Suma de cubos con $A=\operatorname{sen}^2x$, $B=\cos^2x$ y $A+B=1$: $A^3+B^3=1-3AB$.
S $AB=\operatorname{sen}^2x\cos^2x=\frac14\operatorname{sen}^22x$, así que $f(x)=1-\frac34\operatorname{sen}^22x$.
S Deriva: $-\frac34\cdot2\operatorname{sen}2x\cdot\cos2x\cdot2=-3\operatorname{sen}2x\cos2x$.
S $=-\frac32\operatorname{sen}4x$.
`;
window.PI += String.raw`d9 :: Hallar qué número sale cuando entra $-2$. :: Solo hay que seguir la regla. Pon paréntesis al número negativo para no perder signos.
d10 :: Medir la inclinación de la recta. :: La pendiente compara lo que sube con lo que avanza. Las dos se obtienen restando, siempre en el mismo orden.
d11 :: Comprobar con la definición la pendiente de una recta. :: Al restar la altura vieja se cancela todo lo que no tiene $h$. Así se puede dividir entre $h$.
d12 :: Hallar la pendiente exacta en $x=1$. :: Se usa otro punto a distancia $h$, se simplifica hasta quitar la $h$ de abajo y recién se hace $h=0$.
d13 :: Hallar la pendiente entre dos puntos cercanos. :: Todavía no se toma límite: es solo subir entre avanzar. Esta cuenta es el paso previo a la derivada.
d14 :: Ver si hay una sola inclinación en $5$. :: El valor absoluto cambia de regla en $5$, así que se compara la pendiente de cada lado.
d15 :: Distinguir lo que siempre se cumple de lo que a veces falla. :: Para descartar una afirmación basta un ejemplo donde falle. Prueba con una esquina y con una recta horizontal.
d16 :: Hallar la pendiente de la raíz en $4$. :: La $h$ no se puede cancelar mientras haya una resta de raíces. Multiplicar por la suma de las raíces la elimina.
d17 :: Convertir el límite en $f'(a)$. :: Lo que avanzas dentro de $f$ debe ser igual a lo que está abajo, incluido el signo.
d18 :: Hallar la pendiente en $x=1$. :: Hay fracciones dentro de una fracción. Juntarlas en una sola permite cancelar la $h$.
d19 :: Encontrar $a$ y $b$. :: Dos incógnitas piden dos ecuaciones: misma altura y misma pendiente en $x=1$.
d20 :: Hacer aparecer la definición de $f'(3)$. :: Sumar y restar $3f(3)$ no cambia el valor y separa el límite en dos partes conocidas.
r9 :: Derivar una potencia con un número adelante. :: El número espera y se multiplica con el exponente que baja.
r10 :: Derivar una suma de tres términos. :: Cada término se deriva por separado. El número solo desaparece porque no cambia.
r11 :: Derivar una potencia que está abajo. :: La receta necesita la $x$ arriba, por eso se escribe con exponente negativo.
r12 :: Derivar una raíz cúbica. :: Escribirla como $x^{1/3}$ permite usar la misma receta de siempre.
r13 :: Hallar la pendiente en $x=2$. :: Primero se deriva y después se reemplaza. Al revés, el número solo derivaría cero.
r14 :: Derivar un producto de dos paréntesis. :: Los dos cambian con $x$: se deriva uno y se deja el otro, por turnos.
r15 :: Derivar un producto. :: Puedes usar la regla del producto o multiplicar antes: las dos formas dan lo mismo y sirven para comprobar.
r16 :: Derivar una fracción con $x$ arriba y abajo. :: Abajo hay dos términos, así que no se puede repartir: toca la regla del cociente.
r17 :: Derivar un número entre $x$. :: No hace falta el cociente: $5x^{-1}$ es una potencia.
r18 :: Derivar evitando el cociente. :: Abajo hay un solo término: reparte la división y quedan dos términos fáciles.
r19 :: Derivar un producto largo. :: Al multiplicar primero, dos términos se cancelan y queda algo muy corto.
r20 :: Derivar una fracción de dos rectas. :: Usa el cociente y cuida el signo menos: afecta a todo el segundo producto.
r21 :: Derivar una fracción. :: Tras el cociente, junta los términos de arriba. Abajo se deja el cuadrado sin desarrollar.
r22 :: Hallar un número con datos, sin conocer las funciones. :: La regla del producto solo necesita los cuatro valores que te dan.
r23 :: Derivar una raíz por un paréntesis. :: Repartir la raíz da dos potencias, y se evita la regla del producto.
r24 :: Derivar una fracción con raíces. :: La derivada de arriba y la de abajo son iguales: sácala de factor común y casi todo se cancela.
r25 :: Encontrar dónde la curva está horizontal. :: Horizontal quiere decir pendiente cero, así que se iguala la derivada a $0$.
r26 :: Encontrar $a$ y $b$. :: Cada dato sobre $f'$ da una ecuación. Con dos ecuaciones se hallan dos incógnitas.
r27 :: Derivar evitando el cociente. :: $8=2^3$, así que arriba hay una suma de cubos y el factor $x+2$ se cancela.
r28 :: Hallar la pendiente en $0$. :: Un factor es $x$, que en $0$ desaparece. Por eso solo sobrevive un sumando del producto.
r29 :: Derivar una fracción de dos trinomios. :: Desarrolla cada producto por separado antes de restar: así no se pierden signos.
r30 :: Hallar la pendiente en $1$ sin derivar la fracción. :: El factor $x-1$ se hace cero en $1$ y elimina el término difícil.
c9 :: Derivar una potencia con algo adentro. :: Desarrollar seis paréntesis sería eterno. La cadena lo hace en dos pasos.
c10 :: Derivar un seno con $7x$ adentro. :: Lo de adentro no es $x$ sola, por eso se multiplica por su derivada.
c11 :: Derivar un coseno con algo adentro. :: Afuera está el coseno, que aporta un menos; adentro, una recta que aporta $3$.
c12 :: Derivar una raíz con algo adentro. :: La raíz es lo último que se calcula, así que se deriva primero.
c13 :: Derivar una potencia con un polinomio adentro. :: Baja el $4$, deja intacto el paréntesis y multiplica por la derivada de $x^3+1$.
c14 :: Derivar una tangente con $4x$ adentro. :: Se usa la derivada de la tangente y se multiplica por $4$.
c15 :: Derivar un seno al cuadrado. :: El cuadrado afecta a todo el seno: es la capa de afuera. Al final hay una identidad que lo acorta.
c16 :: Derivar una fracción con un número arriba. :: Subir el denominador con exponente $-1$ evita la regla del cociente.
c17 :: Derivar un seno que tiene un cubo adentro. :: Mira qué se calcula al final: el seno. El cubo está adentro y se deriva después.
c18 :: Derivar una raíz con $1-x^2$ adentro. :: La derivada de adentro es negativa, y el $2$ se simplifica con el de la raíz.
c19 :: Derivar una potencia con un número adelante. :: El $3$ espera. Los tres números, $3$, $5$ y $2$, se multiplican.
c20 :: Derivar una secante con $2x$ adentro. :: Se usa la derivada de la secante, con $2x$ en las dos funciones, y se multiplica por $2$.
c21 :: Hallar un número sin conocer $f$. :: La cadena pide $f'$ en lo de adentro. En $x=2$ eso vale $10$, justo el dato.
c22 :: Derivar un coseno al cubo. :: Es $(\cos x)^3$: primero el cubo y después el coseno.
c23 :: Derivar un producto con una potencia. :: Lo último que se hace es multiplicar, así que se empieza por el producto. Factorizar deja la respuesta corta.
c24 :: Derivar un producto con una raíz. :: Empieza por el producto. El común denominador junta los dos términos en uno.
c25 :: Derivar la raíz de un seno. :: Afuera está la raíz; adentro, el seno.
c26 :: Derivar un seno que tiene un coseno adentro. :: No se multiplican: uno está dentro del otro. Por eso es cadena y no producto.
c27 :: Derivar una fracción con raíz abajo. :: Como potencia es $(x^2+1)^{-1/2}$, y basta la cadena.
c28 :: Derivar tres capas. :: De afuera hacia adentro: cuadrado, tangente y $3x$.
c29 :: Derivar una fracción al cuadrado. :: Lo último es elevar al cuadrado; la fracción de adentro se deriva con el cociente.
c30 :: Derivar algo que parece largo. :: Antes de derivar, busca una identidad: aquí los dos cuadrados tienen el mismo ángulo.
c31 :: Hallar un número sin conocer $f$. :: $h$ es un cuadrado con $f$ adentro: baja el $2$, queda $f$ y se multiplica por $f'$.
c32 :: Derivar un producto donde un factor lleva cadena. :: Primero el producto; dentro de él, la cadena para el seno.
c33 :: Derivar el cubo de una suma. :: Con la cadena no hace falta desarrollar el cubo.
c34 :: Elegir los datos correctos. :: La cadena pide $f'$ en $g(1)$, no en $1$. Hay un dato que sobra.
c35 :: Derivar tres senos, uno dentro de otro. :: Quita las capas de afuera hacia adentro. En cada una, lo de adentro queda igual.
c36 :: Hallar la pendiente en $x=1$. :: Calcula por separado la derivada de la fracción y el valor de la raíz en $1$. Luego junta.
c37 :: Hallar la pendiente en $x=1$. :: Son dos potencias que se multiplican. Reemplazar $x=1$ apenas derivas evita desarrollar.
c38 :: Hallar $f'(4)$ a partir de la derivada de $f(x^2)$. :: La cadena separa $f'(x^2)$. Después se busca qué $x$ hace que $x^2$ sea $4$.
c39 :: Relacionar las pendientes en $3$ y en $-3$. :: Derivar la igualdad convierte un dato sobre alturas en uno sobre pendientes.
c40 :: Derivar sextas potencias sin cálculos largos. :: Es una suma de cubos de $\operatorname{sen}^2x$ y $\cos^2x$, que suman $1$. Eso la reduce mucho.
`;
{
const { tg, sb, cv, nop } = window.GH, { sin, cos, tan, sqrt, abs, PI } = Math;
const G = 'var(--link)', T = 'var(--ink)', V = 'var(--ok)', N = 'var(--bad)', Z = 'var(--az)';
Object.assign(window.GX, {
d9: cv([[x => x * x - 3 * x, T]], -3, 5, 'Camina $2$ a la izquierda y mira la altura de la curva: está en $10$.', { p: [[-2, 10, '(−2; 10)', 12, 4]], b: [[-2, 10, 'x = −2']] }), d10: cv([[x => 2 * x + 4, T]], -3, 5, 'Entre los dos puntos avanzas $4$ y subes $8$: $2$ por cada paso.', { y: [-2, 14], p: [[-1, 2, '(−1; 2)', -12, -4], [3, 10, '(3; 10)', -12, -4]], s: [[-1, 2, 3, 2, V, 'avanza 4', 1.6, .9], [3, 2, 3, 10, Z, 'sube 8', 4, 5.5]] }),
d11: cv([[x => 7 * x + 4, T]], -1.5, 2, 'Una recta tiene la misma inclinación en todas partes: avanza $1$ y sube $7$.', { s: [[0, 4, 1, 4, V, 'avanza 1', .55, 1.6], [1, 4, 1, 11, Z, 'sube 7', 1.42, 7]], p: [[0, 4, '(0; 4)', -12, -4], [1, 11, '(1; 11)', -12, -4]] }), d12: tg(x => 3 * x * x, 1, -1.8, 2), d13: { g: FIGS.sec05, c: 'En el dibujo $h=0{,}5$ y la pendiente es $2+0{,}5=2{,}5$. Si $h$ se achica, se acerca a $2$.' }, d14: sb(x => abs(x - 5), [5], [N, V], 0, 10, [[5, 0, 'esquina en 5', 0, 26]], 'La gráfica baja y luego sube, sin cortarse. En la esquina no hay una sola inclinación.'), d15: { g: FIGS.abs, c: 'Esta curva es continua en $0$, porque no tiene cortes. Pero en la esquina no hay derivada.' }, d16: tg(sqrt, 4, 0, 9), d17: { g: FIGS.partes, c: 'La pendiente divide entre lo que avanzas. Aquí avanzas $2h$ hacia la izquierda: por eso sale el factor $-2$.' }, d18: tg(x => 1 / (x + 1), 1, -.75, 5, { y: [-.6, 3] }), d19: cv([[x => x * x + 1, T, 'x² + 1', -1, .13, -2, 1], [x => 2 * x, V, '2x', 2.6, -.1, 1, 3]], -2, 3, 'La recta $y=2x$ continúa la curva en $(1;2)$, sin salto y sin esquina.', { p: [[1, 2, '(1; 2)', 12, 14]] }), d20: nop('No conocemos la curva, pero el dato $f(3)=5$ aporta altura y $f\'(3)=4$ aporta pendiente. El límite combina los dos.'),
r9: tg(x => 5 * x ** 4, .5, -1.1, 1.1), r10: tg(x => x ** 3 - 4 * x * x + 6, 1, -1.5, 4.4), r11: tg(x => x ** -4, 1, .55, 2.6, { y: [-.6, 5] }), r12: tg(Math.cbrt, 1, -5, 5), r13: tg(x => 2 * x ** 3 - 9 * x, 2, -2.6, 3), r14: tg(x => (3 * x - 1) * (x + 2), 0, -3, 1.6), r15: tg(x => x * x * (x - 4), 3, -1.6, 4.6), r16: tg(x => x / (x + 1), 0, -.7, 5, { y: [-2.2, 1.5] }), r17: tg(x => 5 / x, 1, .5, 6, { y: [-1.2, 10] }), r18: tg(x => x + 1 / x, 2, .2, 5, { y: [-.8, 6] }), r19: tg(x => x ** 5 - x, 1, -1.25, 1.3), r20: tg(x => (3 * x - 2) / (2 * x + 5), 0, -1.7, 6, { y: [-4, 2] }), r21: tg(x => x * x / (x - 1), 3, 1.15, 6, { y: [-1, 10] }), r22: nop('El producto sube $14$ por cada paso. Aunque $f$ baja, $g$ sube con fuerza y además $f$ vale $4$.'), r23: tg(x => sqrt(x) * (x * x + 1), 1, 0, 2), r24: tg(x => (sqrt(x) - 1) / (sqrt(x) + 1), 1, 0, 7), r25: sb(x => x ** 3 - 12 * x, [-2, 2], [V, N, V], -4, 4, [[-2, 16, 'horizontal', 0, -14], [2, -16, 'horizontal', 0, 26]], 'En la cima y en el valle la tangente es horizontal: ahí la pendiente vale $0$.', { y: [-26, 26] }), r26: tg(x => 2 * x * x + x, 1, -2.4, 2.4, { c: 'La función es $f(x)=2x^2+x$. En $x=1$ su pendiente es $4+1=5$, como pedía el dato.' }), r27: tg(x => x * x - 2 * x + 4, 2, -1.8, 4), r28: tg(x => x * (x + 1) * (x + 2) * (x + 3), 0, -3.2, .5), r29: tg(x => (x * x + x + 1) / (x * x - x + 1), 0, -4, 5), r30: tg(x => (x - 1) * (x ** 5 + 3 * x * x - x + 4) / (x * x + 1), 1, -.8, 1.8, { c: 'La curva cruza el eje en $x=1$, y ahí sube $3{,}5$ por cada paso: justo el valor de la fracción en $1$.' }),
c9: tg(x => (4 * x - 3) ** 6, 1, .3, 1.15), c10: tg(x => sin(7 * x), 0, -1, 1), c11: tg(x => cos(3 * x + 1), 0, -1.6, 2), c12: tg(x => sqrt(5 * x - 2), 1.2, .4, 5), c13: tg(x => (x ** 3 + 1) ** 4, .5, -1.4, .8), c14: tg(x => tan(4 * x), 0, -.35, .35, { y: [-5, 5] }), c15: tg(x => sin(x) ** 2, PI / 4, -1, 4, { trig: 1, a: '=\\frac\\pi4' }), c16: tg(x => 1 / (2 * x + 1), 0, -.35, 4, { y: [-.6, 3.4] }), c17: tg(x => sin(x ** 3), 1, -1.7, 1.9), c18: tg(x => sqrt(1 - x * x), .6, -1, 1), c19: tg(x => 3 * (2 * x + 1) ** 5, 0, -1.2, .25), c20: tg(x => 1 / cos(2 * x), .4, -.7, .7, { y: [-.6, 5] }), c21: nop('$h$ avanza por $f$ cinco veces más rápido, porque lo de adentro es $5x$. Por eso su pendiente es $5$ veces mayor.'),
c22: tg(x => cos(x) ** 3, PI / 4, -2, 4, { trig: 1, a: '=\\frac\\pi4' }), c23: tg(x => x * (2 * x - 1) ** 4, 1, -.35, 1.35), c24: tg(x => x * x * sqrt(2 * x + 1), 1, -.5, 2), c25: tg(x => sqrt(sin(x)), 1, 0, PI), c26: tg(x => sin(cos(x)), PI / 2, -3, 6, { trig: 1, a: '=\\frac\\pi2' }), c27: tg(x => 1 / sqrt(x * x + 1), 1, -4, 4), c28: tg(x => tan(3 * x) ** 2, .2, -.42, .42, { y: [-1, 5] }), c29: tg(x => ((2 * x + 1) / (x - 1)) ** 2, 4, 2, 9, { y: [-4, 28] }), c30: cv([[x => sin(2 * x) ** 2, Z, 'sen²2x', .8, .080], [x => cos(2 * x) ** 2, V, 'cos²2x', 1.6, .080], [() => 1, G, 'la suma: siempre 1', 1.2, .2]], -.5, 3, 'Cuando una curva sube, la otra baja lo mismo. La suma es una recta horizontal: pendiente $0$.', { y: [-.2, 1.6] }), c31: nop('$h$ está bajando en $x=3$: $f$ es positiva y disminuye, así que su cuadrado también disminuye.'), c32: tg(x => x * sin(x * x), 1, -2.2, 2.3), c33: tg(x => (x + 1 / x) ** 3, 2, .45, 3, { y: [-3, 32] }), c34: nop('Lo de adentro cambia $3$ veces más rápido que $x$, y lo de afuera $5$ veces más rápido que lo de adentro: en total $15$.'),
c35: tg(x => sin(sin(sin(x))), 0, -3.5, 3.5), c36: tg(x => sqrt(x / (x + 1)), 1, 0, 6, { c: 'En $x=1$ la curva sube muy despacio: $\\frac{\\sqrt2}{8}\\approx0{,}18$ por cada paso.' }), c37: tg(x => (x * x + 1) ** 3 * (x - 2) ** 4, 1, -.3, 2.4, { y: [-12, 60], c: 'En $x=1$ la curva está bajando: la recta guinda tiene pendiente $-8$.' }), c38: tg(x => 2 * x * x, 4, -2, 5, { c: 'Una función que cumple es $f(x)=2x^2$, porque $f(x^2)=2x^4$ y su derivada es $8x^3$. En $x=4$ su pendiente es $16$.' }), c39: cv([[x => (5 / 6) * x * x, T]], -4, 4, 'Un ejemplo: esta curva es igual a ambos lados del eje $y$. En $3$ sube con pendiente $5$; en $-3$ baja con pendiente $-5$.', { y: [-3, 14], p: [[3, 7.5, 'en 3', -14, -4], [-3, 7.5, 'en −3', 14, -4, N]], r: [[5, 3, 7.5, G], [-5, -3, 7.5, N]] }), c40: tg(x => sin(x) ** 6 + cos(x) ** 6, PI / 8, -1, 3.4, { trig: 1, a: '=\\frac\\pi8' })
});
}

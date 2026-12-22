/* Ejemplos (E), que aparecen dentro de la teoría según ET (abajo), y ejercicios resueltos (R).
   @X unidad E|R
   ? enunciado :: objetivo y por qué este camino
   - qué hago :: tex de la pizarra :: por qué
   > respuesta */
window.EJ = String.raw`
@X def E
? Si $f(x)=2x+1$, halla $f(4)$. :: Queremos saber qué número sale cuando entra el 4. Basta seguir la regla.
- Lee la regla :: f(x)=2\times x+1 :: $2x$ significa 2 por $x$. La regla dice: multiplica por 2 y luego suma 1.
- Cambia $x$ por 4 :: f(4)=2\times4+1 :: Donde había $x$ ahora va el número que entra.
- Calcula :: f(4)=8+1=9 :: Primero la multiplicación y después la suma.
> $f(4)=9$. En la gráfica es el punto $(4;9)$.
? Halla la pendiente de la recta que pasa por $(1;3)$ y $(4;9)$. :: La pendiente es lo que sube entre lo que avanza. Necesitamos esas dos cantidades.
- Cuánto sube :: 9-3=6 :: La altura es el segundo número de cada punto. Restamos la final menos la inicial.
- Cuánto avanza :: 4-1=3 :: El avance es el primer número de cada punto, restado en el mismo orden.
- Divide :: m=\frac63=2 :: Sube 6 en 3 pasos, o sea 2 por cada paso.
> La pendiente es $2$.
? En $f(x)=x^2$, halla la pendiente de la secante entre $x=2$ y $x=5$. :: Una secante une dos puntos de la curva. Primero hallamos las alturas de esos puntos.
- Altura en 2 :: f(2)=2\times2=4 :: La regla es multiplicar el número por sí mismo. El punto es $(2;4)$.
- Altura en 5 :: f(5)=5\times5=25 :: El otro punto es $(5;25)$.
- Sube y avanza :: 25-4=21\qquad5-2=3 :: Resta de alturas y resta de posiciones.
- Divide :: m=\frac{21}{3}=7 :: Es la inclinación promedio entre los dos puntos, no la de un punto exacto.
> La pendiente de la secante es $7$.
? Con la definición, halla $f'(3)$ si $f(x)=x^2$. :: Buscamos la inclinación exacta en 3. Usamos un segundo punto a distancia $h$ y luego lo acercamos.
- Plantea :: \frac{f(3+h)-f(3)}{h} :: Altura nueva menos altura vieja, entre lo que avancé.
- Aplica la regla :: \frac{(3+h)^2-9}{h} :: Lo que entra es $3+h$, y la regla lo eleva al cuadrado. $f(3)=3\times3=9$.
- Desarrolla el cuadrado :: \frac{9+6h+h^2-9}{h} :: $(3+h)(3+h)=9+3h+3h+h^2$. Los dos $3h$ suman $6h$.
- Simplifica :: \frac{6h+h^2}{h}=6+h :: El 9 se cancela con el $-9$. Luego dividimos cada término entre $h$. Ese era el objetivo: quitar la $h$ de abajo.
- Acerca el punto :: \lim_{h\to0}(6+h)=6 :: Ya no hay división entre $h$, así que podemos poner $h=0$.
> $f'(3)=6$
? Con la definición, halla $f'(x)$ si $f(x)=x^2-4x$. :: Ahora no nos dan un punto. Dejamos $x$ y obtenemos una fórmula para todos los puntos.
- Halla $f(x+h)$ :: (x+h)^2-4(x+h) :: En toda la regla cambiamos $x$ por $x+h$, incluso en el $-4x$.
- Desarrolla :: x^2+2xh+h^2-4x-4h :: El cuadrado da tres términos. El $-4$ multiplica a los dos términos del paréntesis.
- Resta $f(x)$ :: 2xh+h^2-4h :: Restamos $x^2-4x$. Se van $x^2$ y $-4x$. Si algo sin $h$ no se cancela, hay un error.
- Divide entre $h$ :: 2x+h-4 :: Todos los términos tienen $h$, por eso se puede dividir.
- Toma el límite :: f'(x)=2x-4 :: Con $h=0$ desaparece ese término.
> $f'(x)=2x-4$
? Si $f(x)=x^2$, calcula $\displaystyle\lim_{h\to0}\frac{f(3+2h)-f(3)}{h}$. :: Es una derivada con disfraz. El objetivo es que lo que avanzas dentro de $f$ sea igual a lo que está abajo.
- Compara arriba y abajo :: \text{arriba: }2h\qquad\text{abajo: }h :: Dentro de $f$ avanzas $2h$, pero divides solo entre $h$. No coinciden.
- Arregla el denominador :: 2\cdot\frac{f(3+2h)-f(3)}{2h} :: Multiplicamos por $2$ arriba y abajo. El valor no cambia, y el $2$ de arriba queda afuera.
- Reconoce la derivada :: 2\cdot f'(3) :: Ahora avanzas $2h$ y divides entre $2h$: esa fracción es la pendiente en $x=3$.
- Calcula :: 2\cdot(2\cdot3)=12 :: La derivada de $x^2$ es $2x$, así que $f'(3)=6$.
> El límite es $12$.
? ¿Existe la derivada de $f(x)=|2x|$ en $x=0$? :: El valor absoluto cambia de regla en $0$. Hay que calcular la pendiente por cada lado y comparar.
- Por la derecha :: \frac{|2h|-0}{h}=\frac{2h}{h}=2 :: Con $h$ positivo, $2h$ también lo es, y el valor absoluto lo deja igual.
- Por la izquierda :: \frac{|2h|-0}{h}=\frac{-2h}{h}=-2 :: Con $h$ negativo, $2h$ es negativo. El valor absoluto le cambia el signo: $-2h$.
- Compara :: -2\ne2 :: Para que exista la derivada, los dos lados deben dar lo mismo.
> No existe $f'(0)$: la gráfica tiene una esquina en $0$.
? Halla $a$ y $b$ para que sea derivable en $2$: $f(x)=\begin{cases}x^2, & x\le2\\ ax+b, & x>2\end{cases}$ :: Buscamos dos números, así que necesitamos dos ecuaciones: que las piezas se junten y que tengan la misma pendiente.
- Misma altura en 2 :: 2^2=2a+b\ \Rightarrow\ 2a+b=4 :: Ponemos $x=2$ en las dos piezas y las igualamos.
- Misma pendiente en 2 :: 2\cdot2=a\ \Rightarrow\ a=4 :: La pendiente de $x^2$ es $2x$, que en $2$ vale $4$. La de la recta $ax+b$ es $a$.
- Halla $b$ :: 2(4)+b=4\ \Rightarrow\ b=-4 :: Reemplazamos $a=4$ en la primera ecuación: $8+b=4$.
> $a=4$ y $b=-4$
@X def R
? Por definición, halla $f'(x)$ si $f(x)=5x-2$. :: Es una recta de pendiente 5. La definición debe confirmarlo.
- Plantea :: \frac{[5(x+h)-2]-[5x-2]}{h} :: Los corchetes evitan perder signos al restar.
- Abre los corchetes :: \frac{5x+5h-2-5x+2}{h} :: El menos cambia los signos del segundo corchete: $-5x$ y $+2$.
- Simplifica :: \frac{5h}{h}=5 :: Se cancelan $5x$ con $-5x$ y $-2$ con $+2$.
- Límite :: f'(x)=5 :: Ya no queda $h$: el resultado es 5 en todos los puntos, como en toda recta.
> $f'(x)=5$
? Por definición, halla $f'(x)$ si $f(x)=x^3$. :: El objetivo es el mismo: cancelar la $h$ de abajo. Necesitamos el cubo de una suma.
- Desarrolla el cubo :: (x+h)^3=x^3+3x^2h+3xh^2+h^3 :: Sale de multiplicar $(x+h)$ tres veces. Los números 1, 3, 3, 1 vienen del triángulo de Pascal.
- Resta $x^3$ :: 3x^2h+3xh^2+h^3 :: Lo que no tiene $h$ se cancela.
- Divide entre $h$ :: 3x^2+3xh+h^2 :: A cada término le quitamos una $h$.
- Límite :: f'(x)=3x^2 :: Los términos que aún tienen $h$ se hacen cero.
> $f'(x)=3x^2$
? Por definición, halla $f'(x)$ si $f(x)=\dfrac1x$. :: Hay fracciones dentro de una fracción. Primero las juntamos en una sola para poder cancelar $h$.
- Plantea :: \frac{\frac{1}{x+h}-\frac1x}{h} :: Altura en $x+h$ menos altura en $x$, entre $h$.
- Resta las fracciones de arriba :: \frac{1}{x+h}-\frac1x=\frac{x-(x+h)}{x(x+h)} :: El denominador común es el producto de los dos.
- Simplifica ese numerador :: \frac{-h}{x(x+h)} :: $x-x-h=-h$. El paréntesis es importante: el menos afecta también a la $h$.
- Divide entre $h$ :: \frac{-1}{x(x+h)} :: La $h$ de arriba se cancela con la de abajo.
- Límite :: f'(x)=\frac{-1}{x\cdot x}=-\frac{1}{x^2} :: Con $h=0$, $x+h$ se convierte en $x$.
> $f'(x)=-\dfrac{1}{x^2}$
? ¿Es derivable $f(x)=|x-3|$ en $x=3$? :: El valor absoluto cambia de regla en 3. Por eso hay que mirar cada lado por separado.
- Por la derecha :: \frac{|3+h-3|-0}{h}=\frac{|h|}{h}=\frac hh=1 :: Si $h$ es positivo, $|h|=h$. Además $f(3)=|0|=0$.
- Por la izquierda :: \frac{|h|}{h}=\frac{-h}{h}=-1 :: Si $h$ es negativo, $|h|=-h$, que es positivo.
- Compara :: -1\ne1 :: Para que haya derivada los dos lados deben dar lo mismo.
> No es derivable en $x=3$: ahí la gráfica tiene una esquina.
? Halla $a$ y $b$ para que sea derivable en $2$: $f(x)=\begin{cases}ax^2+b, & x\le2\\ x^3, & x>2\end{cases}$ :: Dos incógnitas necesitan dos ecuaciones. Una viene de que las piezas se junten y la otra de que tengan la misma pendiente.
- Alturas iguales en 2 :: a\cdot4+b=8 :: En la primera pieza $2^2=4$; en la segunda $2^3=2\times2\times2=8$. Si no se juntan, no puede ser derivable.
- Pendiente de cada pieza :: (ax^2+b)'=2ax\qquad(x^3)'=3x^2 :: $a$ y $b$ son números fijos: $a$ multiplica y $b$ deriva cero.
- Pendientes iguales en 2 :: 4a=12\Rightarrow a=3 :: $2a\cdot2=4a$ y $3\cdot2^2=12$. Dividimos 12 entre 4.
- Halla $b$ :: 4(3)+b=8\Rightarrow b=-4 :: Volvemos a la primera ecuación con $a=3$: $12+b=8$.
> $a=3$ y $b=-4$

@X reg E
? Deriva $f(x)=x^7$. :: Es una potencia de $x$. La receta es bajar el exponente y restarle 1.
- Baja el exponente :: 7\cdot x^{\,?} :: El 7 pasa a multiplicar adelante.
- Resta 1 arriba :: 7x^{7-1}=7x^6 :: Siempre se resta 1, sea cual sea el exponente.
> $f'(x)=7x^6$
? Deriva $f(x)=4x^3$. :: Hay un número que multiplica. Ese número espera y al final se multiplica.
- Deriva la potencia :: (x^3)'=3x^2 :: Baja el 3 y arriba queda 2.
- Multiplica por el 4 :: 4\cdot3x^2=12x^2 :: El 4 estaba multiplicando y sigue multiplicando: $4\times3=12$.
> $f'(x)=12x^2$
? Deriva $f(x)=3x^2-5x+8$. :: Son tres términos separados por signos. Cada uno se deriva aparte.
- Primer término :: (3x^2)'=6x :: Baja el 2: $3\times2=6$, y $x^{2-1}=x$.
- Segundo término :: (-5x)'=-5 :: La derivada de $x$ es 1. Queda el número con su signo.
- Tercer término :: (8)'=0 :: Un número solo no cambia, por eso su pendiente es 0.
- Junta :: f'(x)=6x-5 :: El cero no se escribe.
> $f'(x)=6x-5$
? Deriva $f(x)=x^2(x+1)$ con la regla del producto. :: Se multiplican dos expresiones con $x$. No podemos multiplicar las derivadas.
- Piezas :: f=x^2,\ f'=2x\qquad g=x+1,\ g'=1 :: Escribirlas antes evita errores.
- Arma $f'g+fg'$ :: 2x(x+1)+x^2\cdot1 :: Derivo el primero y dejo el segundo; más, dejo el primero y derivo el segundo.
- Simplifica :: 2x^2+2x+x^2=3x^2+2x :: Repartimos $2x$ y sumamos los términos con $x^2$: $2+1=3$.
> $f'(x)=3x^2+2x$
? Deriva $f(x)=\dfrac{x}{x+2}$. :: Hay $x$ arriba y abajo: regla del cociente.
- Piezas :: f=x,\ f'=1\qquad g=x+2,\ g'=1 :: $f$ es lo de arriba y $g$ lo de abajo.
- Arma $\frac{f'g-fg'}{g^2}$ :: \frac{1\cdot(x+2)-x\cdot1}{(x+2)^2} :: El orden de la resta importa: primero va $f'g$.
- Simplifica arriba :: \frac{x+2-x}{(x+2)^2}=\frac{2}{(x+2)^2} :: $x-x=0$ y queda el 2. Abajo no se desarrolla: así está más ordenado.
> $f'(x)=\dfrac{2}{(x+2)^2}$
? Deriva $f(x)=\dfrac{x^2+5x}{x}$, con $x\ne0$. :: Parece un cociente, pero abajo hay un solo término. Si simplificamos primero, la derivada es inmediata.
- Reparte la división :: \frac{x^2}{x}+\frac{5x}{x} :: Cada término de arriba se divide entre $x$.
- Simplifica :: x+5 :: $x^2\div x=x$, y $5x\div x=5$.
- Deriva :: (x+5)'=1+0=1 :: La derivada de $x$ es $1$ y la de un número solo es $0$.
> $f'(x)=1$
@X reg R
? Deriva $f(x)=6\sqrt x+\dfrac{2}{x^2}$. :: La receta necesita exponentes. Primero reescribimos la raíz y la fracción.
- Reescribe :: 6x^{1/2}+2x^{-2} :: La raíz es exponente $\frac12$. Lo que está abajo sube con exponente negativo.
- Primer término :: 6\cdot\tfrac12x^{-1/2}=3x^{-1/2} :: Baja $\frac12$ y arriba queda $\frac12-1=-\frac12$.
- Segundo término :: 2\cdot(-2)x^{-3}=-4x^{-3} :: Baja $-2$ y arriba queda $-2-1=-3$.
- Vuelve a la forma original :: \frac{3}{\sqrt x}-\frac{4}{x^3} :: Los exponentes negativos bajan al denominador y se vuelven positivos.
> $f'(x)=\dfrac{3}{\sqrt x}-\dfrac{4}{x^3}$
? Si $f(x)=(x^2+1)(x^3-2x)$, halla $f'(1)$. :: Piden un número, no la fórmula. Conviene reemplazar $x=1$ apenas tengamos la derivada, sin desarrollarla.
- Piezas :: 2x\qquad3x^2-2 :: Son las derivadas de $x^2+1$ y de $x^3-2x$.
- Arma el producto :: 2x(x^3-2x)+(x^2+1)(3x^2-2) :: Regla $f'g+fg'$.
- Pon $x=1$ :: 2(1-2)+(1+1)(3-2) :: Reemplazar ahora ahorra toda la multiplicación.
- Calcula :: 2(-1)+2(1)=0 :: $-2+2=0$: en ese punto la curva está horizontal.
> $f'(1)=0$
? Deriva $f(x)=\dfrac{x^2+3x-2}{\sqrt x}$. :: Parece cociente, pero abajo hay un solo término. Repartir la división es más corto.
- Reparte :: \frac{x^2}{x^{1/2}}+\frac{3x}{x^{1/2}}-\frac{2}{x^{1/2}} :: Cada término de arriba se divide entre $\sqrt x$.
- Resta exponentes :: x^{3/2}+3x^{1/2}-2x^{-1/2} :: Al dividir potencias se restan exponentes: $2-\frac12=\frac32$ y $1-\frac12=\frac12$.
- Deriva cada término :: \tfrac32x^{1/2}+\tfrac32x^{-1/2}+x^{-3/2} :: En el último: $-2\times(-\frac12)=1$ y el exponente es $-\frac12-1=-\frac32$.
- Junta en una fracción :: \frac{3x^2+3x+2}{2x\sqrt x} :: Sacamos $\frac{1}{2x\sqrt x}$ de factor común para comparar con las alternativas.
> $f'(x)=\dfrac{3x^2+3x+2}{2x\sqrt x}$
? Deriva $f(x)=\dfrac{x^2-x}{x+1}$. :: Abajo hay dos términos: no se puede repartir. Usamos el cociente.
- Piezas :: f'=2x-1\qquad g'=1 :: Con $f=x^2-x$ y $g=x+1$.
- Arma :: \frac{(2x-1)(x+1)-(x^2-x)}{(x+1)^2} :: $f'g-fg'$ sobre $g^2$.
- Desarrolla la multiplicación :: (2x-1)(x+1)=2x^2+2x-x-1=2x^2+x-1 :: Cada término del primero multiplica a los dos del segundo.
- Resta con cuidado :: 2x^2+x-1-x^2+x=x^2+2x-1 :: El menos cambia los signos: $-(x^2-x)=-x^2+x$.
> $f'(x)=\dfrac{x^2+2x-1}{(x+1)^2}$
? Deriva $f(x)=\dfrac{x^3-8}{x-2}$, con $x\ne2$. :: Antes del cociente, miramos si se simplifica. $8=2^3$: es una diferencia de cubos.
- Factoriza :: x^3-2^3=(x-2)(x^2+2x+4) :: Es $A^3-B^3$ con $A=x$ y $B=2$.
- Cancela :: f(x)=x^2+2x+4 :: $x-2$ está arriba y abajo. Se puede porque $x\ne2$.
- Deriva :: f'(x)=2x+2 :: Ahora es una suma sencilla.
> $f'(x)=2x+2$

@X trig E
? Deriva $f(x)=5\operatorname{sen}x$. :: Un número multiplica al seno. El 5 espera y derivamos el seno.
- Deriva el seno :: (\operatorname{sen}x)'=\cos x :: Se aprende de memoria: la pendiente del seno es el coseno.
- Multiplica por 5 :: 5\cos x :: El número sigue multiplicando.
> $f'(x)=5\cos x$
? Deriva $f(x)=x^2+2\cos x$. :: Es una suma: cada término por separado.
- Primer término :: (x^2)'=2x :: Baja el exponente y resta 1.
- Segundo término :: 2(-\operatorname{sen}x)=-2\operatorname{sen}x :: El coseno empieza con "co": su derivada lleva signo menos.
- Junta :: 2x-2\operatorname{sen}x :: Respetamos los signos.
> $f'(x)=2x-2\operatorname{sen}x$
? Deriva $f(x)=x\cos x$. :: Se multiplican $x$ y $\cos x$, y las dos cambian. Regla del producto.
- Piezas :: f=x,\ f'=1\qquad g=\cos x,\ g'=-\operatorname{sen}x :: Primero anotamos cada función con su derivada.
- Arma :: 1\cdot\cos x+x\cdot(-\operatorname{sen}x) :: $f'g+fg'$.
- Ordena :: \cos x-x\operatorname{sen}x :: Más por menos da menos.
> $f'(x)=\cos x-x\operatorname{sen}x$
? Demuestra que $(\tan x)'=\sec^2x$. :: Solo conocemos las derivadas del seno y del coseno. Escribimos la tangente con ellos.
- Reescribe :: \tan x=\frac{\operatorname{sen}x}{\cos x} :: Es la definición de tangente.
- Aplica el cociente :: \frac{\cos x\cdot\cos x-\operatorname{sen}x\cdot(-\operatorname{sen}x)}{\cos^2x} :: Arriba $f'g-fg'$, con $f'=\cos x$ y $g'=-\operatorname{sen}x$.
- Arregla los signos :: \frac{\cos^2x+\operatorname{sen}^2x}{\cos^2x} :: Menos por menos da más.
- Usa la identidad :: \frac{1}{\cos^2x}=\sec^2x :: $\operatorname{sen}^2x+\cos^2x=1$, y $\sec x$ es $1$ entre $\cos x$.
> $(\tan x)'=\sec^2x$
? Deriva $f(x)=4\operatorname{sen}x\cos x$ y simplifica. :: Hay un producto. Al final buscaremos una identidad para dejarlo corto.
- Regla del producto :: 4[\cos x\cdot\cos x+\operatorname{sen}x(-\operatorname{sen}x)] :: El 4 espera afuera.
- Ordena :: 4(\cos^2x-\operatorname{sen}^2x) :: $\cos x\cdot\cos x=\cos^2x$.
- Ángulo doble :: 4\cos2x :: $\cos^2x-\operatorname{sen}^2x$ es justamente $\cos2x$. Suele estar así en las alternativas.
> $f'(x)=4\cos2x$
@X trig R
? Deriva $f(x)=3\tan x-4\sec x$. :: Es una resta de dos funciones de la tabla.
- Primer término :: 3\sec^2x :: La derivada de la tangente es secante al cuadrado.
- Segundo término :: -4\sec x\tan x :: La secante se repite y se multiplica por la tangente. El $-4$ conserva su signo.
> $f'(x)=3\sec^2x-4\sec x\tan x$
? Si $f(x)=x^2\operatorname{sen}x$, halla $f'(\pi)$. :: Piden un número: derivamos con el producto y luego reemplazamos.
- Deriva :: 2x\operatorname{sen}x+x^2\cos x :: $f'g+fg'$ con $x^2$ y $\operatorname{sen}x$.
- Pon $x=\pi$ :: 2\pi\cdot\operatorname{sen}\pi+\pi^2\cdot\cos\pi :: Cada $x$ se cambia por $\pi$.
- Usa los valores :: 2\pi\cdot0+\pi^2\cdot(-1) :: Media vuelta deja el punto a la izquierda: altura 0 y posición $-1$.
> $f'(\pi)=-\pi^2$
? Deriva $f(x)=\dfrac{1-\cos x}{\operatorname{sen}x}$. :: Cociente, y luego identidades para reducir.
- Derivadas :: f'=\operatorname{sen}x\qquad g'=\cos x :: La derivada de $-\cos x$ es $+\operatorname{sen}x$: menos por menos.
- Arma :: \frac{\operatorname{sen}^2x-(1-\cos x)\cos x}{\operatorname{sen}^2x} :: $f'g-fg'$ sobre $g^2$.
- Desarrolla arriba :: \operatorname{sen}^2x-\cos x+\cos^2x=1-\cos x :: Repartimos el menos. Luego seno² más coseno² es 1.
- Factoriza abajo :: \operatorname{sen}^2x=1-\cos^2x=(1-\cos x)(1+\cos x) :: Queremos que aparezca el mismo factor de arriba para cancelarlo.
- Cancela :: \frac{1-\cos x}{(1-\cos x)(1+\cos x)}=\frac{1}{1+\cos x} :: $1-\cos x$ está arriba y abajo.
> $f'(x)=\dfrac{1}{1+\cos x}$
? Deriva $f(x)=\dfrac{\cos x}{1-\operatorname{sen}x}$. :: Mismo plan: cociente e identidad.
- Derivadas :: f'=-\operatorname{sen}x\qquad g'=-\cos x :: En $g=1-\operatorname{sen}x$, el 1 deriva 0 y queda $-\cos x$.
- Arma :: \frac{-\operatorname{sen}x(1-\operatorname{sen}x)-\cos x(-\cos x)}{(1-\operatorname{sen}x)^2} :: Los paréntesis protegen los signos.
- Desarrolla arriba :: -\operatorname{sen}x+\operatorname{sen}^2x+\cos^2x=1-\operatorname{sen}x :: Aparece la identidad principal, que vale 1.
- Cancela :: \frac{1-\operatorname{sen}x}{(1-\operatorname{sen}x)^2}=\frac{1}{1-\operatorname{sen}x} :: Uno de los dos factores de abajo se va.
> $f'(x)=\dfrac{1}{1-\operatorname{sen}x}$
? Calcula $\displaystyle\lim_{x\to\pi/3}\frac{\cos x-\frac12}{x-\frac\pi3}$. :: Al reemplazar sale $0\div0$. Tiene la forma $\frac{f(x)-f(a)}{x-a}$: es una derivada disfrazada.
- Reconoce las piezas :: f(x)=\cos x\qquad a=\frac\pi3 :: Funciona porque $\cos\frac\pi3=\frac12$, justo el número que se resta.
- El límite es $f'(a)$ :: f'(x)=-\operatorname{sen}x :: Es la definición de derivada en $a$.
- Evalúa :: -\operatorname{sen}\frac\pi3=-\frac{\sqrt3}{2} :: $\frac\pi3$ es $60^\circ$, y su seno es $\frac{\sqrt3}{2}$.
> El límite vale $-\dfrac{\sqrt3}{2}$

@X cad E
? Deriva $f(x)=(2x+5)^3$. :: Hay algo adentro del cubo. Derivamos afuera y multiplicamos por la derivada de adentro.
- Identifica :: \text{afuera: }(\ )^3\qquad\text{adentro: }2x+5 :: La última operación que harías es elevar al cubo.
- Deriva afuera :: 3(2x+5)^2 :: Baja el 3 y arriba queda 2. Lo de adentro no se toca.
- Multiplica por la de adentro :: 3(2x+5)^2\cdot2 :: La derivada de $2x+5$ es 2.
- Ordena :: 6(2x+5)^2 :: $3\times2=6$.
> $f'(x)=6(2x+5)^2$
? Deriva $f(x)=\operatorname{sen}(4x)$. :: El seno tiene $4x$ adentro, no $x$ sola. Hace falta la cadena.
- Deriva afuera :: \cos(4x) :: Seno pasa a coseno, con $4x$ intacto.
- Multiplica por la de adentro :: \cos(4x)\cdot4=4\cos(4x) :: La ola va 4 veces más rápido, por eso es 4 veces más empinada.
> $f'(x)=4\cos(4x)$
? Deriva $f(x)=\sqrt{6x+1}$. :: La raíz es lo de afuera y $6x+1$ lo de adentro.
- Deriva afuera :: \frac{1}{2\sqrt{6x+1}} :: La derivada de la raíz es 1 sobre dos veces la misma raíz.
- Multiplica por la de adentro :: \frac{6}{2\sqrt{6x+1}} :: La derivada de $6x+1$ es 6 y va arriba.
- Simplifica :: \frac{3}{\sqrt{6x+1}} :: $6\div2=3$.
> $f'(x)=\dfrac{3}{\sqrt{6x+1}}$
? Deriva $f(x)=\cos(x^2)$. :: Cuidado: $\cos(x^2)$ no es $\cos^2x$. Aquí el cuadrado está adentro.
- Deriva afuera :: -\operatorname{sen}(x^2) :: El coseno deriva en menos seno. Adentro sigue $x^2$.
- Multiplica por la de adentro :: -\operatorname{sen}(x^2)\cdot2x :: La derivada de $x^2$ es $2x$.
- Ordena :: -2x\operatorname{sen}(x^2) :: Se escribe primero lo que multiplica.
> $f'(x)=-2x\operatorname{sen}(x^2)$
? Deriva $f(x)=\cos^2(5x)$. :: Hay tres capas: cuadrado, coseno y $5x$. Se quitan de afuera hacia adentro.
- Cuadrado :: 2\cos(5x) :: $\cos^2(5x)$ es $(\cos5x)^2$: afuera está el cuadrado.
- Coseno :: 2\cos(5x)\cdot(-\operatorname{sen}5x) :: Derivamos la segunda capa y multiplicamos.
- Lo más interno :: -10\cos(5x)\operatorname{sen}(5x) :: La derivada de $5x$ es 5, y $2\times5=10$.
- Ángulo doble :: -5\operatorname{sen}(10x) :: $2\operatorname{sen}\theta\cos\theta=\operatorname{sen}2\theta$ con $\theta=5x$. Usamos 2 de los 10 y quedan 5.
> $f'(x)=-5\operatorname{sen}(10x)$
? Sea $h(x)=f(4x)$ y se sabe que $f'(8)=5$. Halla $h'(2)$. :: No conocemos $f$, pero la cadena solo pide un valor de $f'$. Hay que ver cuál.
- Escribe la cadena :: h'(x)=f'(4x)\cdot4 :: Afuera está $f$ y adentro $4x$, cuya derivada es $4$.
- Calcula lo de adentro :: 4\cdot2=8 :: Piden $x=2$. Esto dice que necesitamos $f'(8)$, justo el dato.
- Reemplaza :: h'(2)=5\cdot4=20 :: Usamos $f'(8)=5$. El error común es buscar $f'(2)$.
> $h'(2)=20$
@X cad R
? Deriva $f(x)=(x^2-3x)^4$. :: Potencia con algo adentro.
- Afuera :: 4(x^2-3x)^3 :: Baja el 4 y queda 3 arriba.
- Por la de adentro :: 4(x^2-3x)^3(2x-3) :: La derivada de $x^2-3x$ es $2x-3$. Va entre paréntesis porque multiplica completa.
> $f'(x)=4(2x-3)(x^2-3x)^3$
? Deriva $f(x)=\dfrac{1}{(3x-1)^2}$. :: Podría ser un cociente, pero subir el denominador la convierte en una potencia y es más corto.
- Reescribe :: (3x-1)^{-2} :: Lo que está abajo sube con exponente negativo.
- Deriva afuera :: -2(3x-1)^{-3} :: Baja el $-2$ y arriba queda $-2-1=-3$.
- Por la de adentro :: -6(3x-1)^{-3} :: La derivada de $3x-1$ es 3, y $-2\times3=-6$.
- Baja otra vez :: -\frac{6}{(3x-1)^3} :: El exponente negativo vuelve al denominador.
> $f'(x)=-\dfrac{6}{(3x-1)^3}$
? Deriva $f(x)=x\sqrt{4-x^2}$. :: Lo último que se hace es multiplicar. Por eso empieza el producto, y la cadena va dentro.
- Deriva la raíz aparte :: \frac{-2x}{2\sqrt{4-x^2}}=\frac{-x}{\sqrt{4-x^2}} :: Adentro está $4-x^2$, cuya derivada es $-2x$.
- Arma el producto :: \sqrt{4-x^2}+x\cdot\frac{-x}{\sqrt{4-x^2}} :: $f'g+fg'$ con $f=x$ y $f'=1$.
- Común denominador :: \frac{(4-x^2)-x^2}{\sqrt{4-x^2}} :: La raíz multiplicada por sí misma da lo de adentro: $4-x^2$.
- Junta :: \frac{4-2x^2}{\sqrt{4-x^2}} :: $-x^2-x^2=-2x^2$.
> $f'(x)=\dfrac{4-2x^2}{\sqrt{4-x^2}}$
? Deriva $f(x)=\operatorname{sen}^2(3x^2+1)$. :: Tres capas: cuadrado, seno y polinomio.
- Cuadrado :: 2\operatorname{sen}(3x^2+1) :: La capa de afuera.
- Seno :: 2\operatorname{sen}(3x^2+1)\cos(3x^2+1) :: Lo de adentro sigue intacto.
- Polinomio :: 2\operatorname{sen}(3x^2+1)\cos(3x^2+1)\cdot6x :: La derivada de $3x^2+1$ es $6x$.
- Ángulo doble :: 6x\operatorname{sen}(6x^2+2) :: $2\operatorname{sen}\theta\cos\theta=\operatorname{sen}2\theta$, y el doble de $3x^2+1$ es $6x^2+2$.
> $f'(x)=6x\operatorname{sen}(6x^2+2)$
? Sea $h(x)=f(2x)\,g(x^2)$ con $f(2)=3$, $f'(2)=4$, $g(1)=5$, $g'(1)=-1$. Halla $h'(1)$. :: No conocemos $f$ ni $g$, pero los datos alcanzan. Es un producto, y cada factor lleva cadena.
- Deriva cada factor :: [f(2x)]'=2f'(2x)\qquad[g(x^2)]'=2x\,g'(x^2) :: Por la cadena sale la derivada de lo de adentro.
- Arma el producto :: 2f'(2x)\,g(x^2)+f(2x)\cdot2x\,g'(x^2) :: Primero derivado por segundo, más primero por segundo derivado.
- Pon $x=1$ :: 2f'(2)\,g(1)+f(2)\cdot2\,g'(1) :: $2x$ vale 2 y $x^2$ vale 1. Por eso los datos venían en 2 y en 1.
- Reemplaza :: 2(4)(5)+3\cdot2(-1)=40-6 :: Usamos los cuatro datos.
> $h'(1)=34$

@X exp E
? Deriva $f(x)=e^{5x}$. :: La exponencial se copia igual. Solo falta multiplicar por la derivada del exponente.
- Copia :: e^{5x} :: $e$ elevado a algo se deriva en lo mismo. El exponente no baja.
- Multiplica :: e^{5x}\cdot5=5e^{5x} :: La derivada de $5x$ es 5.
> $f'(x)=5e^{5x}$
? Deriva $f(x)=3^x$. :: La variable está en el exponente y la base es 3, no $e$. Aparece $\ln3$.
- Usa la regla :: (a^x)'=a^x\ln a :: No sirve $x\cdot3^{x-1}$: esa receta es para exponente fijo.
- Pon $a=3$ :: 3^x\ln3 :: $\ln3$ es un número, cerca de $1{,}1$.
> $f'(x)=3^x\ln3$
? Deriva $f(x)=\ln(4x+1)$. :: Logaritmo con algo adentro: derivada de adentro sobre lo de adentro.
- Identifica :: u=4x+1\qquad u'=4 :: $u$ es lo que está dentro del logaritmo.
- Arma $\frac{u'}{u}$ :: \frac{4}{4x+1} :: La derivada va arriba y lo original abajo.
> $f'(x)=\dfrac{4}{4x+1}$
? Deriva $f(x)=xe^x$. :: Es un producto de dos funciones con $x$.
- Piezas :: f=x,\ f'=1\qquad g=e^x,\ g'=e^x :: La exponencial es igual a su derivada.
- Arma :: 1\cdot e^x+x\cdot e^x :: $f'g+fg'$.
- Factoriza :: e^x(1+x) :: $e^x$ está en los dos términos. Factorizado es fácil saber dónde vale cero.
> $f'(x)=(x+1)e^x$
? Deriva $f(x)=\ln\big(x^3(x+1)\big)$. :: Derivar de frente obliga a usar un producto. Si separamos el logaritmo primero, queda una suma.
- Separa el producto :: \ln x^3+\ln(x+1) :: Logaritmo de una multiplicación es suma de logaritmos.
- Baja el exponente :: 3\ln x+\ln(x+1) :: El 3 sale multiplicando.
- Deriva cada uno :: \frac3x+\frac{1}{x+1} :: $u'/u$ en cada término.
> $f'(x)=\dfrac3x+\dfrac{1}{x+1}$
? Deriva $y=x^{2x}$, con $x>0$. :: La variable está abajo y arriba. El objetivo es bajar el exponente, y eso lo hace el logaritmo.
- Aplica logaritmo :: \ln y=2x\cdot\ln x :: El exponente $2x$ baja a multiplicar.
- Deriva los dos lados :: \frac{y'}{y}=2\ln x+2x\cdot\frac1x :: A la izquierda sale $\frac{y'}{y}$. A la derecha hay un producto.
- Simplifica :: \frac{y'}{y}=2\ln x+2 :: $x$ por $\frac1x$ es $1$.
- Despeja $y'$ :: y'=x^{2x}(2\ln x+2) :: Multiplicamos por $y$ y escribimos su valor. Es el paso que más se olvida.
> $y'=2x^{2x}(\ln x+1)$
@X exp R
? Deriva $f(x)=e^{x^2-x}$. :: Exponencial con un exponente que hay que derivar.
- Copia la exponencial :: e^{x^2-x} :: Queda idéntica.
- Por la derivada del exponente :: (2x-1)e^{x^2-x} :: La derivada de $x^2-x$ es $2x-1$, entre paréntesis porque multiplica completa.
> $f'(x)=(2x-1)e^{x^2-x}$
? Deriva $f(x)=x^2\ln x$. :: Producto de dos funciones.
- Arma :: 2x\ln x+x^2\cdot\frac1x :: La derivada de $\ln x$ es $\frac1x$.
- Simplifica :: 2x\ln x+x :: $x^2\div x=x$.
- Factoriza :: x(2\ln x+1) :: La $x$ está en ambos términos.
> $f'(x)=x(2\ln x+1)$
? Deriva $f(x)=\ln\dfrac{x^2\sqrt{x+1}}{(x-2)^3}$. :: Derivar la fracción sería larguísimo. El logaritmo la separa en tres términos simples.
- Separa :: \ln x^2+\ln\sqrt{x+1}-\ln(x-2)^3 :: Lo que multiplica suma; lo que divide resta.
- Baja exponentes :: 2\ln x+\tfrac12\ln(x+1)-3\ln(x-2) :: La raíz es exponente $\frac12$.
- Deriva cada término :: \frac2x+\frac{1}{2(x+1)}-\frac{3}{x-2} :: En cada uno, $u'/u$ por su número.
> $f'(x)=\dfrac2x+\dfrac{1}{2(x+1)}-\dfrac{3}{x-2}$
? Deriva $y=x^{\operatorname{sen}x}$, con $x>0$. :: La variable está en la base y en el exponente. Hay que bajar el exponente con logaritmos.
- Aplica $\ln$ :: \ln y=\operatorname{sen}x\cdot\ln x :: El exponente baja a multiplicar.
- Deriva los dos lados :: \frac{y'}{y}=\cos x\ln x+\operatorname{sen}x\cdot\frac1x :: Izquierda: regla del logaritmo. Derecha: producto.
- Despeja $y'$ :: y'=y\left(\cos x\ln x+\frac{\operatorname{sen}x}{x}\right) :: $y$ estaba dividiendo y pasa multiplicando.
- Reemplaza $y$ :: y'=x^{\operatorname{sen}x}\left(\cos x\ln x+\frac{\operatorname{sen}x}{x}\right) :: La respuesta debe quedar solo con $x$.
> $y'=x^{\operatorname{sen}x}\left(\cos x\ln x+\dfrac{\operatorname{sen}x}{x}\right)$
? Deriva $y=(x^2+1)^x$. :: Otra vez variable abajo y arriba: derivación logarítmica.
- Aplica $\ln$ :: \ln y=x\ln(x^2+1) :: Baja el exponente $x$.
- Deriva :: \frac{y'}{y}=\ln(x^2+1)+x\cdot\frac{2x}{x^2+1} :: Producto a la derecha. La derivada de $\ln(x^2+1)$ es $\frac{2x}{x^2+1}$.
- Despeja y reemplaza :: y'=(x^2+1)^x\left[\ln(x^2+1)+\frac{2x^2}{x^2+1}\right] :: Multiplicamos por $y$ y escribimos su valor.
> $y'=(x^2+1)^x\left[\ln(x^2+1)+\dfrac{2x^2}{x^2+1}\right]$

@X inv E
? Halla la pendiente de $y=\arctan x$ en $x=1$. :: La derivada da la pendiente. Usamos la fórmula y ponemos $x=1$.
- Fórmula :: y'=\frac{1}{1+x^2} :: Es la derivada del arcotangente: se memoriza.
- Pon $x=1$ :: y'=\frac{1}{1+1\times1}=\frac12 :: $1^2=1$ y $1+1=2$.
> La pendiente es $\dfrac12$.
? Deriva $f(x)=\arctan(2x)$. :: Hay $2x$ adentro. Va su derivada arriba y su cuadrado abajo.
- Identifica :: u=2x\qquad u'=2 :: Lo de adentro y su derivada.
- Cuadrado de $u$ :: u^2=(2x)^2=4x^2 :: Se eleva todo: el 2 y la $x$.
- Arma $\frac{u'}{1+u^2}$ :: \frac{2}{1+4x^2} :: Reemplazamos en la fórmula.
> $f'(x)=\dfrac{2}{1+4x^2}$
? Deriva $f(x)=\arcsen\dfrac x3$. :: Usamos la fórmula del arcoseno y luego quitamos la fracción de la raíz.
- Identifica :: u=\frac x3\qquad u'=\frac13 :: $\frac x3$ es $\frac13$ por $x$.
- Arma $\frac{u'}{\sqrt{1-u^2}}$ :: \frac{\frac13}{\sqrt{1-\frac{x^2}{9}}} :: El cuadrado de $\frac x3$ es $\frac{x^2}{9}$.
- Mete el 3 en la raíz :: \frac{1}{3\sqrt{1-\frac{x^2}{9}}}=\frac{1}{\sqrt{9-x^2}} :: $3=\sqrt9$. Al entrar multiplica todo: $9\cdot1-9\cdot\frac{x^2}{9}=9-x^2$.
> $f'(x)=\dfrac{1}{\sqrt{9-x^2}}$
? Si $f(x)=2x+1$, halla $(f^{-1})'(7)$. :: Buscamos la pendiente de la inversa. Es la pendiente de $f$ volteada, en el lugar correcto.
- ¿Qué número da 7? :: 2a+1=7\Rightarrow a=3 :: El 7 es una salida de $f$. Restamos 1 y dividimos entre 2.
- Pendiente de $f$ :: f'(3)=2 :: Es una recta: su pendiente siempre es 2.
- Voltea :: (f^{-1})'(7)=\frac12 :: La inversa intercambia subir y avanzar.
> $(f^{-1})'(7)=\dfrac12$
? Si $f(x)=x^5+2x$, halla $(f^{-1})'(3)$. :: No se puede despejar $x$. No hace falta: solo necesitamos el número que da 3.
- Prueba números :: f(0)=0\qquad f(1)=1+2=3 :: Empieza por $0$, $1$ y $-1$: casi siempre es uno de ellos. Aquí $a=1$.
- Deriva $f$ :: f'(x)=5x^4+2 :: Receta de potencias.
- Evalúa en $a=1$ :: f'(1)=5+2=7 :: En 1, no en 3: el 3 es la salida.
- Voltea :: (f^{-1})'(3)=\frac17 :: Recíproco de 7.
> $(f^{-1})'(3)=\dfrac17$
? Si $f(x)=x^3+2x$, halla $(f^{-1})''(3)$. :: Es la segunda derivada de la inversa. La fórmula pide tres datos: el lugar $a$, $f'(a)$ y $f''(a)$.
- Busca $a$ :: f(1)=1+2=3\ \Rightarrow\ a=1 :: El $3$ es una salida de $f$. Probamos con $1$ y funciona.
- Primera derivada :: f'(x)=3x^2+2\ \Rightarrow\ f'(1)=5 :: $3\cdot1+2=5$.
- Segunda derivada :: f''(x)=6x\ \Rightarrow\ f''(1)=6 :: Derivamos otra vez: el $2$ desaparece.
- Reemplaza :: -\frac{6}{5^3}=-\frac{6}{125} :: Abajo va al cubo: $5\times5\times5=125$.
> $(f^{-1})''(3)=-\dfrac{6}{125}$
@X inv R
? Deriva $f(x)=x\arctan x$. :: Es un producto.
- Arma :: 1\cdot\arctan x+x\cdot\frac{1}{1+x^2} :: $f'g+fg'$ con la derivada del arcotangente.
- Ordena :: \arctan x+\frac{x}{1+x^2} :: No se puede simplificar más.
> $f'(x)=\arctan x+\dfrac{x}{1+x^2}$
? Deriva $f(x)=\arctan\dfrac1x$, con $x\ne0$. :: Cadena con $u=\frac1x$. Después quitamos las fracciones internas.
- Derivada de adentro :: u'=-\frac{1}{x^2} :: La derivada de $\frac1x$.
- Arma :: \frac{-\frac{1}{x^2}}{1+\frac{1}{x^2}} :: $\frac{u'}{1+u^2}$ con $u^2=\frac{1}{x^2}$.
- Multiplica por $x^2$ arriba y abajo :: \frac{-1}{x^2+1} :: Así desaparecen las fracciones chicas sin cambiar el valor.
> $f'(x)=-\dfrac{1}{x^2+1}$
? Prueba que $f(x)=\arcsen x+\arccos x$ es constante en $(-1,1)$. :: Una función constante tiene pendiente 0. Entonces basta probar que la derivada es 0.
- Deriva :: \frac{1}{\sqrt{1-x^2}}-\frac{1}{\sqrt{1-x^2}} :: El arcocoseno tiene la misma derivada con signo menos.
- Resta :: f'(x)=0 :: Son iguales y se cancelan.
- ¿Qué constante es? :: f(0)=0+\frac\pi2=\frac\pi2 :: Como no cambia, basta calcularla en un punto fácil.
> $f(x)=\dfrac\pi2$ para todo $x$ del intervalo
? Si $f(x)=x^3+2x-1$, halla $(f^{-1})'(2)$. :: Primero el número que da 2; luego derivar y voltear.
- Busca $a$ :: f(1)=1+2-1=2 :: Probamos con 1 y funciona: $a=1$.
- Deriva :: f'(x)=3x^2+2 :: El $-1$ deriva 0.
- Evalúa y voltea :: f'(1)=5\Rightarrow(f^{-1})'(2)=\frac15 :: $3\cdot1+2=5$.
> $(f^{-1})'(2)=\dfrac15$
? Si $f(x)=x+e^x$, halla $(f^{-1})''(1)$. :: Es la segunda derivada de la inversa. La fórmula necesita $a$, $f'(a)$ y $f''(a)$.
- Busca $a$ :: 0+e^0=0+1=1 :: Todo número (menos 0) elevado a 0 es 1. Entonces $a=0$.
- Primera derivada :: f'(x)=1+e^x\Rightarrow f'(0)=2 :: $1+1=2$.
- Segunda derivada :: f''(x)=e^x\Rightarrow f''(0)=1 :: El 1 deriva 0 y la exponencial se copia.
- Reemplaza :: -\frac{f''(a)}{[f'(a)]^3}=-\frac{1}{2^3}=-\frac18 :: $2^3=2\times2\times2=8$.
> $(f^{-1})''(1)=-\dfrac18$

@X imp E
? Deriva $y^3$ respecto de $x$, si $y$ depende de $x$. :: $y$ es una función escondida. Derivar $y^3$ es como derivar una caja al cubo: hace falta la cadena.
- Deriva afuera :: 3y^2 :: Baja el 3 y queda 2 arriba.
- Multiplica por $y'$ :: 3y^2\,y' :: $y'$ es la derivada de lo de adentro, que es $y$.
> $(y^3)'=3y^2y'$
? Halla la pendiente de $x^2+y^2=25$ en $(4;3)$. :: La $y$ no está despejada. Derivamos toda la ecuación y luego despejamos $y'$.
- Deriva cada término :: 2x+2y\,y'=0 :: $x^2$ da $2x$; $y^2$ da $2yy'$; 25 da 0.
- Despeja :: y'=-\frac xy :: $2x$ pasa restando y $2y$ pasa dividiendo. Los 2 se simplifican.
- Pon el punto :: y'=-\frac43 :: $x=4$ y $y=3$.
> La pendiente es $-\dfrac43$.
? Halla $y'$ en $(2;3)$ si $xy=6$. :: Hay un producto de $x$ por $y$, y los dos cambian.
- Deriva el producto :: 1\cdot y+x\cdot y'=0 :: Primero derivado por segundo, más primero por segundo derivado. El 6 da 0.
- Despeja :: y'=-\frac yx :: $y$ pasa restando y $x$ dividiendo.
- Pon el punto :: y'=-\frac32 :: Comprueba: $y=\frac6x$ tiene derivada $-\frac{6}{x^2}=-\frac64=-\frac32$.
> $y'=-\dfrac32$
? Halla $y'$ en $(1;2)$ si $x^2+y^3=9$. :: Primero confirma que el punto cumple: $1+8=9$. Sí.
- Deriva :: 2x+3y^2y'=0 :: $y^3$ da $3y^2$ por $y'$.
- Despeja :: y'=-\frac{2x}{3y^2} :: Dejamos $y'$ sola.
- Reemplaza :: y'=-\frac{2\cdot1}{3\cdot4}=-\frac16 :: $2^2=4$, y $\frac{2}{12}=\frac16$.
> $y'=-\dfrac16$
? Si $x=2t$ y $y=t^2$, halla $\dfrac{dy}{dx}$ y evalúa en $t=3$. :: Ambas dependen de $t$. La pendiente es lo que sube entre lo que avanza, en el tiempo.
- Rapidez horizontal :: x'(t)=2 :: Avanza 2 por cada unidad de tiempo.
- Rapidez vertical :: y'(t)=2t :: Sube cada vez más rápido.
- Divide :: \frac{dy}{dx}=\frac{2t}{2}=t :: La $y$ va arriba.
- En $t=3$ :: \frac{dy}{dx}=3 :: Reemplazamos $t$.
> $\dfrac{dy}{dx}=t$; en $t=3$ vale $3$
? Si $xy=4$, halla $y''$ en el punto $(2;2)$. :: Primero hallamos $y'$. Luego derivamos otra vez la ecuación, sin despejar: es más corto.
- Primera derivada :: y+x\,y'=0 :: $xy$ es un producto: derivada de $x$ por $y$, más $x$ por $y'$.
- Halla $y'$ en el punto :: 2+2y'=0\ \Rightarrow\ y'=-1 :: Ponemos $x=2$ y $y=2$.
- Deriva otra vez :: y'+\big(y'+x\,y''\big)=0 :: La derivada de $y$ es $y'$. Y $x\,y'$ es otro producto.
- Reemplaza y despeja :: -1-1+2y''=0\ \Rightarrow\ y''=1 :: Usamos $y'=-1$ y $x=2$.
> $y''=1$
@X imp R
? Halla $y'$ en $(2;1)$ si $x^2+3y^2=7$. :: El punto cumple: $4+3=7$. Derivamos implícitamente.
- Deriva :: 2x+6y\,y'=0 :: $3y^2$ da $3\cdot2y\cdot y'$.
- Despeja :: y'=-\frac{2x}{6y}=-\frac{x}{3y} :: Simplificamos entre 2.
- Reemplaza :: y'=-\frac23 :: $x=2$, $y=1$.
> $y'=-\dfrac23$
? Halla $y'$ si $x^2y+\operatorname{sen}y=x$. :: Hay un producto $x^2y$ y un seno de $y$. Los dos generan $y'$.
- Deriva $x^2y$ :: 2xy+x^2y' :: Producto: derivada de $x^2$ por $y$, más $x^2$ por $y'$.
- Deriva el resto :: \cos y\cdot y'\qquad(x)'=1 :: El seno deriva en coseno, por $y'$ por la cadena.
- Junta la ecuación :: 2xy+x^2y'+\cos y\,y'=1 :: Hay dos términos con $y'$.
- Agrupa y factoriza :: y'(x^2+\cos y)=1-2xy :: Todo lo que tiene $y'$ queda a la izquierda. Factorizar permite despejar.
- Divide :: y'=\frac{1-2xy}{x^2+\cos y} :: El paréntesis pasa dividiendo.
> $y'=\dfrac{1-2xy}{x^2+\cos y}$
? Halla $y'$ en $(1;2)$ si $x^2+xy+y^2=7$. :: El punto cumple: $1+2+4=7$. Podemos reemplazar números antes de despejar: es más corto.
- Deriva :: 2x+y+xy'+2yy'=0 :: $xy$ da dos términos.
- Pon el punto :: 2+2+1y'+4y'=0 :: $x=1$, $y=2$. Ya derivamos, así que se puede.
- Despeja :: 5y'=-4\Rightarrow y'=-\frac45 :: Sumamos los términos con $y'$.
> $y'=-\dfrac45$
? Si $x=\cos^3t$ y $y=\operatorname{sen}^3t$, halla $\dfrac{dy}{dx}$. :: Son paramétricas con cadena: el cubo está afuera.
- $x'(t)$ :: 3\cos^2t\cdot(-\operatorname{sen}t) :: Derivada del cubo por derivada del coseno.
- $y'(t)$ :: 3\operatorname{sen}^2t\cdot\cos t :: Derivada del cubo por derivada del seno.
- Divide :: \frac{3\operatorname{sen}^2t\cos t}{-3\cos^2t\operatorname{sen}t} :: $y'$ arriba y $x'$ abajo.
- Cancela :: -\frac{\operatorname{sen}t}{\cos t}=-\tan t :: Se va el 3, un seno y un coseno.
> $\dfrac{dy}{dx}=-\tan t$
? Si $x=t^2$ y $y=t^3$, halla $\dfrac{d^2y}{dx^2}$. :: Primero la pendiente. Después derivamos la pendiente y dividimos otra vez entre $x'(t)$.
- Primera derivada :: \frac{dy}{dx}=\frac{3t^2}{2t}=\frac{3t}{2} :: Se cancela una $t$.
- Derívala respecto de $t$ :: \left(\frac{3t}{2}\right)'=\frac32 :: Es una recta en $t$.
- Divide entre $x'(t)$ :: \frac{\frac32}{2t}=\frac{3}{4t} :: Porque piden el cambio respecto de $x$, no de $t$.
> $\dfrac{d^2y}{dx^2}=\dfrac{3}{4t}$

@X tan E
? Escribe la recta que pasa por $(2;5)$ con pendiente $3$. :: Tenemos lo único que se necesita: un punto y una pendiente.
- Fórmula :: y-5=3(x-2) :: $y$ menos la altura del punto, igual a pendiente por $x$ menos la posición.
- Reparte :: y-5=3x-6 :: El 3 multiplica a los dos términos.
- Despeja $y$ :: y=3x-1 :: Sumamos 5 a los dos lados. Comprueba: con $x=2$ sale $6-1=5$.
> $y=3x-1$
? Halla la tangente a $y=x^2$ en $x=2$. :: Falta el punto, que da la función, y la pendiente, que da la derivada.
- Punto :: f(2)=2\times2=4\to(2;4) :: Usamos la función original.
- Pendiente :: f'(x)=2x\Rightarrow f'(2)=4 :: Usamos la derivada.
- Recta :: y-4=4(x-2) :: Punto y pendiente en la fórmula.
- Despeja :: y=4x-4 :: $-8+4=-4$.
> $y=4x-4$
? Halla la normal a $y=x^2$ en $x=2$. :: Pasa por el mismo punto, pero es perpendicular a la tangente.
- Pendiente de la tangente :: 4 :: La hallamos con la derivada: $2\times2$.
- Voltea y cambia el signo :: m_N=-\frac14 :: Así el producto es $-1$: $4\times(-\frac14)=-1$, condición de perpendiculares.
- Recta :: y-4=-\frac14(x-2) :: Mismo punto $(2;4)$.
- Despeja :: y=-\frac x4+\frac92 :: $-\frac14\times(-2)=\frac12$, y $\frac12+4=\frac92$.
> $y=-\dfrac x4+\dfrac92$
? ¿En qué punto la curva $y=x^2-6x+1$ tiene tangente horizontal? :: Horizontal significa pendiente 0. Igualamos la derivada a cero.
- Deriva :: y'=2x-6 :: Término a término.
- Iguala a 0 :: 2x-6=0\Rightarrow x=3 :: Sumamos 6 y dividimos entre 2.
- Halla la altura :: 3^2-6\cdot3+1=9-18+1=-8 :: Volvemos a la función original: piden un punto, no solo $x$.
> En $(3;-8)$
? Halla las tangentes a $y=x^3$ paralelas a $y=12x$. :: Rectas paralelas tienen la misma pendiente. Buscamos dónde la derivada vale 12.
- Condición :: 3x^2=12 :: La derivada de $x^3$ es $3x^2$ y la recta dada tiene pendiente 12.
- Resuelve :: x^2=4\Rightarrow x=2\ \text{o}\ x=-2 :: Hay dos números cuyo cuadrado es 4.
- Puntos :: (2;8)\qquad(-2;-8) :: $2^3=8$ y $(-2)^3=-8$.
- Rectas :: y-8=12(x-2)\qquad y+8=12(x+2) :: Pendiente 12 en ambas.
- Despeja :: y=12x-16\qquad y=12x+16 :: $8-24=-16$ y $-8+24=16$.
> $y=12x-16$ y $y=12x+16$
? Halla las tangentes a $y=x^2$ que pasan por $(0;-4)$. :: En la curva, con $x=0$ sale $0$, no $-4$: el punto está afuera. No sabemos dónde toca la recta, así que llamamos $a$ a ese lugar.
- Datos en $a$ :: (a;\,a^2)\qquad m=2a :: El punto de contacto sale de la función y la pendiente, de la derivada.
- Pasa por $(0;-4)$ :: -4-a^2=2a(0-a) :: Ponemos $x=0$ y $y=-4$ en la ecuación de la tangente.
- Resuelve :: -4-a^2=-2a^2\ \Rightarrow\ a^2=4 :: Sumamos $2a^2$ y $4$ a los dos lados. Entonces $a=2$ o $a=-2$.
- Escribe las rectas :: y=4x-4\qquad y=-4x-4 :: Las pendientes son $2(2)=4$ y $2(-2)=-4$. Las dos cruzan el eje $y$ en $-4$.
> $y=4x-4$ y $y=-4x-4$
? Halla la tangente del ángulo entre $y=x^2$ y la recta $y=x$ en $(1;1)$. :: El ángulo entre la curva y la recta se mide con sus pendientes en ese punto.
- Pendiente de la parábola :: m_1=2x\to2 :: Derivamos y ponemos $x=1$.
- Pendiente de la recta :: m_2=1 :: En $y=x$, por cada paso se sube $1$.
- Usa la fórmula :: \left|\frac{2-1}{1+2\cdot1}\right|=\frac13 :: Resta arriba; uno más el producto abajo.
> $\tan\theta=\dfrac13$
@X tan R
? Halla la tangente a $y=\dfrac1x$ en $x=2$. :: Punto con la función y pendiente con la derivada.
- Punto :: \left(2;\,\frac12\right) :: Reemplazamos $x=2$.
- Pendiente :: y'=-\frac{1}{x^2}\Rightarrow-\frac14 :: $2^2=4$.
- Recta :: y-\frac12=-\frac14(x-2) :: Usamos la fórmula.
- Despeja :: y=-\frac x4+1 :: $\frac12+\frac12=1$.
> $y=-\dfrac x4+1$
? Halla la tangente a $y=e^{2x}$ en $x=0$. :: Mismo plan, con una exponencial.
- Punto :: e^0=1\to(0;1) :: Cualquier número distinto de 0 elevado a 0 es 1.
- Pendiente :: y'=2e^{2x}\Rightarrow2e^0=2 :: El 2 sale por la cadena.
- Recta :: y-1=2(x-0)\Rightarrow y=2x+1 :: Restar 0 no cambia nada.
> $y=2x+1$
? Halla las tangentes a $y=x^2+1$ que pasan por el origen. :: ¿El origen está en la curva? Con $x=0$ sale 1, no 0. Está fuera, así que el contacto es una incógnita $a$.
- Datos en $a$ :: (a;\,a^2+1)\qquad m=2a :: Punto y pendiente escritos con $a$.
- La recta pasa por $(0;0)$ :: 0-(a^2+1)=2a(0-a) :: Reemplazamos $x=0$, $y=0$ en la tangente.
- Resuelve :: -a^2-1=-2a^2\Rightarrow a^2=1 :: Sumamos $2a^2$ y 1 a ambos lados.
- Dos soluciones :: a=1:\ m=2\qquad a=-1:\ m=-2 :: Por el origen, la recta es $y=mx$.
> $y=2x$ y $y=-2x$
? Halla la normal a $x^2+xy+y^2=7$ en $(1;2)$. :: La $y$ no está despejada: pendiente con derivación implícita y luego la perpendicular.
- Deriva :: 2x+y+xy'+2yy'=0 :: $xy$ es un producto.
- Pendiente de la tangente :: 4+5y'=0\Rightarrow y'=-\frac45 :: Con $x=1$, $y=2$: $2+2=4$ y $1+4=5$.
- Pendiente de la normal :: m_N=\frac54 :: Volteamos y cambiamos el signo: menos se vuelve más.
- Recta :: y-2=\frac54(x-1) :: Punto $(1;2)$.
- Forma general :: 5x-4y+3=0 :: Multiplicamos por 4: $4y-8=5x-5$, y pasamos todo a un lado.
> $5x-4y+3=0$
? Halla la tangente del ángulo entre $y=x^2$ y $y=\sqrt x$ en $(1;1)$. :: El ángulo entre curvas es el de sus tangentes. Hacen falta las dos pendientes.
- Primera pendiente :: m_1=2x\to2 :: En $x=1$.
- Segunda pendiente :: m_2=\frac{1}{2\sqrt x}\to\frac12 :: La raíz de 1 es 1.
- Fórmula :: \left|\frac{2-\frac12}{1+2\cdot\frac12}\right|=\frac{\frac32}{2} :: Arriba $\frac42-\frac12=\frac32$. Abajo $1+1=2$.
- Divide :: \tan\theta=\frac34 :: $\frac32\div2=\frac34$.
> $\tan\theta=\dfrac34$

@X sup E
? Halla $f''(x)$ si $f(x)=x^3$. :: Segunda derivada significa derivar dos veces.
- Primera :: f'(x)=3x^2 :: Baja el 3.
- Segunda :: f''(x)=6x :: Derivamos el resultado: $3\times2=6$.
> $f''(x)=6x$
? Halla $f'''(x)$ si $f(x)=x^4-2x^2$. :: Tres derivadas seguidas, una a la vez.
- Primera :: 4x^3-4x :: $2\times2=4$.
- Segunda :: 12x^2-4 :: La derivada de $4x$ es 4.
- Tercera :: 24x :: El $-4$ es un número solo: deriva 0.
> $f'''(x)=24x$
? Halla la derivada $n$-ésima de $f(x)=e^{2x}$. :: No sabemos cuánto vale $n$. Calculamos algunas y buscamos el patrón.
- Primera :: 2e^{2x} :: Sale un 2 por la cadena.
- Segunda y tercera :: 4e^{2x}\qquad8e^{2x} :: Cada derivada saca otro 2.
- Patrón :: 2,\ 4,\ 8\ \to\ 2^n :: $2=2^1$, $4=2^2$, $8=2^3$: el exponente es el número de derivadas.
> $f^{(n)}(x)=2^ne^{2x}$
? Halla la derivada número $10$ de $f(x)=\operatorname{sen}x$. :: El seno se repite cada cuatro derivadas. Basta saber en qué lugar del ciclo cae el 10.
- Escribe el ciclo :: \cos x,\ -\operatorname{sen}x,\ -\cos x,\ \operatorname{sen}x :: Son la primera, segunda, tercera y cuarta. En la cuarta volvemos al inicio.
- Ubica el 10 :: 10=4\cdot2+2 :: Dos vueltas completas y sobran 2.
- Elige :: f^{(10)}(x)=-\operatorname{sen}x :: Sobran 2, así que es igual a la segunda derivada.
> $f^{(10)}(x)=-\operatorname{sen}x$
? Halla la derivada $n$-ésima de $f(x)=\dfrac{1}{x+2}$. :: Con exponente negativo usamos la receta y buscamos el patrón.
- Reescribe :: (x+2)^{-1} :: El denominador sube con exponente $-1$.
- Tres derivadas :: -(x+2)^{-2},\quad2(x+2)^{-3},\quad-6(x+2)^{-4} :: Baja el exponente cada vez: $-1$, luego $(-1)(-2)=2$, luego $2(-3)=-6$.
- Signo y número :: (-1)^n\qquad n! :: Alterna menos y más. 1, 2, 6 son factoriales.
- Exponente :: (x+2)^{n+1} :: Siempre es uno más que el número de derivadas.
> $f^{(n)}(x)=\dfrac{(-1)^nn!}{(x+2)^{n+1}}$
? Halla la derivada $n$-ésima de $f(x)=\dfrac{1}{x^2-4}$. :: Así no se ve ningún patrón. El plan es partirla en dos fracciones simples.
- Factoriza abajo :: x^2-4=(x-2)(x+2) :: $4=2^2$: es una diferencia de cuadrados.
- Parte la fracción :: \frac14\left[\frac{1}{x-2}-\frac{1}{x+2}\right] :: Al restar las dos, arriba queda $(x+2)-(x-2)=4$. Por eso se multiplica por $\frac14$.
- Usa el patrón en cada una :: \frac{(-1)^nn!}{(x-2)^{n+1}}\qquad\frac{(-1)^nn!}{(x+2)^{n+1}} :: Las dos son del tipo $\frac{1}{x+a}$.
- Junta :: \frac{(-1)^nn!}{4}\left[\frac{1}{(x-2)^{n+1}}-\frac{1}{(x+2)^{n+1}}\right] :: Lo que se repite sale como factor.
> $f^{(n)}(x)=\dfrac{(-1)^nn!}{4}\left[\dfrac{1}{(x-2)^{n+1}}-\dfrac{1}{(x+2)^{n+1}}\right]$
? Halla la tercera derivada de $f(x)=xe^{2x}$. :: Es un producto derivado tres veces. Con Leibniz es corto, porque las derivadas de $x$ se acaban enseguida.
- Derivadas de $x$ :: x,\quad1,\quad0 :: Desde la segunda ya son $0$: solo quedarán dos sumandos.
- Derivadas de $e^{2x}$ :: 2e^{2x},\quad4e^{2x},\quad8e^{2x} :: Cada derivada saca otro $2$.
- Arma los dos sumandos :: x\cdot8e^{2x}+3\cdot1\cdot4e^{2x} :: Los números de adelante son $\binom30=1$ y $\binom31=3$. Las derivadas suman $3$ en cada término.
- Factoriza :: e^{2x}(8x+12) :: $3\times4=12$.
> $f^{(3)}(x)=e^{2x}(8x+12)$
@X sup R
? Halla $f''(x)$ si $f(x)=xe^x$. :: Dos veces la regla del producto.
- Primera :: e^x+xe^x=(x+1)e^x :: Factorizamos para que la siguiente sea más fácil.
- Segunda :: 1\cdot e^x+(x+1)e^x :: Otra vez producto: la derivada de $x+1$ es 1.
- Junta :: (x+2)e^x :: $1+x+1=x+2$.
> $f''(x)=(x+2)e^x$
? Halla la derivada $n$-ésima de $f(x)=\ln(1+x)$. :: Después de la primera derivada, es una potencia negativa.
- Primera :: (1+x)^{-1} :: $u'/u$ con $u=1+x$.
- Siguientes :: -(1+x)^{-2},\quad2(1+x)^{-3},\quad-6(1+x)^{-4} :: Receta de potencias.
- Patrón :: +,-,+,-\qquad1,1,2,6 :: Los números son $0!,1!,2!,3!$: van uno atrás, por eso $(n-1)!$. El signo empieza en más: $(-1)^{n-1}$.
- Exponente :: (1+x)^{n} :: Coincide con el número de derivadas.
> $f^{(n)}(x)=\dfrac{(-1)^{n-1}(n-1)!}{(1+x)^n}$
? Calcula la derivada número $20$ de $f(x)=x^2e^x$. :: Leibniz es ideal: $x^2$ se acaba en tres derivadas y $e^x$ no cambia.
- Derivadas de $x^2$ :: x^2,\quad2x,\quad2,\quad0 :: Solo quedan tres sumandos.
- Números adelante :: \binom{20}{0}=1\quad\binom{20}{1}=20\quad\binom{20}{2}=\frac{20\cdot19}{2}=190 :: Son los de la fórmula de Leibniz.
- Suma :: x^2e^x+20\cdot2x\,e^x+190\cdot2\,e^x :: Cada número por su derivada de $x^2$ y por $e^x$.
- Factoriza :: e^x(x^2+40x+380) :: $20\times2=40$ y $190\times2=380$.
> $f^{(20)}(x)=e^x(x^2+40x+380)$
? Halla la derivada $n$-ésima de $f(x)=\dfrac{1}{x(x+1)}$. :: Un producto abajo no muestra patrón. Lo partimos en dos fracciones simples.
- Parte la fracción :: \frac{1}{x(x+1)}=\frac1x-\frac{1}{x+1} :: Compruébalo: al restar sale $\frac{x+1-x}{x(x+1)}$, y arriba queda 1.
- Usa el patrón en cada una :: \frac{(-1)^nn!}{x^{n+1}}\qquad\frac{(-1)^nn!}{(x+1)^{n+1}} :: Las dos son del tipo $\frac{1}{x+a}$, con $a=0$ y $a=1$.
- Resta y factoriza :: (-1)^nn!\left[\frac{1}{x^{n+1}}-\frac{1}{(x+1)^{n+1}}\right] :: Sacamos lo común.
> $f^{(n)}(x)=(-1)^nn!\left[\dfrac{1}{x^{n+1}}-\dfrac{1}{(x+1)^{n+1}}\right]$
? ¿Para qué valores de $k$ la función $y=e^{kx}$ cumple $y''-5y'+6y=0$? :: Reemplazamos las derivadas en la ecuación. Como todo tiene $e^{kx}$, quedará una ecuación para $k$.
- Derivadas :: y'=ke^{kx}\qquad y''=k^2e^{kx} :: Cada derivada saca un factor $k$.
- Reemplaza :: k^2e^{kx}-5ke^{kx}+6e^{kx}=0 :: Cambiamos $y$, $y'$ y $y''$ por sus expresiones.
- Factoriza :: e^{kx}(k^2-5k+6)=0 :: $e^{kx}$ nunca vale 0, así que el paréntesis debe ser 0.
- Resuelve :: (k-2)(k-3)=0 :: Dos números que multiplicados dan 6 y sumados dan 5: 2 y 3.
> $k=2$ o $k=3$

@X raz E
? El lado de un cuadrado crece a $3$ cm/s. ¿Qué tan rápido crece su área cuando el lado mide $10$ cm? :: Sabemos cómo cambia el lado y buscamos cómo cambia el área. Necesitamos una ecuación que los una.
- Datos :: \frac{dl}{dt}=3\qquad l=10\qquad\frac{dA}{dt}=\ ? :: $l$ es el lado y $A$ el área.
- Ecuación :: A=l^2 :: Área del cuadrado: lado por lado.
- Deriva respecto de $t$ :: \frac{dA}{dt}=2l\cdot\frac{dl}{dt} :: $l$ cambia con el tiempo, por eso aparece $\frac{dl}{dt}$.
- Reemplaza :: 2(10)(3)=60 :: Recién ahora ponemos los números.
> El área crece a $60\text{ cm}^2/\text{s}$.
? El radio de una mancha circular crece a $2$ cm/s. ¿Qué tan rápido crece su área cuando $r=5$ cm? :: Mismo método, con el área del círculo.
- Ecuación :: A=\pi r^2 :: Une el área con el radio.
- Deriva :: \frac{dA}{dt}=2\pi r\frac{dr}{dt} :: $\pi$ es un número y se queda.
- Reemplaza :: 2\pi(5)(2)=20\pi :: $2\times5\times2=20$.
> Crece a $20\pi\text{ cm}^2/\text{s}$, unos $63\text{ cm}^2/\text{s}$.
? La base de un rectángulo crece a $2$ cm/s y su altura disminuye a $1$ cm/s. ¿Cómo cambia el área cuando la base es $6$ y la altura $4$? :: Cambian dos medidas a la vez. El área es un producto: regla del producto.
- Datos :: \frac{db}{dt}=2\qquad\frac{dh}{dt}=-1 :: La altura disminuye, así que su razón es negativa.
- Ecuación :: A=b\cdot h :: Base por altura.
- Deriva :: \frac{dA}{dt}=\frac{db}{dt}h+b\frac{dh}{dt} :: $b$ y $h$ cambian los dos.
- Reemplaza :: 2(4)+6(-1)=8-6=2 :: Gana 8 por la base y pierde 6 por la altura.
> El área crece a $2\text{ cm}^2/\text{s}$.
? Entra aire a un globo esférico a $100\text{ cm}^3/\text{s}$. ¿Qué tan rápido crece el radio cuando $r=5$ cm? :: Conocemos el cambio del volumen y buscamos el del radio. Los une la fórmula de la esfera.
- Ecuación :: V=\frac43\pi r^3 :: Volumen de una esfera.
- Deriva :: \frac{dV}{dt}=4\pi r^2\frac{dr}{dt} :: $\frac43\times3=4$ y el exponente baja a 2.
- Reemplaza :: 100=4\pi(25)\frac{dr}{dt} :: $5^2=25$.
- Despeja :: 100=100\pi\frac{dr}{dt}\Rightarrow\frac{dr}{dt}=\frac1\pi :: Dividimos entre $100\pi$.
> El radio crece a $\dfrac1\pi$ cm/s, unos $0{,}32$ cm/s.
? Una escalera de $13$ m se apoya en la pared. Su base se aleja a $2$ m/s. ¿Qué tan rápido baja la punta cuando la base está a $5$ m? :: Pared, piso y escalera forman un triángulo rectángulo: Pitágoras.
- Ecuación :: x^2+y^2=169 :: $13\times13=169$. $x$ es la base y $y$ la altura.
- Altura en ese instante :: 25+y^2=169\Rightarrow y=12 :: $169-25=144$ y la raíz de 144 es 12.
- Deriva :: 2x\frac{dx}{dt}+2y\frac{dy}{dt}=0 :: La escalera no cambia de tamaño: 169 deriva 0.
- Reemplaza :: 2(5)(2)+2(12)\frac{dy}{dt}=0 :: Datos del instante.
- Despeja :: \frac{dy}{dt}=-\frac{20}{24}=-\frac56 :: El menos indica que la altura disminuye.
> La punta baja a $\dfrac56$ m/s.
@X raz R
? La arista de un cubo crece a $0{,}5$ cm/s. ¿Qué tan rápido crece su volumen cuando mide $4$ cm? :: Unimos volumen y arista.
- Ecuación :: V=a^3 :: Volumen del cubo: arista tres veces.
- Deriva :: \frac{dV}{dt}=3a^2\frac{da}{dt} :: Baja el 3 y se multiplica por cómo cambia $a$.
- Reemplaza :: 3(16)(0{,}5)=24 :: $4^2=16$; $3\times16=48$ y la mitad es 24.
> Crece a $24\text{ cm}^3/\text{s}$.
? Un poste de luz mide $6$ m. Una persona de $2$ m se aleja a $1{,}5$ m/s. ¿Qué tan rápido crece su sombra? :: La luz forma dos triángulos con la misma forma: poste con sombra completa, y persona con su sombra. Semejanza.
- Nombra :: x=\text{distancia al poste}\qquad s=\text{sombra} :: La base del triángulo grande es $x+s$.
- Semejanza :: \frac{6}{x+s}=\frac2s :: Altura entre base es igual en ambos triángulos.
- Despeja $s$ :: 6s=2x+2s\Rightarrow s=\frac x2 :: Multiplicamos en cruz: $4s=2x$.
- Deriva :: \frac{ds}{dt}=\frac12\cdot\frac{dx}{dt}=\frac12(1{,}5)=0{,}75 :: La sombra crece a la mitad de la rapidez con que camina.
> La sombra crece a $0{,}75$ m/s.
? Una faja descarga mineral a $3\text{ m}^3/\text{min}$ y forma una pila cónica con altura igual al radio. ¿Qué tan rápido sube la altura cuando $h=3$ m? :: El volumen tiene dos variables. La condición $r=h$ permite dejar una sola.
- Ecuación :: V=\frac13\pi r^2h :: Volumen del cono.
- Una sola variable :: r=h\Rightarrow V=\frac13\pi h^3 :: Piden $h$, así que eliminamos $r$.
- Deriva :: \frac{dV}{dt}=\pi h^2\frac{dh}{dt} :: $\frac13\times3=1$.
- Reemplaza y despeja :: 3=9\pi\frac{dh}{dt}\Rightarrow\frac{dh}{dt}=\frac{1}{3\pi} :: $3^2=9$, y $\frac39=\frac13$.
> Sube a $\dfrac{1}{3\pi}$ m/min, unos $0{,}11$ m/min.
? Un auto se acerca a un cruce desde el este a $40$ km/h y otro se aleja del cruce hacia el norte a $30$ km/h. ¿Cómo cambia la distancia entre ellos cuando están a $6$ km y $8$ km del cruce? :: Las calles son perpendiculares: Pitágoras. Cuidado con el signo del que se acerca.
- Datos :: \frac{dx}{dt}=-40\qquad\frac{dy}{dt}=30 :: El primero se acerca: su distancia al cruce disminuye.
- Distancia en ese instante :: D=\sqrt{36+64}=10 :: $6^2=36$ y $8^2=64$.
- Deriva $D^2=x^2+y^2$ :: 2D\frac{dD}{dt}=2x\frac{dx}{dt}+2y\frac{dy}{dt} :: Derivar $D^2$ evita la raíz.
- Reemplaza :: 10\frac{dD}{dt}=6(-40)+8(30)=0 :: Dividimos todo entre 2. $-240+240=0$.
> En ese instante la distancia no cambia: $0$ km/h.
? Un cohete sube verticalmente a $50$ m/s. Una cámara está a $300$ m de la base. ¿Qué tan rápido gira cuando el cohete está a $400$ m? :: Piden el cambio de un ángulo. La tangente lo une con la altura.
- Ecuación :: \tan\theta=\frac{h}{300} :: Cateto opuesto entre adyacente.
- Deriva :: \sec^2\theta\cdot\frac{d\theta}{dt}=\frac{1}{300}\cdot\frac{dh}{dt} :: La tangente deriva en secante al cuadrado, por la cadena.
- Halla $\sec^2\theta$ :: \sec\theta=\frac{500}{300}=\frac53\Rightarrow\sec^2\theta=\frac{25}{9} :: La hipotenusa es $\sqrt{300^2+400^2}=500$. Secante es hipotenusa entre adyacente.
- Reemplaza y despeja :: \frac{d\theta}{dt}=\frac{50}{300}\cdot\frac{9}{25}=0{,}06 :: Dividir entre $\frac{25}{9}$ es multiplicar por $\frac{9}{25}$.
> Gira a $0{,}06$ rad/s.

@X teo E
? Comprueba el teorema de Rolle para $f(x)=x^2-6x+8$ en $[2,4]$ y halla $c$. :: Revisamos las condiciones y luego buscamos dónde la pendiente es 0.
- Sin saltos ni esquinas :: x^2-6x+8 :: Es un polinomio: siempre es continuo y derivable.
- Alturas iguales :: f(2)=4-12+8=0\qquad f(4)=16-24+8=0 :: Las dos valen 0, así que cumple.
- Pendiente cero :: 2c-6=0\Rightarrow c=3 :: Derivamos e igualamos a 0. El 3 está entre 2 y 4.
> $c=3$
? Halla el $c$ del valor medio para $f(x)=x^2+x$ en $[1,3]$. :: Buscamos dónde la pendiente exacta es igual a la pendiente promedio.
- Alturas :: f(1)=1+1=2\qquad f(3)=9+3=12 :: Reemplazamos los extremos.
- Pendiente promedio :: \frac{12-2}{3-1}=\frac{10}{2}=5 :: Lo que sube entre lo que avanza.
- Iguala la derivada :: 2c+1=5\Rightarrow c=2 :: $f'(x)=2x+1$. El 2 está entre 1 y 3: sirve.
> $c=2$
? Calcula $\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$. :: Primero reemplazamos para ver qué forma sale.
- Reemplaza :: \frac{9-9}{3-3}=\frac00 :: Es indeterminada y se permite L'Hospital.
- Deriva arriba y abajo :: \frac{2x}{1} :: Cada uno por su lado: no es la regla del cociente.
- Reemplaza otra vez :: \frac{2\cdot3}{1}=6 :: Salió un número: terminamos.
> El límite es $6$.
? Calcula $\displaystyle\lim_{x\to0}\frac{\operatorname{sen}x}{x}$. :: Es uno de los límites más usados del curso.
- Reemplaza :: \frac{\operatorname{sen}0}{0}=\frac00 :: El seno de 0 es 0.
- Deriva arriba y abajo :: \frac{\cos x}{1} :: Derivada del seno y derivada de $x$.
- Reemplaza :: \cos0=1 :: Sin girar, el punto está a la derecha en 1.
> El límite es $1$. Conviene memorizarlo.
? Calcula $\displaystyle\lim_{x\to\infty}\frac{\ln x}{x}$. :: Ambos crecen sin fin. Queremos saber cuál crece más rápido.
- Forma :: \frac\infty\infty :: También permite L'Hospital.
- Deriva arriba y abajo :: \frac{1/x}{1}=\frac1x :: Derivada del logaritmo entre 1.
- Mira qué pasa :: \frac1x\to0 :: Uno dividido entre un número enorme es casi 0.
> El límite es $0$: $x$ crece mucho más rápido que $\ln x$.
? Calcula $\displaystyle\lim_{x\to0^+}\sqrt x\,\ln x$. :: Primero vemos la forma. Si no es una fracción, hay que convertirla antes de usar L'Hospital.
- Mira la forma :: 0\cdot(-\infty) :: La raíz se hace $0$ y el logaritmo baja sin fin. L'Hospital no acepta productos.
- Conviértela en fracción :: \frac{\ln x}{x^{-1/2}} :: Multiplicar por $\sqrt x$ es dividir entre $x^{-1/2}$. Ahora la forma es $\frac{-\infty}{\infty}$.
- Deriva arriba y abajo :: \frac{\frac1x}{-\frac12x^{-3/2}} :: Cada uno por su lado.
- Simplifica :: -2x^{-1+3/2}=-2\sqrt x :: Al dividir potencias se restan exponentes: $-1-(-\frac32)=\frac12$.
- Toma el límite :: -2\cdot0=0 :: Con $x$ casi cero, la raíz también lo es.
> El límite es $0$.
@X teo R
? Calcula $\displaystyle\lim_{x\to0}\frac{e^{3x}-1}{2x}$. :: Vemos la forma y aplicamos L'Hospital.
- Forma :: \frac{e^0-1}{0}=\frac00 :: $e^0=1$, y $1-1=0$.
- Deriva arriba y abajo :: \frac{3e^{3x}}{2} :: El 3 sale por la cadena.
- Reemplaza :: \frac{3\cdot1}{2}=\frac32 :: Otra vez $e^0=1$.
> El límite es $\dfrac32$.
? Calcula $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$. :: Puede hacer falta usar la regla dos veces.
- Forma :: \frac{1-1}{0}=\frac00 :: $\cos0=1$.
- Primera vez :: \frac{\operatorname{sen}x}{2x} :: Menos por menos: $-\cos x$ deriva en $\operatorname{sen}x$.
- Revisa la forma :: \frac{0}{0} :: Sigue indeterminada, por eso se repite.
- Segunda vez :: \frac{\cos x}{2}\to\frac12 :: Ya no es indeterminada: paramos.
> El límite es $\dfrac12$.
? Calcula $\displaystyle\lim_{x\to0^+}x^x$. :: Sale $0^0$, que no se sabe. Como la variable está en el exponente, usamos $e$ y $\ln$.
- Reescribe :: x^x=e^{x\ln x} :: Todo número positivo es $e$ elevado a su logaritmo. Así basta estudiar el exponente.
- Exponente como fracción :: x\ln x=\frac{\ln x}{1/x} :: Era $0\cdot\infty$; ahora es $\frac\infty\infty$.
- L'Hospital :: \frac{1/x}{-1/x^2}=-x\to0 :: Dividir entre $-\frac{1}{x^2}$ es multiplicar por $-x^2$.
- Regresa a la exponencial :: e^0=1 :: Lo que hallamos era solo el exponente.
> El límite es $1$.
? Prueba que $|\operatorname{sen}a-\operatorname{sen}b|\le|a-b|$. :: Compara una diferencia de alturas con una diferencia de posiciones. Eso es justo el teorema del valor medio.
- Elige la función :: f(x)=\operatorname{sen}x :: Es continua y derivable siempre, así que cumple las condiciones. Si $a=b$ es inmediato.
- Aplica el teorema :: \operatorname{sen}a-\operatorname{sen}b=\cos c\cdot(a-b) :: Es $f(a)-f(b)=f'(c)(a-b)$, con $c$ entre ambos.
- Valor absoluto :: |\operatorname{sen}a-\operatorname{sen}b|=|\cos c|\,|a-b| :: El valor absoluto de un producto es el producto de los valores absolutos.
- Usa que el coseno es pequeño :: |\cos c|\le1 :: El coseno siempre está entre $-1$ y $1$. Multiplicar por algo menor o igual que 1 no agranda.
> Queda demostrado: $|\operatorname{sen}a-\operatorname{sen}b|\le|a-b|$
? Prueba que $x^3+x-1=0$ tiene exactamente una raíz real. :: "Exactamente una" son dos pruebas: que hay por lo menos una y que no hay más.
- Hay por lo menos una :: f(0)=-1\qquad f(1)=1+1-1=1 :: Pasa de abajo a arriba del eje sin saltos: tiene que cruzarlo.
- Mira la pendiente :: f'(x)=3x^2+1 :: Un cuadrado nunca es negativo, así que esto siempre es 1 o más.
- No hay más de una :: f'(c)=0\ \text{es imposible} :: Si hubiera dos raíces, Rolle exigiría una pendiente 0 entre ellas. No existe.
> Tiene exactamente una raíz real, y está entre $0$ y $1$.

@X ext E
? ¿Dónde crece y dónde decrece $f(x)=x^2-6x+5$? :: El signo de la derivada dice si sube o baja.
- Deriva :: f'(x)=2x-6 :: Es la pendiente en cada punto.
- Punto crítico :: 2x-6=0\Rightarrow x=3 :: Solo ahí puede cambiar de bajar a subir.
- Prueba a la izquierda :: f'(0)=-6 :: Negativo: antes de 3 baja.
- Prueba a la derecha :: f'(4)=8-6=2 :: Positivo: después de 3 sube.
- Altura del valle :: f(3)=9-18+5=-4 :: Baja y luego sube: es un mínimo.
> Decrece antes de $3$, crece después de $3$. Mínimo en $(3;-4)$.
? Halla los extremos relativos de $f(x)=x^3-12x$. :: Buscamos dónde la pendiente es 0 y cómo cambia el signo.
- Críticos :: 3x^2-12=0\Rightarrow x^2=4\Rightarrow x=\pm2 :: Hay dos números cuyo cuadrado es 4.
- Signos :: f'(-3)=15\qquad f'(0)=-12\qquad f'(3)=15 :: Un número de prueba en cada tramo: sube, baja, sube.
- Alturas :: f(-2)=-8+24=16\qquad f(2)=8-24=-16 :: Reemplazamos en la función original.
> Máximo relativo en $(-2;16)$ y mínimo relativo en $(2;-16)$
? Halla el punto de inflexión de $f(x)=x^3-6x^2$. :: La inflexión es donde cambia la forma: de paraguas a taza o al revés. Lo dice la segunda derivada.
- Deriva dos veces :: f'=3x^2-12x\qquad f''=6x-12 :: Necesitamos $f''$.
- Iguala a 0 :: 6x-12=0\Rightarrow x=2 :: Posible lugar del cambio.
- Comprueba el cambio :: f''(0)=-12\qquad f''(3)=6 :: Antes negativo (paraguas), después positivo (taza). Sí cambia.
- Altura :: f(2)=8-24=-16 :: $2^3=8$ y $6\times4=24$.
> Punto de inflexión: $(2;-16)$
? Halla el máximo y mínimo absolutos de $f(x)=x^2-4x$ en $[0,5]$. :: En un tramo solo hay que comparar los críticos de adentro y los dos extremos.
- Crítico :: 2x-4=0\Rightarrow x=2 :: Está dentro del tramo.
- Alturas :: f(0)=0\quad f(2)=4-8=-4\quad f(5)=25-20=5 :: Los tres candidatos.
- Compara :: -4<0<5 :: El menor es el mínimo y el mayor es el máximo.
> Máximo $5$ (en $x=5$) y mínimo $-4$ (en $x=2$)
? Dos números suman $20$. ¿Cuál es el mayor producto posible? :: Queremos la cima de una función. Primero hay que escribirla con una sola letra.
- Nombra :: x\quad\text{y}\quad20-x :: Si uno es $x$, el otro es lo que falta para 20.
- Función :: P=x(20-x)=20x-x^2 :: El producto que queremos agrandar.
- Deriva e iguala a 0 :: 20-2x=0\Rightarrow x=10 :: En la cima la pendiente es 0.
- Comprueba :: P''=-2<0 :: Paraguas: es un máximo.
- Responde :: 10\times10=100 :: Piden el producto, no los números.
> El mayor producto es $100$.
@X ext R
? Halla los extremos relativos de $f(x)=x^4-2x^2$. :: Críticos y criterio de la segunda derivada.
- Deriva y factoriza :: 4x^3-4x=4x(x-1)(x+1) :: Factorizado se ven los ceros: cada factor da uno.
- Críticos :: x=0,\quad x=1,\quad x=-1 :: Un producto es 0 si algún factor es 0.
- Segunda derivada :: f''=12x^2-4 :: Para saber si es cima o valle.
- Evalúa :: f''(0)=-4\qquad f''(\pm1)=8 :: Negativo: cima. Positivo: valle.
- Alturas :: f(0)=0\qquad f(\pm1)=1-2=-1 :: Reemplazamos en $f$.
> Máximo relativo $(0;0)$; mínimos relativos $(1;-1)$ y $(-1;-1)$
? Halla el máximo y la inflexión de $f(x)=xe^{-x}$. :: Primera derivada para el máximo y segunda para la inflexión.
- Primera :: e^{-x}-xe^{-x}=(1-x)e^{-x} :: Producto; la derivada de $e^{-x}$ es $-e^{-x}$.
- Máximo :: 1-x=0\Rightarrow x=1 :: $e^{-x}$ nunca es 0. Antes de 1 sube y después baja.
- Segunda :: -e^{-x}-(1-x)e^{-x}=(x-2)e^{-x} :: Otra vez producto. Juntamos: $-1-1+x=x-2$.
- Inflexión :: x-2=0\Rightarrow x=2 :: Antes de 2 es negativa y después positiva: cambia.
- Alturas :: f(1)=\frac1e\qquad f(2)=\frac{2}{e^2} :: $e^{-1}=\frac1e$.
> Máximo en $\left(1;\dfrac1e\right)$ e inflexión en $\left(2;\dfrac{2}{e^2}\right)$
? Con $200$ m de malla se cerca un terreno rectangular junto a un río, que no lleva malla. ¿Cuál es el área máxima? :: Hay que escribir el área con una sola letra. La malla disponible da la relación.
- Medidas :: x,\quad x,\quad200-2x :: Dos lados salen del río y uno va al frente.
- Área :: A=x(200-2x)=200x-2x^2 :: Largo por ancho.
- Deriva e iguala a 0 :: 200-4x=0\Rightarrow x=50 :: En la cima la pendiente es 0. $A''=-4$: es máximo.
- Responde :: 50\times(200-100)=50\times100 :: Piden el área.
> $5000\text{ m}^2$
? Halla el menor valor de $f(x)=x+\dfrac4x$ para $x>0$. :: Si $x$ es muy pequeño o muy grande la suma es enorme. En medio hay un valle.
- Deriva :: 1-\frac{4}{x^2} :: La derivada de $\frac4x$ es $-\frac{4}{x^2}$.
- Iguala a 0 :: x^2=4\Rightarrow x=2 :: Descartamos $-2$ porque piden $x>0$.
- Comprueba :: f''(x)=\frac{8}{x^3}>0 :: Con $x$ positivo siempre es positiva: taza, es mínimo.
- Valor :: 2+\frac42=4 :: Piden el valor de la función.
> El menor valor es $4$.
? Una caja sin tapa, de base cuadrada, debe contener $32\text{ cm}^3$. ¿Qué medidas usan menos material? :: Minimizamos la superficie. Hay dos letras, base y altura; el volumen fijo permite eliminar una.
- Superficie :: S=x^2+4xh :: La base mide $x\cdot x$ y hay cuatro caras de $x\cdot h$. No hay tapa.
- Usa el volumen :: x^2h=32\Rightarrow h=\frac{32}{x^2} :: Despejamos $h$ para que quede solo $x$.
- Una sola variable :: S=x^2+\frac{128}{x} :: $4x\cdot\frac{32}{x^2}=\frac{128}{x}$.
- Deriva e iguala a 0 :: 2x-\frac{128}{x^2}=0\Rightarrow x^3=64 :: Multiplicamos por $x^2$ y dividimos entre 2.
- Resuelve :: x=4\qquad h=\frac{32}{16}=2 :: $4\times4\times4=64$. Además $S''>0$: es mínimo.
> Base de $4$ cm por $4$ cm y altura de $2$ cm
`;

/* a qué idea de la teoría pertenece cada ejemplo, en orden */
window.ET = {
  def: 'base base def def def disf lat cont', reg: 'pot pot pot prod coc simp', trig: 'tri tri tri tri iden', cad: 'cad cad cad cad capas cadf',
  exp: 'expo expo log expo log dlog', inv: 'arc arc arc finv finv finv2', imp: 'impl impl impl impl para impl2', tan: 'rtan rtan rtan rtan rtan rext rang',
  sup: 'dsup dsup dsup dsup dsup dfrac leib', raz: 'rmet rgeo rmet rgeo rmet', teo: 'rol tvm lh lh lh lhi', ext: 'cre cre conc abso opt'
};

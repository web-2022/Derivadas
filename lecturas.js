/* Cómo se lee en voz alta cada fórmula para memorizar.
   tema.número  frase | frase | frase     cada | es una pausa */
window.VOZ = String.raw`
base.1 pendiente es igual a | ye dos menos ye uno | entre | equis dos menos equis uno
base.2 efe de equis | es igual a | eme por equis | más be
def.1 efe prima de a | es igual al límite | cuando hache tiende a cero | de efe de a más hache | menos efe de a | todo entre hache
def.2 efe prima de a | es igual al límite | cuando equis tiende a a | de efe de equis | menos efe de a | todo entre equis menos a
def.3 efe prima de equis | es igual a ye prima | es igual a la derivada de ye | respecto de equis
disf.1 el límite | cuando hache tiende a cero | de efe de a más eme hache | menos efe de a más ene hache | todo entre hache | es igual a | eme menos ene | por efe prima de a
lat.1 efe prima de a existe | solo si | la derivada por la izquierda en a | es igual a | la derivada por la derecha en a
cont.1 si una función es derivable | entonces es continua | al revés | no siempre se cumple
pot.1 la derivada de equis elevado a la ene | es igual a | ene | por equis elevado a la ene menos uno
pot.2 la derivada de la raíz cuadrada de equis | es igual a uno | entre dos veces la raíz cuadrada de equis | y la derivada de uno entre equis | es igual a menos uno | entre equis al cuadrado
prod.1 la derivada de efe por ge | es igual a | efe prima por ge | más efe por ge prima
coc.1 la derivada de efe entre ge | es igual a | efe prima por ge | menos efe por ge prima | todo entre ge al cuadrado
simp.1 a al cuadrado | menos be al cuadrado | es igual a | a menos be | por a más be
simp.2 a al cubo | menos be al cubo | es igual a | a menos be | por | a al cuadrado | más a por be | más be al cuadrado
tri.1 la derivada del seno de equis | es igual al coseno de equis | y la derivada del coseno de equis | es igual a menos seno de equis
tri.2 la derivada de la tangente de equis | es igual a secante al cuadrado de equis | y la derivada de la cotangente de equis | es igual a menos cosecante al cuadrado de equis
tri.3 la derivada de la secante de equis | es igual a secante de equis | por tangente de equis | y la derivada de la cosecante de equis | es igual a menos cosecante de equis | por cotangente de equis
iden.1 seno al cuadrado de equis | más coseno al cuadrado de equis | es igual a uno | y uno más tangente al cuadrado de equis | es igual a secante al cuadrado de equis
iden.2 seno de dos equis | es igual a dos | por seno de equis | por coseno de equis | y coseno de dos equis | es igual a coseno al cuadrado de equis | menos seno al cuadrado de equis
cad.1 la derivada de efe de ge de equis | es igual a | efe prima | evaluada en ge de equis | por ge prima de equis
cad.2 la derivada de u elevado a la ene | es igual a ene | por u elevado a la ene menos uno | por u prima | y la derivada de la raíz cuadrada de u | es igual a u prima | entre dos veces la raíz cuadrada de u
capas.1 seno a la ene de u | es igual a | seno de u | todo elevado a la ene
cadf.1 la derivada de efe de ka equis | es igual a | ka | por efe prima de ka equis
expo.1 la derivada de e elevado a la u | es igual a | e elevado a la u | por u prima
expo.2 la derivada de a elevado a la u | es igual a | a elevado a la u | por logaritmo natural de a | por u prima
log.1 la derivada del logaritmo natural de u | es igual a | u prima | entre u
log.2 logaritmo natural de a por be | es igual a | logaritmo natural de a | más logaritmo natural de be | logaritmo natural de a entre be | es igual a | logaritmo natural de a | menos logaritmo natural de be | logaritmo natural de a elevado a la erre | es igual a erre | por logaritmo natural de a
dlog.1 pasos | primero | aplica logaritmo natural | segundo | baja el exponente | tercero | deriva | cuarto | multiplica por ye
arc.1 la derivada del arcotangente de u | es igual a u prima | entre | uno más u al cuadrado
arc.2 la derivada del arcoseno de u | es igual a u prima | entre la raíz cuadrada | de uno menos u al cuadrado | y la derivada del arcocoseno de u | es igual a menos u prima | entre la raíz cuadrada | de uno menos u al cuadrado
finv.1 la derivada de la inversa de efe | evaluada en be | es igual a uno | entre efe prima de a | donde efe de a es igual a be
finv2.1 la segunda derivada de la inversa de efe | evaluada en be | es igual a menos | efe segunda de a | entre | efe prima de a | todo al cubo
impl.1 la derivada de ye elevado a la ene | es igual a ene | por ye elevado a la ene menos uno | por ye prima | y la derivada de equis por ye | es igual a ye | más equis por ye prima
impl2.1 la derivada de ye por ye prima | es igual a | ye prima al cuadrado | más ye por ye segunda
para.1 la derivada de ye respecto de equis | es igual a | ye prima de te | entre equis prima de te
para.2 la segunda derivada de ye respecto de equis | es igual a | la derivada respecto de te | de la primera derivada | todo entre equis prima de te
rtan.1 ye menos efe de a | es igual a | efe prima de a | por equis menos a
rtan.2 la pendiente de la normal | es igual a menos uno | entre efe prima de a
rext.1 si el punto está fuera de la curva | llama a al punto de contacto | y exige que la tangente | pase por el punto dado
rang.1 tangente de teta | es igual al valor absoluto de | eme uno menos eme dos | entre | uno más eme uno por eme dos
dsup.1 la derivada enésima | de uno entre equis más a | es igual a | menos uno elevado a la ene | por ene factorial | todo entre equis más a | elevado a la ene más uno
dsup.2 la derivada enésima de e elevado a la a equis | es igual a | a elevado a la ene | por e elevado a la a equis | y la derivada enésima del seno de a equis | es igual a | a elevado a la ene | por seno de | a equis más ene pi medios
dfrac.1 uno entre | equis menos a | por equis menos be | es igual a | uno entre a menos be | por | uno entre equis menos a | menos uno entre equis menos be
leib.1 la derivada enésima de efe por ge | es igual a la suma | desde ka igual a cero | hasta ene | de las combinaciones de ene en ka | por la derivada ka de efe | por la derivada ene menos ka de ge
rmet.1 primero | dibuja | segundo | anota los datos | tercero | escribe la ecuación | cuarto | deriva respecto del tiempo | quinto | reemplaza los números
rgeo.1 el volumen de la esfera | es igual a cuatro tercios | de pi por erre al cubo | el volumen del cono | es igual a un tercio | de pi por erre al cuadrado | por hache | y el volumen del cilindro | es igual a pi | por erre al cuadrado | por hache
rgeo.2 teorema de Pitágoras | equis al cuadrado | más ye al cuadrado | es igual a ele al cuadrado
rol.1 teorema de Rol | si efe es continua en el intervalo cerrado de a hasta be | derivable en el intervalo abierto | y efe de a es igual a efe de be | entonces existe un valor ce | donde efe prima de ce es igual a cero
tvm.1 efe prima de ce | es igual a | efe de be | menos efe de a | entre | be menos a
lh.1 si sale cero entre cero | o infinito entre infinito | el límite de efe entre ge | es igual al límite de efe prima | entre ge prima
lhi.1 en la forma uno elevado a infinito | el límite de efe elevado a la ge | es igual a e | elevado al límite de ge | por efe menos uno
cre.1 si efe prima es mayor que cero | la función crece | si efe prima es menor que cero | la función decrece | si efe prima cambia de más a menos | hay un máximo | y si cambia de menos a más | hay un mínimo
conc.1 si efe segunda es mayor que cero | la curva es una taza | y hay un mínimo | si efe segunda es menor que cero | la curva es un paraguas | y hay un máximo
abso.1 en el intervalo cerrado de a hasta be | evalúa efe en los puntos críticos de adentro | también en a | y en be | y compara los resultados
opt.1 pasos | primero | dibuja | segundo | escribe la función a optimizar | tercero | déjala con una sola variable | cuarto | deriva e iguala a cero | quinto | comprueba y responde
`;

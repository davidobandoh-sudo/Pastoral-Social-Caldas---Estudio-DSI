/* COPPAS · ruta Servir juntos — reescrita en clave Ver, Discernir, Actuar, Revisar y Celebrar */
const COPID={
que:"El Comité Parroquial de Pastoral Social: el grupo que hace que la caridad de la parroquia tenga ojos, método y continuidad. Mira lo que pasa en el barrio o la vereda, lo lee con el Evangelio y responde con algo que la comunidad pueda sostener.",
por:"Un grupo de ayudas pregunta «¿qué damos?»; el COPPAS pregunta primero «¿qué está pasando aquí y por qué?». Por eso la acción llega en el paso cinco: no es demora, es respeto.",
es:["Un grupo estable de la parroquia, no una comisión que se arma para una actividad.","Un lugar donde se decide con la comunidad, no sobre la comunidad.","Una escuela: se aprende sirviendo y se sirve aprendiendo."],
noes:["No es la bodega de la parroquia ni el grupo que empaca mercados.","No es un grupo que resuelve solo: articula con quien sí tiene la competencia.","No es un comité de emergencias. Atiende urgencias, pero no vive de ellas."],
como:"Cada paso es una reunión de hora y media a dos horas, cada semana o cada quince días. Al final de cada uno queda una ficha escrita; juntas forman el plan del COPPAS. Todo el material está aquí.",
nota:"Esta sección se apoya en la cartilla «Servir juntos» y en el Manual de Formación COPPAS de la Pastoral Social, Cáritas Diocesana de Caldas."
};
const COPMOM=[
["Ver","Mirar la realidad tal como es, no como la suponemos.","map","#2f7d5b",[1,2]],
["Discernir","Leer lo que vimos con el Evangelio y la Doctrina Social.","book","#3f6ea8",[3,4]],
["Actuar","Decidir y hacer algo concreto que podamos sostener.","tools","#b4702a",[5,6,7]],
["Revisar y celebrar","Volver sobre lo hecho y dar gracias.","heart","#8a4a7d",[8]]
];
/* paso: [n, momento, título, en una frase, qué hacemos[], lo que debe quedar, {cita,texto,puente}, pasos[[min,texto]], ejemplo, cuidado, ficha, duración] */
const COPPASOS=[
[1,0,"Mirar nuestro territorio",
"Antes de ayudar, escribir juntos qué sabemos de verdad del barrio o la vereda, y separar lo que sabemos de lo que apenas suponemos.",
["Hacemos una lista de lo que vemos cada día: quién vive aquí, de qué vive la gente, qué le duele y qué le alegra.","Al frente de cada cosa escribimos si es un dato (lo vimos, lo contamos, está en un papel) o una suposición (nos parece, dicen que).","Anotamos también lo que la comunidad ya tiene: juntas de acción comunal, grupos de madres, la escuela, el puesto de salud, el tendero que fía, la señora que cuida niños ajenos.","Si se puede, damos un recorrido de una hora por el sector y anotamos lo que vemos, sin cámara y sin señalar casas."],
"Una hoja con tres columnas: «lo que sabemos», «lo que suponemos» y «lo que nos falta averiguar». Y una lista de lo bueno que ya existe aquí.",
["Éxodo 3,7-10","Dios le dice a Moisés que ha visto la aflicción de su pueblo, que ha oído su clamor y que conoce sus sufrimientos. Primero ve, luego oye, luego conoce; y solo entonces envía.","Dios no actúa a ciegas, y nosotros tampoco deberíamos. Mirar bien ya es parte de servir."],
[[10,"Oración inicial y lectura de Éxodo 3,7-10."],[25,"Cada quien dice en voz alta tres cosas que ve en el territorio. Alguien las anota todas sin discutirlas."],[20,"Juntos marcamos cuáles son datos y cuáles suposiciones."],[20,"Hacemos la lista de lo que la comunidad ya tiene."],[15,"Escribimos qué nos falta averiguar y quién lo averigua."],[10,"Cerramos con una oración por el barrio y sus nombres."]],
"Un comité empezó diciendo «aquí lo que hay es mucha pobreza». Al separar datos de suposiciones quedó algo más preciso: catorce familias con adultos mayores solos, un puesto de salud que abre tres días y un camino que se vuelve intransitable en invierno. Con eso ya se podía trabajar; con «mucha pobreza», no.",
"No empiecen por la solución. Si en los primeros veinte minutos alguien ya está proponiendo una actividad, devuelvan la conversación a la pregunta: ¿qué está pasando?",
1,"Entre 1 h 30 y 2 h"],

[2,0,"Escuchar a quien todavía no hemos escuchado",
"Salir a conversar con las personas de las que hablamos pero con las que no hablamos, y traer sus palabras tal como las dijeron.",
["Miramos la lista del paso anterior y preguntamos: ¿quién no está en esta conversación? Casi siempre faltan los mismos: los que no vienen a misa, los jóvenes, los enfermos en casa, los que llegaron hace poco.","Elegimos entre cinco y ocho personas o grupos para conversar. No encuestas: conversaciones.","Vamos de a dos. Uno conversa, el otro escucha y anota lo esencial, sin nombres ni direcciones.","Usamos preguntas abiertas y dejamos que la persona termine. Al final le devolvemos lo entendido: «entonces lo que usted me dice es...», y preguntamos si es correcto."],
"Las conversaciones anotadas sin nombres, y una lista de las tres o cuatro cosas que más se repitieron, escritas con las palabras de la gente y no con las nuestras.",
["Marcos 10,46-52","Bartimeo grita a la orilla del camino. Jesús, que podía suponer perfectamente qué necesita un ciego, se detiene y le pregunta: «¿Qué quieres que haga por ti?».","La pregunta de Jesús es el método. Preguntar en vez de suponer no es perder tiempo: es reconocer que el otro sabe de su vida más que nosotros."],
[[10,"Oración inicial y lectura de Marcos 10,46-52."],[20,"¿Quién falta en nuestra conversación? Lista de personas y grupos."],[15,"Repasamos las preguntas para conversar y ensayamos una entre dos del grupo."],[20,"Nos repartimos las visitas: quién va, con quién y cuándo."],[25,"(En la siguiente reunión) Cada pareja cuenta lo que escuchó."],[10,"Escribimos lo que más se repitió."]],
"Un comité estaba seguro de que lo urgente era la comida. Al conversar con doce familias apareció otra cosa: la comida se conseguía, pero nadie sabía cómo pedir una cita médica ni qué hacer cuando la negaban. Lo urgente era el acompañamiento en los trámites.",
"Escuchar no es interrogar. Si una persona empieza a contar algo doloroso y no quiere seguir, se para ahí. Nunca se pide una historia difícil a cambio de una ayuda.",
1,"Dos reuniones: una para preparar y una para contar"],

[3,1,"Leer lo que vimos con el Evangelio y la Doctrina Social",
"Tomar dos o tres de las situaciones que aparecieron y pasarlas por la luz de la Palabra y de los principios de la Doctrina Social de la Iglesia.",
["Escogemos dos o tres situaciones concretas de lo que escuchamos.","Para cada una preguntamos: ¿qué le pasa aquí a la dignidad de la persona? ¿Quién está quedando por fuera? ¿Esto es un hecho aislado o hay algo que lo produce una y otra vez?","Buscamos el principio de la Doctrina Social que la ilumina y lo escribimos al lado. En la sección de DSI de esta misma aplicación está cada uno explicado.","Buscamos también una frase del Evangelio que nos diga algo frente a esa situación. No para adornar: para juzgar."],
"Por cada situación, tres líneas: qué pasa, qué principio la ilumina y qué nos dice el Evangelio sobre ella.",
["Lucas 4,16-21","Jesús entra en la sinagoga de Nazaret, abre el libro de Isaías, lee «me ha enviado a anunciar la buena noticia a los pobres» y dice: «hoy se cumple esta Escritura que acaban de oír».","Jesús lee la Escritura y la pone encima de la realidad de su pueblo, hoy. Eso es exactamente lo que hacemos en este paso."],
[[10,"Oración inicial y lectura de Lucas 4,16-21."],[15,"Recordamos lo que escuchamos en el paso anterior."],[35,"En grupos de tres, cada grupo toma una situación y la pasa por las preguntas."],[25,"Cada grupo comparte y el comité completa con el principio y la frase del Evangelio."],[15,"Escribimos las conclusiones en la ficha."],[10,"Oración final a partir de lo discernido."]],
"La situación era «la gente no asiste a las capacitaciones». Al mirarla con el principio de participación apareció otra lectura: las capacitaciones se hacían a las tres de la tarde, cuando casi todos trabajan. El problema no era el desinterés, era el horario, y el horario lo habíamos puesto nosotros sin preguntar.",
"Evitemos la tentación de culpar a la gente. Si la conclusión de este paso es «falta compromiso de la comunidad», casi siempre significa que todavía no hemos entendido la situación.",
2,"Entre 1 h 30 y 2 h"],

[4,1,"Elegir por dónde empezar",
"Escoger una sola prioridad entre todo lo que apareció, y poder explicar por qué esa y no otra.",
["Ponemos sobre la mesa todas las situaciones discernidas.","A cada una le damos una nota de 1 a 3 en cinco preguntas: ¿a cuánta gente afecta?, ¿podemos hacer algo real en seis meses?, ¿la comunidad quiere trabajar en esto?, ¿hay con quién aliarse?, ¿nos corresponde a nosotros o es tarea de otra instancia?","Sumamos y conversamos. El número no decide: ordena la conversación.","Elegimos una. Escribimos también lo que no vamos a hacer todavía, para no sentir que lo abandonamos."],
"Una frase que diga la prioridad elegida, y debajo, en dos renglones, por qué esa. Más la lista de lo que queda para después.",
["Marcos 1,35-38","Todos buscaban a Jesús en Cafarnaún y le decían «todos te buscan». Él responde: «vamos a otra parte, a predicar también allí, porque para eso he salido».","Jesús también tuvo que elegir, y eligió dejando cosas sin hacer. Un comité que quiere hacerlo todo termina no haciendo nada bien."],
[[10,"Oración inicial y lectura de Marcos 1,35-38."],[20,"Repasamos las situaciones discernidas."],[30,"Calificamos cada una en las cinco preguntas."],[25,"Conversamos y elegimos una. Escribimos por qué."],[15,"Hacemos la lista de lo que queda para más adelante."],[10,"Oración de entrega de la decisión."]],
"De seis situaciones, un comité eligió el acompañamiento en trámites de salud a personas mayores. No era la más grave ni la más vistosa: era la que podían sostener, la que la gente pedía y la que tenía aliado, porque en el puesto de salud había una auxiliar dispuesta a ayudar.",
"Una sola prioridad. Si salen dos, la segunda se escribe y se guarda para el siguiente ciclo. Dos prioridades al tiempo, en un comité de voluntarios, son cero prioridades.",
2,"Entre 1 h 30 y 2 h"],

[5,2,"Decidir qué tipo de respuesta vamos a dar",
"Saber que no toda respuesta es dar cosas: hay cinco maneras de servir y casi siempre hay que combinar dos.",
["Leemos juntos las cinco modalidades y buscamos un ejemplo propio de cada una.","Preguntamos: para nuestra prioridad, ¿cuál es la respuesta principal y cuál la que la acompaña?","Revisamos la trampa más común: quedarse solo en la asistencia. La asistencia es necesaria y urgente, pero sola no cambia nada.","Escribimos la modalidad elegida y qué significa en concreto para nuestro caso."],
"La modalidad principal y la secundaria, escritas, con una frase que explique qué haremos en cada una.",
["Hechos 6,1-7","La comunidad crecía y las viudas de lengua griega quedaban desatendidas en el reparto diario. Los apóstoles no improvisan ni prometen: reconocen el problema, convocan a la asamblea y organizan el servicio escogiendo a siete.","La primera comunidad descubrió que la caridad necesita organización. No bastaba con la buena intención: hubo que nombrar, repartir y rendir cuentas."],
[[10,"Oración inicial y lectura de Hechos 6,1-7."],[25,"Leemos las cinco modalidades y buscamos ejemplos de nuestra parroquia."],[25,"Decidimos cuál es la principal para nuestra prioridad y por qué."],[20,"Conversamos uno de los casos de práctica."],[20,"Escribimos la decisión en la ficha."],[10,"Oración final."]],
"Para el acompañamiento en trámites, la modalidad principal fue promoción humana: enseñar a la gente a hacer la gestión. La secundaria fue organización: dejar un grupo de tres vecinas que siguieran acompañando cuando el comité no estuviera.",
"Si la respuesta que eligen se agota el día que ustedes dejen de ir, todavía no es promoción ni organización: es asistencia con otro nombre.",
3,"Entre 1 h 30 y 2 h"],

[6,2,"Hacer el plan",
"Convertir la decisión en un plan de una página que cualquiera del comité pueda explicar en un minuto.",
["Escribimos el objetivo: qué cambio queremos, con quiénes y en cuánto tiempo.","Escribimos uno o dos resultados: un resultado describe un cambio, no una actividad. «Hicimos tres talleres» es actividad; «las personas saben pedir la cita» es resultado.","Escribimos máximo tres acciones. Cada una con responsable, con alguien que lo reemplace, con el aliado, con las fechas y con lo que necesita.","Escribimos cómo vamos a saber si está funcionando: una señal de que se hizo, una señal de que algo cambió y una señal de que la gente participó."],
"El plan en una página: objetivo, resultados, hasta tres acciones con responsable y fecha, y las tres señales.",
["Lucas 14,28-30","«¿Quién de ustedes, si quiere construir una torre, no se sienta primero a calcular los gastos, para ver si tiene con qué terminarla?». Si no, pone los cimientos, no puede acabar, y todos se burlan.","Jesús elogia al que calcula antes. Planear no es desconfiar de la Providencia: es tomarse en serio a la gente a la que le prometemos algo."],
[[10,"Oración inicial y lectura de Lucas 14,28-30."],[20,"Escribimos el objetivo entre todos, en voz alta, hasta que quepa en una frase."],[25,"Escribimos los resultados y revisamos que no sean actividades disfrazadas."],[30,"Definimos las acciones con responsable, relevo, aliado y fecha."],[15,"Acordamos las tres señales."],[10,"Oración por quienes asumen cada responsabilidad."]],
"Objetivo: que las personas mayores del sector que quieran participar sepan pedir y reclamar una cita médica antes de que termine el semestre. Resultado: diez personas hacen la gestión solas. Acción 1: verificar con el puesto de salud cuál es el procedimiento real. Acción 2: hacer una hoja con letra grande y probarla con cinco personas. Acción 3: acompañar la primera gestión de cada quien.",
"No inventen cifras, presupuestos ni compromisos de otros. Si el aliado todavía no ha dicho que sí, en el plan se escribe «por confirmar», no se escribe como un hecho.",
3,"Entre 1 h 30 y 2 h"],

[7,2,"Cuidar a las personas y cuidarnos entre nosotros",
"Acordar por escrito qué vamos a hacer siempre, qué vamos a consultar antes y qué no vamos a hacer nunca.",
["Leemos y discutimos el semáforo: verde es lo que podemos hacer con información verificada; amarillo es lo que hay que consultar antes; rojo es lo que no se hace.","Firmamos los acuerdos de cuidado. El más importante: la ayuda nunca se condiciona a una fotografía, a un testimonio ni a ir a misa.","Hacemos la lista de a quién se deriva qué: comisaría de familia, puesto de salud, personería, la Pastoral Social diocesana. Con nombres y teléfonos verificados, no de oídas.","Hablamos también de nosotros: cada cuánto nos reunimos solo para descansar y rezar, y cómo nos damos cuenta de que alguien se está agotando."],
"Los acuerdos de cuidado firmados por todos, la lista de derivación verificada y una fecha fija de descanso y oración del equipo.",
["Marcos 6,30-32","Los discípulos vuelven de su misión y le cuentan a Jesús todo lo que han hecho. Él les dice: «vengan ustedes solos a un lugar tranquilo a descansar un poco», porque era tanta la gente que iba y venía que no tenían tiempo ni de comer.","El descanso no es un premio por servir: es parte del servicio. Un comité agotado empieza a tratar a la gente como una carga."],
[[10,"Oración inicial y lectura de Marcos 6,30-32."],[25,"Trabajamos el semáforo con casos reales nuestros."],[20,"Leemos y firmamos los acuerdos de cuidado."],[25,"Armamos la lista de derivación y verificamos dos teléfonos en el momento."],[20,"Conversamos: ¿cómo estamos cada uno? ¿Quién está cargando de más?"],[10,"Oración unos por otros."]],
"Un voluntario quería cruzar una quebrada crecida para llevar un mercado. El semáforo marcaba rojo: no conocía la zona y no había ruta confirmada. Se llamó al organismo de socorro, se avisó a la familia y la ayuda llegó dos días después, pero llegó, y nadie se ahogó por un mercado.",
"Nada de nombres, direcciones ni fotografías de las personas acompañadas en grupos de WhatsApp, redes o carteleras. Ni para pedir ayuda. Ni para agradecer.",
4,"Entre 1 h 30 y 2 h"],

[8,3,"Revisar con la comunidad y celebrar",
"Volver a mirar lo hecho con las personas con quienes lo hicimos, corregir lo que haya que corregir y dar gracias.",
["Revisamos las tres señales del plan: ¿se hizo?, ¿cambió algo?, ¿la gente participó?","Nos hacemos tres preguntas en voz alta: qué funcionó, qué no, y qué cambiaríamos si volviéramos a empezar.","Le devolvemos a la comunidad lo que se hizo. No un informe: una conversación, en el lugar donde ellos están.","Celebramos: una Eucaristía, un compartir, el reconocimiento de quienes sirvieron. Y ponemos la fecha del siguiente ciclo, que empieza otra vez en el paso uno."],
"Un acta corta de media página con lo que funcionó, lo que no y lo que cambia. La fecha de la devolución a la comunidad y la fecha de la celebración.",
["Lucas 24,33-35","Los discípulos de Emaús reconocen a Jesús al partir el pan y, en esa misma hora, se levantan y vuelven a Jerusalén a contarles a los demás lo que les ha pasado en el camino.","El camino no termina en el encuentro: termina cuando se cuenta. Revisar y celebrar es volver a Jerusalén a contar lo que vimos."],
[[10,"Oración inicial y lectura de Lucas 24,33-35."],[25,"Revisamos las tres señales con los datos en la mano."],[25,"Las tres preguntas: qué funcionó, qué no, qué cambiamos."],[20,"Preparamos la devolución a la comunidad: dónde, cuándo y quién habla."],[15,"Preparamos la celebración y escribimos los nombres de quienes hay que agradecer."],[15,"Oración de acción de gracias y envío al siguiente ciclo."]],
"El comité devolvió los resultados en la reunión de la junta de acción comunal, no en el salón parroquial. Fueron doce personas más que al salón, y de ahí salieron dos vecinas nuevas para el comité.",
"Celebrar no es opcional. Un comité que nunca celebra se apaga en un año. Y la revisión se hace con la comunidad, no solo entre nosotros.",
5,"Entre 1 h 30 y 2 h"]
];
/* fichas alineadas a los pasos */
const COPFICHAS=[
["f1","Lo que vemos y lo que escuchamos","Pasos 1 y 2",[
"Lo que sabemos del territorio (datos, no suposiciones)",
"Lo que suponemos y todavía debemos averiguar",
"Lo bueno que ya existe aquí: grupos, personas, servicios",
"¿Con quiénes conversamos y a quiénes nos faltó escuchar?",
"Las tres o cuatro cosas que más se repitieron, con las palabras de la gente"]],
["f2","Lo que discernimos y lo que elegimos","Pasos 3 y 4",[
"Situación 1: qué pasa, qué principio la ilumina, qué dice el Evangelio",
"Situación 2: qué pasa, qué principio la ilumina, qué dice el Evangelio",
"Situación 3: qué pasa, qué principio la ilumina, qué dice el Evangelio",
"Nuestra prioridad, en una frase",
"Por qué elegimos esta y no otra",
"Lo que queda para el siguiente ciclo"]],
["f3","Nuestro plan","Pasos 5 y 6",[
"Modalidad principal y modalidad que la acompaña",
"Objetivo: qué cambio, con quiénes, en cuánto tiempo",
"Resultados esperados (cambios, no actividades)",
"Acción 1: qué, quién, con quién, cuándo, con qué",
"Acción 2: qué, quién, con quién, cuándo, con qué",
"Acción 3: qué, quién, con quién, cuándo, con qué",
"Las tres señales: que se hizo, que algo cambió, que la gente participó"]],
["f4","Nuestros acuerdos de cuidado","Paso 7",[
"Lo que siempre hacemos (verde)",
"Lo que consultamos antes de hacer (amarillo)",
"Lo que no hacemos nunca (rojo)",
"A quién derivamos y cómo: entidad, persona de contacto, teléfono verificado",
"Cada cuánto nos reunimos solo para descansar y rezar"]],
["f5","Revisión y celebración","Paso 8",[
"¿Se hizo lo que dijimos que haríamos?",
"¿Qué cambió de verdad para las personas?",
"¿Quién participó y quién siguió quedando por fuera?",
"Qué funcionó, qué no funcionó y qué cambiamos",
"Cuándo y dónde le devolvemos esto a la comunidad",
"Cómo y cuándo celebramos, y a quiénes agradecemos"]]
];
const COPMOD=[
["Asistencia","Responder ya a una necesidad que no puede esperar.","Un mercado, una noche de alojamiento, un pasaje para una cita médica.","Es necesaria y es evangélica, pero si se queda sola, el año entrante la necesidad será la misma."],
["Promoción humana","Que la persona pueda hacer por sí misma lo que hoy no puede.","Enseñar a hacer la gestión, acompañar el primer trámite, un oficio, la alfabetización.","Se nota cuando la persona ya no nos necesita para eso."],
["Organización","Que la comunidad sostenga la respuesta sin depender del comité.","Una red de vecinas que acompaña, un comité de la vereda, un acuerdo con la junta.","Se nota cuando sigue funcionando el mes que ustedes no pudieron ir."],
["Protección","Reconocer un riesgo, no exponerlo y llevarlo a quien tiene la competencia.","Una situación de violencia, un menor en riesgo, una emergencia por lluvias.","Aquí nuestro papel no es resolver: es detectar, acompañar y derivar bien."],
["Incidencia","Llevar lo que vimos ante quien puede cambiar la norma o el servicio.","Pedir que el puesto de salud abra cinco días, llevar el caso del camino a la alcaldía.","Se hace con evidencia y con la comunidad al frente, nunca en su nombre."]
];
const COPPRIN=[
["Dignidad de la persona","Toda persona vale por lo que es, no por lo que aporta.","Preguntarle qué necesita y qué quiere, en vez de decidir por ella. Respetar que diga que no."],
["Bien común","Las condiciones para que todos puedan desarrollarse, no la suma de intereses.","Antes de decidir, preguntar: ¿esto le sirve también a los que no están en esta reunión?"],
["Destino universal de los bienes","Los bienes de la tierra son para todos; la propiedad tiene una hipoteca social.","Lo que sobra en la parroquia no es un regalo nuestro: es algo que ya le pertenecía a quien lo necesita."],
["Subsidiariedad","Lo que puede hacer el más cercano, que no lo haga el de arriba.","Apoyar lo que la comunidad ya hace en vez de montar algo paralelo. Y pedir ayuda cuando la tarea nos queda grande."],
["Solidaridad","No es un sentimiento: es la decisión firme de empeñarse por el bien de todos.","Compartir la responsabilidad, no solo los recursos. Quedarse cuando la cámara ya se fue."],
["Participación","La gente tiene derecho a decidir sobre lo que la afecta.","Acordar desde el principio qué puede decidir la comunidad, y cumplirlo."],
["Opción preferencial por los pobres","Donde hay más necesidad, allí vamos primero.","Preguntar en cada decisión: ¿quién está quedando por fuera de esto?"],
["Cuidado de la casa común","Todo está conectado: la tierra herida y los pobres son un mismo clamor.","Mirar cómo la quebrada, la basura o el agua afectan a las mismas familias de siempre."]
];
const COPESC={
p:["¿Cómo es un día suyo aquí?","¿Qué es lo que más le preocupa de esta situación?","¿Qué cosas sí funcionan y habría que cuidar?","¿Qué le gustaría que cambiara?","¿Usted cómo quisiera participar en eso?","¿Con quién más deberíamos hablar?"],
n:"Nunca preguntas que ya traen la respuesta («¿verdad que falta compromiso?») ni preguntas que obliguen a contar algo doloroso. Si la persona se incomoda, se cambia de tema.",
o:["La pregunta dejó responder libremente, sin sugerir la respuesta.","La persona pudo terminar su idea sin que la interrumpiéramos.","Le devolvimos lo entendido y le preguntamos si era correcto.","No presionamos para que contara algo difícil.","Salimos con algo que no esperábamos oír."]
};
const COPCUID={
sem:[["Verde · se puede hacer","Orientar con información que ya verificamos, acompañar una gestión, escuchar.","ok"],
["Amarillo · consultar antes","Prometer algo que depende de otro, entrar a una zona que no conocemos, atender una situación que nos supera.","warn"],
["Rojo · no se hace","Publicar nombres, direcciones o fotos de las personas; improvisar rescates; condicionar la ayuda; prometer lo que no tenemos.","bad"]],
ac:["Escuchamos sin interrumpir y podemos estar en desacuerdo con respeto. Cualquiera puede pasar el turno.","Lo que se dice de una familia en esta reunión no sale de esta reunión.","No registramos nombres, direcciones ni fotos de las personas acompañadas. Para los ejemplos usamos casos sin nombre.","La ayuda no se condiciona a una foto, a un testimonio, a ir a misa ni a pertenecer a un grupo.","Ante una situación delicada se detiene cualquier publicación y se acude al referente de la Pastoral Social diocesana.","Si alguien del equipo está agotado, lo decimos y lo relevamos. Servir no incluye enfermarse."],
ro:["Quien modera: lee la consigna y cuida que hablen todos.","Quien registra: anota los acuerdos, sin datos sensibles.","Quien cuida el tiempo: avisa con respeto.","Quien cuida la participación: invita a quien no ha hablado, sin obligar.","Quien lleva la voz afuera: comparte lo acordado, sin hablar en nombre de la comunidad."]
};
const COPPLAN={
d:[["Objetivo","El cambio al que queremos contribuir, con quiénes y en qué plazo. Uno solo."],
["Resultado","El avance concreto que esperamos. Describe un cambio en la gente, no una actividad nuestra."],
["Acción","Lo que hacemos para lograrlo. Máximo tres, cada una con responsable, relevo, aliado, fechas y lo que necesita."],
["Señal","Lo que nos permite ver si va bien. Tres: que se hizo, que algo cambió y que la gente participó."]],
ej:"Objetivo: que las personas mayores del sector que quieran participar sepan pedir y reclamar una cita médica antes de que termine el semestre. · Resultado: al menos diez personas hacen la gestión por sí mismas. · Acción 1: verificar con el puesto de salud cuál es el procedimiento real (Marta y Jairo, antes del 15). · Acción 2: hacer una hoja con letra grande y probarla con cinco personas (Luz, con el grupo de la tercera edad, en marzo). · Acción 3: acompañar la primera gestión de cada persona (parejas del comité, todo el semestre). · Señales: la hoja existe y se probó; diez personas hicieron la gestión solas; al menos cinco personas mayores participaron en corregir la hoja.",
no:"No se inventan cifras, presupuestos ni compromisos de terceros. Si el aliado no ha confirmado, se escribe «por confirmar»."
};
const COPCASOS=[
["A","Personas mayores y acceso a servicios","En una parroquia, varias personas mayores piden alimentos. Al conversar, el comité descubre que a muchas lo que más les pesa no es la comida, sino que no logran desplazarse ni entender los trámites. Existe una red de vecinas que acompaña gestiones, pero poca gente la conoce. Una integrante propone decidir rápido y repartir mercados; otra propone escuchar primero y verificar qué servicios existen de verdad.",["¿Qué necesita respuesta hoy mismo y qué puede esperar?","¿Qué estamos suponiendo que no hemos comprobado?","¿Qué capacidades ya existen en el barrio?","¿Cómo decidimos esto con las personas y no por ellas?","¿Qué entidad tiene aquí la competencia?"],"Hay tres respuestas posibles y no se excluyen: la ayuda urgente a quien no tiene qué comer hoy, la orientación verificada sobre los servicios, y la conversación con la entidad competente sobre las barreras. Lo que no se puede es suponer que todas las personas mayores necesitan lo mismo."],
["B","Aislamiento rural en temporada de lluvias","Una vereda queda incomunicada cada invierno. Hay líderes y un grupo de WhatsApp que funciona, pero las personas sin teléfono o con movilidad reducida quedan fuera de ese canal. El comité quiere organizar una jornada; todavía no ha verificado los riesgos del camino ni ha hablado con el organismo de socorro.",["¿Qué sabemos y qué es solo una hipótesis?","¿Quién queda por fuera del canal que ya existe?","¿Qué capacidades hay en la vereda?","¿Qué información concreta necesita la entidad competente para actuar?"],"Antes de la jornada: verificar el camino, hablar con el organismo de socorro y resolver cómo se entera quien no tiene teléfono. Una jornada bien intencionada en una zona no verificada es un riesgo, no un servicio."],
["C","La actividad que excluía sin querer","Un equipo organiza encuentros de orientación y casi nadie llega. Al conversar con una red comunitaria descubre que los horarios excluyen a quienes trabajan y que varias personas no leen con facilidad. Deciden consultar horarios y probar una hoja con letra grande y lectura en voz alta. Una entidad fue identificada como posible apoyo, pero todavía no ha aceptado.",["¿Qué decisión nuestra estaba produciendo la ausencia?","¿Qué condiciones necesita la gente para poder participar?","¿Qué seguimos sin verificar?"],"La ausencia de la comunidad casi nunca es desinterés: suele ser una decisión nuestra que no consultamos. Y mientras la entidad no acepte, en el plan se escribe «por confirmar»."],
["D","Una emergencia y una decisión de cuidado","Tras lluvias fuertes llega el aviso de viviendas incomunicadas. Un voluntario quiere cruzar una zona que no conoce para entregar ayudas. Otro propone publicar nombres y fotografías de las familias para conseguir donaciones. Una de las personas afectadas pide orientación y pide expresamente que no se difunda su situación. La ruta institucional todavía no está confirmada.",["¿Qué está en rojo aquí y hay que detener ya?","¿Qué podemos hacer hoy sin exponer a nadie?","¿Qué información sí se puede compartir y cuál no?","¿Cómo verificamos un contacto competente en media hora?"],"Dos cosas se detienen de inmediato: el cruce improvisado y la publicación de nombres y fotos. Lo que sí se puede hacer: confirmar la ruta con el organismo de socorro, avisar a la entidad competente y acompañar a la persona que pidió orientación, respetando su decisión de no aparecer."]
];
const COPEVAL=["¿Para qué existe el COPPAS y en qué se diferencia de un grupo de ayudas?","¿Qué haríamos antes de proponer una respuesta a una situación nueva?","¿Cómo decidiríamos una prioridad junto con la comunidad?","¿Qué no haríamos nunca, aunque nos lo pidan?"];
const COPEVID=["Lo entendimos","Lo escribimos","Incluimos a quien faltaba","Cuidamos a las personas","Mejoramos algo del borrador"];

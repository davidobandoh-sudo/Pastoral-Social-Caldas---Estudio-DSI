/* Oración: lectio divina, rosario, vía crucis y oraciones */
const LIBROS={"Genesis":"Génesis","Exodus":"Éxodo","Leviticus":"Levítico","Numbers":"Números","Deuteronomy":"Deuteronomio","Joshua":"Josué","Judges":"Jueces","Ruth":"Rut","1 Samuel":"1 Samuel","2 Samuel":"2 Samuel","1 Kings":"1 Reyes","2 Kings":"2 Reyes","1 Chronicles":"1 Crónicas","2 Chronicles":"2 Crónicas","Ezra":"Esdras","Nehemiah":"Nehemías","Tobit":"Tobías","Judith":"Judit","Esther":"Ester","1 Maccabees":"1 Macabeos","2 Maccabees":"2 Macabeos","Job":"Job","Psalm":"Salmo","Psalms":"Salmo","Proverbs":"Proverbios","Ecclesiastes":"Eclesiastés","Song of Songs":"Cantar de los Cantares","Wisdom":"Sabiduría","Sirach":"Eclesiástico","Isaiah":"Isaías","Jeremiah":"Jeremías","Lamentations":"Lamentaciones","Baruch":"Baruc","Ezekiel":"Ezequiel","Daniel":"Daniel","Hosea":"Oseas","Joel":"Joel","Amos":"Amós","Obadiah":"Abdías","Jonah":"Jonás","Micah":"Miqueas","Nahum":"Nahúm","Habakkuk":"Habacuc","Zephaniah":"Sofonías","Haggai":"Ageo","Zechariah":"Zacarías","Malachi":"Malaquías","Matthew":"Mateo","Mark":"Marcos","Luke":"Lucas","John":"Juan","Acts":"Hechos de los Apóstoles","Romans":"Romanos","1 Corinthians":"1 Corintios","2 Corinthians":"2 Corintios","Galatians":"Gálatas","Ephesians":"Efesios","Philippians":"Filipenses","Colossians":"Colosenses","1 Thessalonians":"1 Tesalonicenses","2 Thessalonians":"2 Tesalonicenses","1 Timothy":"1 Timoteo","2 Timothy":"2 Timoteo","Titus":"Tito","Philemon":"Filemón","Hebrews":"Hebreos","James":"Santiago","1 Peter":"1 Pedro","2 Peter":"2 Pedro","1 John":"1 Juan","2 John":"2 Juan","3 John":"3 Juan","Jude":"Judas","Revelation":"Apocalipsis"};

/* Los cinco pasos, con consignas que sirven para cualquier pasaje */
const LECTIO5=[
["Leer","¿Qué dice el texto?","lectura",
"Lee el pasaje despacio, en voz alta si puedes. Al terminar, vuelve a leerlo. No busques todavía qué significa para ti: fíjate en lo que está escrito.",
["¿Quiénes aparecen y qué hace cada uno?","¿Dónde y cuándo ocurre?","¿Qué palabra o frase se repite?","¿Hay algo que te suene raro o que no entiendas?"],
"Subraya mentalmente una sola frase, la que más te detuvo."],
["Meditar","¿Qué me dice Dios a mí en el texto?","corazon",
"Quédate con esa frase. No la analices: déjala caer en tu vida de esta semana, con nombres y situaciones concretas.",
["¿Con quién del relato me identifico hoy y por qué?","¿Qué de mi vida ilumina esta frase?","¿Hay algo que me incomoda? Eso suele ser lo importante.","¿A quién de mi barrio o mi familia le hablaría este texto?"],
"Si no sientes nada, no pasa nada. La lectio no es un sentimiento: es una escucha."],
["Orar","¿Qué le respondo yo a Dios?","oracion",
"Ahora habla tú. Con tus palabras, no con formulas. Puede ser una sola frase, repetida.",
["Dale gracias por algo que te mostró el texto.","Pídele perdón por lo que te señaló.","Pídele por las personas que te vinieron a la cabeza.","Ofrécele lo que vas a hacer hoy."],
"Si no te salen palabras, reza despacio el Padrenuestro pensando en el texto."],
["Contemplar","¿Qué hago ahora: callar y quedarme?","silencio",
"Deja de hablar. Dos o tres minutos de silencio, sin pedir nada, sin pensar en nada. Solo estar.",
["Respira despacio.","Si te distraes, vuelve a la frase que subrayaste.","No midas si lo estás haciendo bien."],
"Esta parte es la que más cuesta y la que más cambia a una persona con el tiempo."],
["Actuar","¿A qué me compromete?","mano",
"La lectio no termina en el cuarto. Termina en un gesto, hoy o esta semana, pequeño y verificable.",
["Un gesto concreto: a quién llamo, a quién visito, qué dejo de hacer.","¿Qué cambia en mi manera de tratar a alguien?","Si estás en el COPPAS: ¿esto toca algo de lo que estamos discerniendo?"],
"Escríbelo. Un compromiso que no se escribe se olvida antes de la noche."]
];

const ORAC=[
["Padrenuestro","La oración que enseñó Jesús","Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre;\nvenga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo.\n\nDanos hoy nuestro pan de cada día;\nperdona nuestras ofensas,\ncomo también nosotros perdonamos\na los que nos ofenden;\nno nos dejes caer en la tentación,\ny líbranos del mal. Amén."],
["Avemaría","El saludo del ángel y de Isabel","Dios te salve, María,\nllena eres de gracia,\nel Señor es contigo.\nBendita tú eres entre todas las mujeres,\ny bendito es el fruto de tu vientre, Jesús.\n\nSanta María, Madre de Dios,\nruega por nosotros, pecadores,\nahora y en la hora de nuestra muerte. Amén."],
["Gloria","Alabanza a la Trinidad","Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén."],
["Credo de los Apóstoles","Lo que creemos, en resumen","Creo en Dios, Padre todopoderoso,\nCreador del cielo y de la tierra.\nCreo en Jesucristo, su único Hijo, nuestro Señor,\nque fue concebido por obra y gracia del Espíritu Santo,\nnació de santa María Virgen,\npadeció bajo el poder de Poncio Pilato,\nfue crucificado, muerto y sepultado,\ndescendió a los infiernos,\nal tercer día resucitó de entre los muertos,\nsubió a los cielos\ny está sentado a la derecha de Dios, Padre todopoderoso.\nDesde allí ha de venir a juzgar a vivos y muertos.\n\nCreo en el Espíritu Santo,\nla santa Iglesia católica,\nla comunión de los santos,\nel perdón de los pecados,\nla resurrección de la carne\ny la vida eterna. Amén."],
["Salve","Para pedirle a María","Dios te salve, Reina y Madre de misericordia,\nvida, dulzura y esperanza nuestra; Dios te salve.\nA ti llamamos los desterrados hijos de Eva;\na ti suspiramos, gimiendo y llorando\nen este valle de lágrimas.\n\nEa, pues, Señora abogada nuestra,\nvuelve a nosotros esos tus ojos misericordiosos;\ny después de este destierro, muéstranos a Jesús,\nfruto bendito de tu vientre.\n\nOh clemente, oh piadosa, oh dulce Virgen María.\nRuega por nosotros, Santa Madre de Dios,\npara que seamos dignos de alcanzar\nlas divinas promesas de nuestro Señor Jesucristo. Amén."],
["Ven, Espíritu Santo","Antes de una reunión o un discernimiento","Ven, Espíritu Santo,\nllena los corazones de tus fieles\ny enciende en ellos el fuego de tu amor.\nEnvía tu Espíritu y todo será creado,\ny renovarás la faz de la tierra.\n\nOh Dios, que has instruido los corazones de tus fieles\ncon la luz del Espíritu Santo:\nhaznos dóciles a tu Espíritu\npara gustar siempre el bien\ny gozar de su consuelo.\nPor Jesucristo nuestro Señor. Amén."],
["Ángelus","A las seis, al mediodía y a las seis de la tarde","El ángel del Señor anunció a María.\n— Y concibió por obra del Espíritu Santo.\n\nDios te salve, María…\n\nHe aquí la esclava del Señor.\n— Hágase en mí según tu palabra.\n\nDios te salve, María…\n\nY el Verbo de Dios se hizo carne.\n— Y habitó entre nosotros.\n\nDios te salve, María…\n\nRuega por nosotros, Santa Madre de Dios.\n— Para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.\n\nDerrama, Señor, tu gracia sobre nosotros,\nque por el anuncio del ángel hemos conocido\nla encarnación de tu Hijo:\nllévanos por su pasión y su cruz\na la gloria de la resurrección.\nPor Jesucristo nuestro Señor. Amén."],
["Acto de contrición","Antes de confesarse o al terminar el día","Señor mío Jesucristo,\nDios y hombre verdadero,\nme pesa de todo corazón\nhaber pecado contra ti.\n\nPropongo firmemente\nno volver a pecar,\nconfesarme y cumplir\nla penitencia que me sea impuesta.\n\nConfío en tu misericordia infinita\nque me alcanzará el perdón\nde mis pecados. Amén."],
["Oración de la mañana","Para empezar el día","Señor, al comenzar este día\nte ofrezco lo que soy y lo que tengo:\nmi trabajo, mis fuerzas, mi tiempo.\n\nQue mis manos sirvan,\nque mis palabras no hieran,\nque mis ojos vean a quien nadie mira.\n\nNo me dejes pasar de largo. Amén."],
["Oración de la noche","Antes de dormir","Gracias, Señor, por este día.\nPor lo que salió bien y por lo que no.\n\nPerdona lo que hice mal\ny lo que pude hacer y no hice.\n\nCuida esta noche a los que duermen solos,\na los que duermen con miedo\ny a los que no tienen dónde dormir.\n\nEn tus manos me pongo. Amén."],
["Oración del joven líder social","Para antes de salir a servir","Señor Jesús, Buen Samaritano,\nque no pasaste de largo\ncuando el camino te puso delante un herido:\n\ndame tus ojos para ver lo que otros no ven,\ntus pies para acercarme,\ntus manos para curar sin herir,\ny tu paciencia para quedarme\ncuando lo urgente ya haya pasado.\n\nQue no busque aplausos ni fotografías,\nque no decida sin preguntar,\nque no me acostumbre al dolor de nadie.\n\nHazme joven de una Iglesia samaritana\nque cuida, sirve y transforma. Amén."]
];

/* Rosario: cómo se reza y los veinte misterios, cada uno con su meditación propia */
const ROSCOMO=[
"Por la señal de la Santa Cruz.",
"El Credo de los Apóstoles.",
"Un Padrenuestro y tres Avemarías, por el aumento de la fe, la esperanza y la caridad.",
"Para cada misterio: se anuncia, se lee la frase del Evangelio, se reza un Padrenuestro, diez Avemarías y un Gloria.",
"Al final, la Salve y la oración por las intenciones del Papa."
];
const ROSDIAS={0:"Gloriosos",1:"Gozosos",2:"Dolorosos",3:"Gloriosos",4:"Luminosos",5:"Dolorosos",6:"Gozosos"};
const ROSARIO=[
["Gozosos","Lunes y sábado","La alegría de un Dios que se hace pequeño","amanecer",[
["La Anunciación","Lucas 1,26-38","Una muchacha de un pueblo sin importancia recibe la noticia más grande de la historia y responde sin garantías de nada. Dios no empieza por el palacio ni por el templo: empieza por Nazaret, y pide permiso antes de entrar. El plan de Dios depende del sí de una adolescente pobre.","Pedimos la valentía de decir sí sin tenerlo todo resuelto."],
["La Visitación","Lucas 1,39-45","María acaba de recibir una noticia que le cambia la vida y lo primero que hace es irse de prisa a la montaña a cuidar a una prima anciana y embarazada. Se queda tres meses, es decir, hasta el parto. El primer gesto de quien recibe a Dios no es encerrarse a saborearlo: es ponerse en camino hacia otro.","Pedimos salir de prisa hacia quien nos necesita, y quedarnos el tiempo que haga falta."],
["El Nacimiento de Jesús","Lucas 2,1-7","Iban de viaje por una orden del imperio, no por gusto, y al llegar no había lugar para ellos. Dios nace lejos de casa, en un establo prestado, con la condición de un desplazado. Lo primero que conoce de este mundo es una puerta cerrada.","Pedimos por las familias que hoy duermen donde pueden y no donde quieren."],
["La Presentación","Lucas 2,22-35","La ley pedía un cordero, pero permitía dos tórtolas a quien no podía pagarlo, y eso fue lo que llevaron. El evangelio deja constancia de que la familia de Jesús era de las que pagaban la tarifa de los pobres. Dios se dejó presentar con una ofrenda de segunda y no le pareció poco.","Pedimos no despreciar nunca lo poco que alguien puede dar."],
["Jesús perdido y hallado en el templo","Lucas 2,41-52","Tres días de angustia buscando a un hijo, y al encontrarlo una respuesta que no entienden. El evangelio dice que no comprendieron lo que les dijo, y que María lo guardaba todo en su corazón. Hasta en la Sagrada Familia hubo preguntas que quedaron sin resolver.","Pedimos paciencia con los jóvenes cuando no entendemos lo que buscan."]]],
["Luminosos","Jueves","La vida pública: lo que Jesús hizo y enseñó","luz",[
["El Bautismo en el Jordán","Mateo 3,13-17","Jesús hace fila entre los pecadores, en un lugar que no le corresponde, y Juan intenta impedírselo. Antes de decir una sola palabra en público, se pone del lado de los demás. El cielo se abre justo ahí, cuando está metido en el agua con todo el mundo.","Pedimos ponernos en la fila y no al frente."],
["Las bodas de Caná","Juan 2,1-11","A una familia se le acabó el vino en plena fiesta, que en esa cultura era una vergüenza pública difícil de olvidar. María se da cuenta antes de que nadie diga nada y lo dice sin dramatizar: no tienen vino. La primera señal de Jesús no resuelve una tragedia, resuelve una humillación.","Pedimos ojos que se den cuenta a tiempo de lo que falta."],
["El anuncio del Reino","Marcos 1,14-15","Se cumplió el plazo, está cerca el Reino, conviértanse y crean. El Reino no es un lugar al que se va después de morir: es una manera de vivir que empieza a cambiar las cosas aquí, en las relaciones concretas. Convertirse es cambiar de dirección, no solo de sentimientos.","Pedimos anunciar con la vida antes que con la boca."],
["La Transfiguración","Lucas 9,28-36","Tres discípulos ven por un momento quién es de verdad, y quieren quedarse ahí montando carpas. No se les concede: bajan de la montaña y abajo los espera un muchacho enfermo. Hay instantes que sostienen años de camino oscuro, pero son para el camino, no para quedarse.","Pedimos guardar memoria de lo que ya hemos visto cuando no veamos nada."],
["La Eucaristía","Lucas 22,14-20","La noche en que lo iban a entregar, sabiendo quién lo iba a vender y quién lo iba a negar, se quedó a cenar con ellos. Partió el pan y dijo que ese era él, entregado. No dejó un monumento ni un libro: dejó una comida que hay que repartir para que exista.","Pedimos que nuestra comunión se note en cómo repartimos."]]],
["Dolorosos","Martes y viernes","Lo que le costó a Dios ponerse de nuestro lado","cruz",[
["La oración en el huerto","Lucas 22,39-46","Sudó sangre, pidió que pasara ese cáliz y les rogó a sus amigos que no se durmieran. El miedo no es falta de fe: Jesús tuvo miedo y lo dijo en voz alta. Y los que más lo querían no aguantaron despiertos ni una hora.","Pedimos por los que esta noche están angustiados y sin nadie que los acompañe."],
["La flagelación","Juan 19,1","Pilato lo manda azotar sin creerlo culpable, para contentar a la multitud y evitarse un problema con Roma. El inocente paga el precio de que todo siga tranquilo. Así funciona casi siempre: el orden lo sostiene el que menos puede defenderse.","Pedimos por los que sufren violencia de parte de quien debía protegerlos."],
["La coronación de espinas","Mateo 27,27-31","Lo visten de rey de mentiras, le ponen una caña por cetro y se arrodillan a burlarse. No buscan hacerle daño físico, buscan ridiculizarlo delante de todos. La humillación deja marcas que el látigo no deja.","Pedimos no humillar nunca a nadie, ni en broma ni delante de otros."],
["Jesús con la cruz camino al Calvario","Lucas 23,26-32","Agarraron a un hombre que volvía del campo, Simón de Cirene, y lo obligaron a cargar un peso que no era suyo. No se ofreció, lo forzaron, y aun así el evangelio guardó su nombre y el de sus hijos. Hay solidaridades que empiezan a la fuerza y terminan marcando una vida.","Pedimos cargar a tiempo y no cuando nos obliguen."],
["La crucifixión y muerte","Lucas 23,33-46","Murió fuera de la ciudad, en el lugar de los ajusticiados, entre dos ladrones. La sociedad lo sacó del perímetro para no verlo morir. Dios eligió terminar precisamente donde la ciudad bota lo que le estorba.","Pedimos estar donde él estuvo: afuera, con los descartados."]]],
["Gloriosos","Miércoles y domingo","La última palabra no es la muerte","sol",[
["La Resurrección","Lucas 24,1-8","Unas mujeres llegan de madrugada con los perfumes para un cadáver y encuentran la piedra corrida. Todo lo que tenían planeado era para un final, y el final no estaba. Dios no se dejó tener la última palabra, y la primera noticia se la dio a quienes nadie iba a creerles.","Pedimos esperanza para las causas que parecen perdidas."],
["La Ascensión","Hechos 1,6-11","Se fue y les dejaron dicho que no se quedaran mirando al cielo. Les había prometido fuerza, no instrucciones detalladas. El trabajo queda en manos de un grupo pequeño, asustado y sin recursos, y con eso bastó.","Pedimos dejar de esperar que alguien venga a resolverlo."],
["La venida del Espíritu Santo","Hechos 2,1-13","Un grupo encerrado por miedo sale a la calle y cada uno los entiende en su propio idioma. El Espíritu no los uniformó: los hizo entendibles siendo distintos. Y lo primero que provocó fue que salieran del cuarto donde estaban seguros.","Pedimos valor para salir del salón parroquial."],
["La Asunción de María","Lucas 1,46-55","La que cantó que Dios derriba del trono a los poderosos y enaltece a los humildes es la primera en ser enaltecida. Su canto no es un poema devoto: es un programa, y a ella se le cumplió. Si creemos de verdad en el Magníficat, tenemos que esperar que ese orden se invierta también aquí.","Pedimos creer de verdad lo que cantamos en el Magníficat."],
["María, Reina y Madre","Apocalipsis 12,1","Aparece coronada de estrellas y sigue siendo la muchacha de Nazaret que dijo que sí sin saber cómo. La gloria de Dios no borra el origen humilde: lo confirma. En la Iglesia nadie tiene que fingir otra procedencia para valer.","Pedimos que nadie se avergüence de dónde viene."]]]
];
/* Vía Crucis: las catorce estaciones, con meditación propia y una mirada social */
const VIACRUCIS=[
["Jesús es condenado a muerte","Pilato se lava las manos y entrega a un inocente para evitarse problemas. La condena no la firma la maldad: la firma la comodidad.","¿Cuántas veces he preferido no meterme para no tener problemas?"],
["Jesús carga con la cruz","Le ponen encima el instrumento de su propia muerte y lo hacen caminar con él. No le preguntan si puede.","¿A quién le estamos pidiendo que aguante solo lo que entre varios sería llevadero?"],
["Jesús cae por primera vez","El peso es real y el cuerpo falla. Caer no es pecado: es ser de carne.","¿Trato con dureza a quien se cae, o lo levanto?"],
["Jesús se encuentra con su Madre","No puede ayudarlo, pero está. A veces lo único que se puede hacer es no irse.","¿Sé acompañar cuando no puedo resolver?"],
["Simón de Cirene ayuda a Jesús","Volvía del campo, cansado, y lo obligaron. La historia guardó su nombre.","¿Espero a que me obliguen, o me ofrezco?"],
["La Verónica limpia el rostro de Jesús","Un gesto inútil para el resultado final y enorme para el que lo recibe. Le devolvió la cara.","¿Hago gestos que devuelvan dignidad, aunque no cambien el problema?"],
["Jesús cae por segunda vez","La segunda caída desanima más que la primera. Lo que agota no es el golpe, es la repetición.","¿Sostengo a los que llevan años en la misma lucha?"],
["Jesús consuela a las mujeres de Jerusalén","En medio de su propio dolor les dice que no lloren por él. Mira hacia adelante, hacia los hijos de ellas.","¿Mi compasión se queda en lágrimas o pasa a los hijos de esa gente?"],
["Jesús cae por tercera vez","Ya casi llegando. La tentación de rendirse es más fuerte al final que al principio.","¿Abandono los procesos justo cuando están por dar fruto?"],
["Jesús es despojado de sus vestiduras","Lo dejan desnudo delante de todos. Le quitan lo último que le quedaba, la vergüenza.","¿Expongo a las personas a las que sirvo, con fotos, con nombres, con historias?"],
["Jesús es clavado en la cruz","Clavos de verdad en manos de verdad. La fe cristiana no se inventó un dios que no sufre.","¿Qué hago con el dolor que no tiene explicación?"],
["Jesús muere en la cruz","Grita, y después calla. Ese silencio es el más largo de la historia.","¿Soy capaz de quedarme con alguien en su hora más oscura?"],
["Jesús es bajado de la cruz","Lo ponen en brazos de su madre. El cuerpo de los muertos también se cuida.","¿Nuestra comunidad acompaña a las familias en los velorios y después?"],
["Jesús es puesto en el sepulcro","Una tumba prestada y una piedra. Parece el final, y era el penúltimo capítulo.","¿Qué estoy dando por perdido antes de tiempo?"]
];

const CORONILLA={
intro:"Se reza con el rosario común, de ordinario a las tres de la tarde, sobre todo por los enfermos y los moribundos. La difundió santa Faustina Kowalska.",
pasos:["Padrenuestro, Avemaría y Credo.",
"En las cuentas grandes: «Padre eterno, te ofrezco el Cuerpo y la Sangre, el Alma y la Divinidad de tu amadísimo Hijo, nuestro Señor Jesucristo, en expiación de nuestros pecados y los del mundo entero».",
"En las diez cuentas pequeñas: «Por su dolorosa Pasión, ten misericordia de nosotros y del mundo entero».",
"Al terminar las cinco decenas, tres veces: «Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero»."]
};

const EXAMEN={
intro:"No es una lista para sentirse mal. Es una revisión honesta antes de confesarse o al final del día, hecha delante de alguien que ya decidió quererte.",
bloques:[
["Con Dios",["¿Le he dado algún lugar real en mi semana o solo cuando necesito algo?","¿He usado su nombre para justificar lo que yo quería hacer?","¿He descuidado el domingo y la oración?"]],
["Con los demás",["¿A quién he herido con palabras, con silencios o con indiferencia?","¿He hablado mal de alguien que no estaba presente?","¿He perdonado, o sigo cobrando una cuenta vieja?","¿He tratado a alguien como inferior por su color, su origen, su oficio o su pobreza?"]],
["Con los más pobres",["¿He pasado de largo pudiendo detenerme?","¿He dado de lo que me sobra o de lo que me cuesta?","¿He condicionado mi ayuda a que el otro me quede agradecido?"]],
["Conmigo",["¿Me estoy cuidando el cuerpo y el descanso, o me estoy gastando por vanidad?","¿Estoy siendo honesto en mi estudio y mi trabajo?","¿Me estoy tratando con la misma dureza con la que no trataría a nadie?"]],
["Con la creación",["¿Cuido el agua, la basura, el lugar donde vivo?","¿Consumo sin pensar en quién pagó el precio?"]]
]};

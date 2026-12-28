// Contenido original de la app: secuencias para la Comunidad y guiones de yoga nidra.
const TEMAS={despertar:'Despertar',espalda:'Espalda',caderas:'Caderas',hombros:'Hombros y cuello',fuerza:'Fuerza',equilibrio:'Equilibrio',flexibilidad:'Flexibilidad',relajacion:'Relajación',principiantes:'Principiantes',otra:'Otra'};
// Cada bloque: [nombre, 'postura segundos', ...]. Los lados se ponen solos.
const APP_SEC=[
 ['Mañana corta','despertar',1,'Para despejarse antes del trabajo, sin sudar.',[['Desperezarse','gato 30','vaca 30','cachorro 30'],['Ponerse en pie','perro-abajo 40','pinza-pie 30','brazos-arriba 20','silla 25','zancada-baja 30','guerrero-2 30'],['Aterrizar','montana 40','facil 120','savasana 120']]],
 ['Primera clase','principiantes',1,'Posturas básicas con tiempo para explicar cada una.',[['Bienvenida','facil 180','gato 60','vaca 60','nino 60'],['De pie','montana 60','brazos-arriba 40','media-pinza 40','silla 30','guerrero-2 50','triangulo 50','arbol 40'],['Al suelo','baston 40','mariposa 90','puente 60','rodillas-pecho 60','torsion-tumbada 60','savasana 420']]],
 ['Oficina fuera','hombros',1,'Para quien llega con los hombros en las orejas.',[['Notar','heroe 90','gato 45','vaca 45'],['Abrir','cachorro 75','perro-pajaro 30','esfinge 90','nino 60','aguila 30','pinza-abierta 60'],['Soltar','puente 60','torsion-tumbada 75','savasana 360']]],
 ['Caderas sin prisa','caderas',2,'Aperturas largas, mejor por la tarde.',[['Calentar','gato 40','vaca 40','perro-abajo 60','zancada-baja 60','guirnalda 60'],['Abrir','lagarto 75','guerrero-2 45','diosa 45','media-apertura 50','paloma 120'],['Integrar','mariposa 120','rodillas-pecho 60','mariposa-tumbada 180','savasana 420']]],
 ['Piernas largas','flexibilidad',2,'Trabajo progresivo de la parte posterior de las piernas.',[['Preparar','gato 40','vaca 40','perro-abajo 60','media-pinza 40','pinza-pie 60'],['Estirar','zancada-baja 40','media-apertura 60','piramide 50','triangulo 50','pinza-abierta 75'],['Enfriar','baston 40','pinza-sentada 120','puente 45','piernas-pared 240','savasana 300']]],
 ['Centro encendido','fuerza',2,'Intensa y corta. Pide calentar bien las muñecas.',[['Calentar','gato 40','vaca 40','perro-pajaro 40','perro-abajo 45'],['Trabajo','plancha 40','nino 30','plancha-lateral 25','nino 30','silla 45','guerrero-3 25','barco 30','barco 30'],['Bajar','puente 45','torsion-tumbada 60','savasana 300']]],
 ['Camino a la media luna','equilibrio',2,'Secuencia que prepara un equilibrio lateral.',[['Raíces','montana 60','pinza-pie 40','perro-abajo 60','zancada-baja 40'],['Construir','guerrero-2 45','angulo-lateral 45','triangulo 45','arbol 45','media-luna 35','pinza-abierta 60'],['Calma','paloma 75','torsion-sentada 45','savasana 420']]],
 ['Pecho abierto','espalda',3,'Extensiones de menos a más, con compensación al final.',[['Calentar','facil 90','gato 60','vaca 60','perro-abajo 60','zancada-baja 45','guerrero-1 45'],['Extender','esfinge 75','cobra 30','langosta 30','nino 60','arco 25','nino 45','camello 30','nino 60','puente 60'],['Compensar','rodillas-pecho 75','torsion-tumbada 75','pinza-sentada 120','piernas-pared 300','savasana 540']]],
 ['Domingo por la noche','relajacion',1,'Casi todo en el suelo, para preparar el sueño.',[['Llegar','facil 180','nino 180','gato 60','vaca 60'],['Descansar','cachorro 90','esfinge 120','mariposa 180','pinza-sentada 180','torsion-tumbada 150','mariposa-tumbada 300'],['Silencio','piernas-pared 420','savasana 720']]]
];
// Guiones: una frase por línea. El número entre corchetes son los segundos de silencio.
const lista_=(s,p)=>s.split(',').map(x=>x.trim()+`. [${p}]`).join('\n');
const LADO=l=>`mano ${l}, pulgar, índice, corazón, anular, meñique, palma, dorso, muñeca, antebrazo, codo, brazo, hombro, axila, costado, cintura, cadera, muslo, rodilla, pantorrilla, tobillo, talón, planta del pie, empeine, dedo gordo, segundo dedo, tercero, cuarto, quinto`;
const cap=s=>s.replace(/(^|\n)(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
const ROTA=p=>`Voy a nombrar partes del cuerpo. Lleva allí la atención y suéltala cuando oigas la siguiente. [4]
No hace falta mover nada. [4]
Empezamos por el lado derecho. [3]
${cap(lista_(LADO('derecha'),p))}
Todo el lado derecho a la vez. [8]
Pasamos al lado izquierdo. [3]
${cap(lista_(LADO('izquierda'),p))}
Todo el lado izquierdo a la vez. [8]
Ahora la espalda. [3]
${cap(lista_('talones, pantorrillas, muslos, glúteos, zona lumbar, omóplato derecho, omóplato izquierdo, columna entera, nuca, parte de atrás de la cabeza',p))}
Y la parte de delante. [3]
${cap(lista_('coronilla, frente, ceja derecha, ceja izquierda, espacio entre las cejas, párpado derecho, párpado izquierdo, mejillas, nariz, labios, lengua, mandíbula, garganta, clavículas, pecho, vientre, pelvis',p))}
Las dos piernas juntas. [4]
Los dos brazos juntos. [4]
El tronco y la cabeza. [4]
Todo el cuerpo a la vez, apoyado y despierto por dentro. [15]`;
const PIEZAS={
 'Preparación':`Túmbate boca arriba y busca una postura que puedas mantener sin esfuerzo. [8]
Separa un poco las piernas y deja que los pies caigan hacia fuera. [5]
Los brazos descansan a los lados, con las palmas como prefieras. [5]
Si algo tira o aprieta, acomódalo ahora. [10]
Puedes cerrar los ojos o dejarlos entreabiertos. [5]
Durante la práctica solo tienes que escuchar. Si te mueves o te distraes, no pasa nada: vuelve a la voz. [8]
Nota los puntos donde el cuerpo toca el suelo. [10]
Deja que el suelo haga su parte. [12]`,
 'Intención':`Pregúntate qué necesitas cultivar en este momento de tu vida. [12]
Dale forma de frase corta, en presente y con palabras tuyas. [12]
Repítela por dentro tres veces, sin prisa. [20]
Suéltala. Queda sembrada. [6]`,
 'Rotación de la atención':ROTA(3),
 'Respiración':`Lleva la atención a la respiración, tal como está. [10]
Nota cómo el vientre sube al tomar aire y baja al soltarlo. [12]
Vamos a contar las exhalaciones hacia atrás, desde quince. [4]
Al soltar el aire, quince. Al soltar otra vez, catorce. Sigue a tu ritmo. [45]
Si pierdes la cuenta, empieza de nuevo en quince. [45]
Deja los números donde estén. Quédate un momento con el vaivén. [12]`,
 'Sensaciones opuestas':`Imagina que el cuerpo pesa. Pesan los brazos, pesan las piernas, pesa la cabeza. [15]
Más peso, como arena mojada. [15]
Deja que se vaya. [5]
Ahora imagina ligereza. El cuerpo casi no toca el suelo. [15]
Ligereza en las manos, en la espalda, en la cara. [15]
Deja que se vaya también. [5]
Recuerda por un momento el frío: una mañana de invierno, el aire en la cara. [15]
Y ahora el calor: el sol en la piel, despacio. [15]
Suelta las dos sensaciones y descansa en el medio. [15]`,
 'Vuelta a la intención':`Recupera la frase que elegiste al principio. [8]
Repítela tres veces, con las mismas palabras. [20]
Déjala bajar hasta donde tenga que llegar. [8]`,
 'Regreso':`La práctica empieza a terminar. [5]
Vuelve a notar la respiración. [8]
Nota el peso del cuerpo, la ropa, la temperatura de la sala. [10]
Escucha los sonidos cercanos y los lejanos. [10]
Mueve un poco los dedos de las manos y de los pies. [10]
Estírate como te pida el cuerpo. [12]
Gira hacia un lado y quédate ahí unas respiraciones. [15]
Cuando quieras, incorpórate despacio, con la cabeza al final. [10]
Abre los ojos. La práctica de yoga nidra ha terminado.`};
const NIDRA=[
 {id:'app-faro',name:'La luz del faro',sub:'Para soltar un día largo. Visualización junto al mar.',blocks:['Preparación','Intención','Rotación de la atención','Respiración','Sensaciones opuestas',['Visualización',`Estás en un camino de tierra, al final de la tarde. [8]
Huele a sal y a tomillo. [8]
A un lado queda el mar. No lo ves todavía, pero lo oyes. [10]
El camino sube un poco y aparece un faro blanco. [10]
La puerta está abierta. Dentro hace fresco. [8]
Hay una escalera de caracol. Subes sin cansancio, un peldaño por cada respiración. [25]
Arriba hay una sala redonda con ventanas a todos los lados. [10]
Te sientas en el suelo, sobre una manta doblada. [8]
Fuera se hace de noche. La lámpara se enciende. [10]
El haz de luz sale, recorre el agua y vuelve. [12]
Sale, y vuelve. [12]
Cada vuelta ilumina algo que llevabas encima hoy. Lo ves, y la luz sigue su camino. [20]
No hay nada que recoger ni que resolver. [12]
Sale, y vuelve. [15]
Mira qué queda cuando la luz pasa y solo está el mar. [40]
Bajas la escalera con calma. Conoces el camino. [12]`],'Vuelta a la intención','Regreso']},
 {id:'app-lluvia',name:'Lluvia en el tejado',sub:'Para acompañar el paso hacia el sueño. Muy lenta.',blocks:['Preparación',['Escucha',`Lleva la atención a los sonidos más lejanos que alcances. [15]
Pasa de uno a otro sin ponerles nombre. [15]
Acércate a los sonidos de esta sala. [15]
Y ahora al más cercano, el de tu propia respiración. [15]`],'Intención',['Rotación de la atención',ROTA(4)],'Respiración',['Visualización',`Imagina una casa pequeña en el monte. [10]
Dentro hay una cama junto a la ventana y una manta gruesa. [10]
Te acuestas. La manta tiene el peso justo. [12]
Empieza a llover. Primero unas gotas sueltas sobre las tejas. [15]
Luego una lluvia pareja, que no tiene prisa. [20]
El agua baja por el canalón y se pierde en la tierra. [15]
Con cada exhalación, algo tuyo baja también y la tierra lo recibe. [25]
Los árboles beben. El camino se borra. Nadie tiene que ir a ninguna parte. [25]
La lluvia llena el silencio, y el silencio cabe entre las gotas. [30]
Quédate en esta casa todo el tiempo que quieras. [60]`],'Vuelta a la intención',['Cierre para dormir',`Si estás en tu cama, puedes quedarte aquí y dejar que llegue el sueño. [15]
Si estás en clase, empieza a notar otra vez el suelo. [12]
Mueve despacio manos y pies. [12]
Gira hacia un lado y descansa un poco más. [20]
Incorpórate cuando el cuerpo te lo pida. [10]
La práctica de yoga nidra ha terminado.`]]},
 {id:'app-pausa',name:'Pausa de mediodía',sub:'Corta, para volver a la tarde con la cabeza despejada.',blocks:[['Preparación',`Túmbate o siéntate con la espalda apoyada. [6]
Haz los últimos ajustes para estar a gusto. [8]
Cierra los ojos si te apetece. [4]
Toma aire por la nariz y suéltalo largo por la boca. [8]
Otra vez. [8]
Una más, y deja que la respiración siga sola. [10]`],['Intención',`Elige una palabra para la tarde que empieza. [10]
Dila por dentro tres veces. [12]`],['Rotación breve',`Recorre conmigo el cuerpo, de un punto a otro. [3]
${cap(lista_('mano derecha, codo, hombro, mano izquierda, codo, hombro, garganta, pecho, vientre, cadera derecha, rodilla, pie, cadera izquierda, rodilla, pie, zona lumbar, omóplatos, nuca, mandíbula, ojos, frente',4))}
Todo el cuerpo a la vez. [12]`],['Visualización',`Imagina un vaso de agua turbia sobre una mesa. [8]
Nadie lo toca. [8]
Lo que flotaba empieza a bajar, muy despacio. [15]
El agua se aclara desde arriba. [15]
Ya puedes ver a través. [20]
Así, sin hacer nada. [30]`],['Regreso',`Recupera la palabra que elegiste. [8]
Mueve los dedos y estira los brazos por encima de la cabeza. [8]
Bosteza si viene. [6]
Abre los ojos y mira a tu alrededor antes de levantarte. [8]
La práctica ha terminado.`]]}
];

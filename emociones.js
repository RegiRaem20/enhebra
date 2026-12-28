// Pranayamas explicados, emociones como temática y secuencias para cada una.
ESTILOS.suave='Suave';
const EMOS={ansiedad:'Ansiedad',estres:'Estrés',tristeza:'Tristeza',enfado:'Enfado',miedo:'Miedo',duelo:'Duelo y despedidas',soltar:'Soltar el control',confianza:'Confianza',alegria:'Alegría',gratitud:'Gratitud',compasion:'Autocompasión'};
const PRANAYAMA={
completa:{n:'Respiración completa',x:`Empezamos con la respiración completa. Llena el tronco en tres tiempos: vientre, costillas y pecho. [6]
Ayuda a respirar con más espacio y a llegar a la clase. [5]
Pon una mano en el vientre y otra en el pecho. [6]
Inhala y deja que suba primero la mano de abajo. [6]
Sigue inhalando y nota cómo se abren las costillas. [6]
Un poco más, hasta la parte alta del pecho, sin subir los hombros. [6]
Exhala en orden contrario: pecho, costillas, vientre. [8]
Sigue a tu ritmo durante unas ocho respiraciones. Que sea cómodo, sin llenar al máximo. [70]
Si te mareas, vuelve a respirar normal. [6]
Suelta la técnica y nota cómo respira el cuerpo ahora. [15]`},
larga:{n:'Exhalación larga',x:`Hoy preparamos la práctica con la exhalación larga. Consiste en soltar el aire en más tiempo del que tardas en tomarlo. [6]
Suele invitar al cuerpo a bajar el ritmo. [5]
Inhala por la nariz contando cuatro. [6]
Exhala por la nariz contando seis, como si empañaras un cristal con la boca cerrada. [8]
Si seis es mucho, usa tres y cuatro. La cuenta está a tu servicio. [6]
Inhala, dos, tres, cuatro. [4]
Exhala, dos, tres, cuatro, cinco, seis. [6]
Continúa por tu cuenta. [75]
Deja de contar. Quédate con la pausa pequeña que aparece al final de cada exhalación. [18]`},
nadi:{n:'Respiración alterna',x:`Vamos a hacer nadi shodhana, la respiración alterna. El aire pasa por un lado de la nariz y luego por el otro. [6]
En la tradición se usa para equilibrar y aclarar la mente antes de practicar. [6]
Lleva la mano derecha a la nariz. El pulgar cerrará el lado derecho y el anular, el izquierdo. [8]
Si estás con congestión, hazla solo con la imaginación. [5]
Cierra el lado derecho e inhala por el izquierdo. [6]
Cierra el izquierdo, abre el derecho y exhala. [6]
Inhala por el derecho. [6]
Cierra el derecho, abre el izquierdo y exhala. Esto es una ronda. [8]
Haz cinco o seis rondas, sin retener el aire y sin prisa. [90]
Termina exhalando por el lado izquierdo. [8]
Baja la mano y respira por los dos lados a la vez. [15]`},
cuadrada:{n:'Respiración en cuatro tiempos',x:`Practicamos sama vritti, la respiración de tiempos iguales. Se dibuja como un cuadrado. [6]
Da un ritmo claro y ayuda a reunir la atención. [5]
Inhala en cuatro. [5]
Mantén el aire en cuatro, sin apretar la garganta. [5]
Exhala en cuatro. [5]
Espera vacío en cuatro. [5]
Si estás en el embarazo o tienes la tensión alta o problemas de corazón, quita las pausas: inhala en cuatro y exhala en cuatro. [6]
Continúa dibujando el cuadrado, lado a lado. [75]
Suelta la cuenta. Deja que las esquinas se redondeen. [15]`},
ujjayi:{n:'Ujjayi',x:`Preparamos ujjayi, una respiración con un sonido suave que acompañará la práctica. [6]
El sonido sirve de guía: si se corta, es que vamos demasiado rápido. [6]
Abre la boca y exhala como si empañaras un espejo. Nota la garganta. [8]
Hazlo una vez más, y a mitad de la exhalación cierra la boca. El sonido sigue por la nariz. [10]
Ahora inhala con ese mismo roce. [6]
Que lo oigas tú y apenas la persona de al lado. [6]
Sin apretar. Si la garganta se tensa, respira normal. [5]
Diez respiraciones con ese sonido de fondo. [70]
Consérvalo mientras te ayude y suéltalo cuando no. [8]`},
abeja:{n:'Respiración de la abeja',x:`Hoy abrimos con bhramari, la respiración de la abeja. Al exhalar hacemos un zumbido con los labios cerrados. [6]
La vibración da a la mente algo sencillo en lo que apoyarse. [6]
Separa los dientes y deja la lengua blanda. [5]
Si te apetece, tapa los oídos con los pulgares, sin presionar. [6]
Inhala por la nariz. [5]
Exhala con una eme larga: mmmm. [10]
Otra vez, a tu tono. No hay que afinar. [15]
Haz seis u ocho zumbidos más. [80]
Para. Escucha el silencio que queda detrás. [20]`},
fresca:{n:'Respiración refrescante',x:`Practicamos shitali, una respiración que refresca. El aire entra por la boca y sale por la nariz. [6]
Va bien cuando hay calor en el cuerpo o en el ánimo. [6]
Saca un poco la lengua y enróllala como un tubo. Si no puedes, junta los dientes y deja pasar el aire entre ellos. [8]
Inhala por ahí y nota el fresco. [6]
Cierra la boca y exhala por la nariz, despacio. [8]
Evítala si el aire está muy frío, o si tienes asma, catarro o la tensión baja. En ese caso, respira largo por la nariz. [6]
Continúa ocho veces más. [70]
Cierra la boca y nota la temperatura de la garganta y del pecho. [15]`},
brillante:{n:'Kapalabhati suave',x:`Hacemos kapalabhati en versión suave. La exhalación es corta y activa, y la inhalación llega sola. [6]
Despierta el abdomen y da energía. [5]
No la hagas en el embarazo, ni con tensión alta, problemas de corazón, epilepsia, glaucoma, hernia o cirugía abdominal reciente. Respira largo en su lugar. [8]
Pon una mano bajo el ombligo. [5]
Exhala por la nariz con un golpe suave del vientre, como si apagaras una vela. [6]
Suelta el vientre y el aire entrará sin ayuda. [6]
Haz veinte, una por segundo. [22]
Respira normal. [15]
Otra ronda de veinte. [22]
Respira normal. Si hay mareo, abre los ojos y para aquí. [15]
Última ronda. [22]
Inhala hondo, exhala del todo y quédate observando. [25]`},
gemela:{n:'Respiración pareja',x:`Empezamos con una respiración pareja: el mismo tiempo para tomar aire y para soltarlo. [6]
Es sencilla y sirve para cualquier día. [5]
Inhala por la nariz en cinco. [6]
Exhala por la nariz en cinco. [6]
Sin pausas, como una ola que llega y otra que se va. [8]
Si cinco es demasiado, prueba con tres o con cuatro. [6]
Sigue así un par de minutos. Cuando la mente se marche, vuelve a la siguiente ola. [100]
Deja la cuenta y conserva la suavidad. [15]`}};
const AP_EMO={
ansiedad:`Llega como estés. Si vienes con prisa por dentro, esa prisa también puede entrar. [8]
La clase de hoy acompaña la ansiedad. No intentamos quitarla, le damos un suelo. [8]
Mira despacio la sala. Nombra por dentro cinco cosas que veas. [20]
Nota los pies o los isquiones. Algo te sostiene ahora mismo. [12]
Haremos posturas cercanas al suelo, con ritmo regular y sin sorpresas. [6]
Puedes tener los ojos abiertos toda la clase y parar cuando quieras. [8]`,
estres:`Deja las llaves, el teléfono y la lista de pendientes fuera de la esterilla. Seguirán ahí después. [10]
Hoy trabajamos el estrés donde se suele quedar: mandíbula, hombros, espalda y manos. [8]
Aprieta los puños. Aprieta más. Y suelta. [10]
Sube los hombros. Y suelta. [10]
La clase será suave. La única tarea es ir soltando un poco antes de lo habitual. [8]`,
tristeza:`Hoy hacemos sitio a la tristeza, si está. Y si no está, a quien la haya traído. [10]
No hay que animarse. Tampoco hay que llorar. [8]
La tristeza pide lentitud, calor y compañía, y eso es lo que haremos. [8]
Ten una manta cerca y algo que abrazar. [10]
Si en algún momento es demasiado, abre los ojos, muévete o sal a beber agua. [8]
Pon una mano en el pecho y nota que hay alguien ahí: tú. [15]`,
enfado:`El enfado trae mucha energía. Hoy le damos un camino por el cuerpo. [8]
Suele defender algo que nos importa. No hace falta pelearse con él. [8]
Usaremos las piernas, los brazos y la voz de la respiración. [6]
Toma aire por la nariz y suéltalo por la boca con sonido. [10]
Otra vez, más fuerte si quieres. [10]
Fuerza sí, daño no. Si una postura duele, es que nos hemos pasado. [8]`,
miedo:`Hoy practicamos con el miedo de la mano, sin empujarlo. [8]
Buscaremos lo firme: los pies, las piernas, la pared si te ayuda. [8]
Ponte de pie y reparte el peso. Talones, dedos, bordes del pie. [12]
Nota la fuerza que hace el suelo para sostenerte. [10]
Cada postura tendrá una salida clara y sabrás siempre cuánto queda. [6]
Avanza solo hasta donde puedas seguir respirando. [10]`,
duelo:`Bienvenida, bienvenido, con lo que echas de menos. [10]
Esta práctica es para los días de despedida, sea de quien sea o de lo que sea. [8]
El cuerpo también se despide, y a veces se cansa mucho. [8]
Hoy lo tumbamos, lo abrigamos y no le pedimos nada. [8]
Si aparece un recuerdo, puede quedarse un rato. Si prefieres no mirarlo, vuelve al peso de la manta. [10]
No hay una forma correcta de estar aquí. [12]`,
soltar:`Aprieta los puños y nota cuánta fuerza hace falta para no soltar. [10]
Abre las manos. Mira qué diferencia. [10]
Hoy practicamos eso con todo el cuerpo. [6]
Habrá movimiento repetido, para que la mente deje de dirigir, y pausas para notar. [8]
No tienes que decidir qué vas a dejar ir. El cuerpo suele saberlo antes. [8]
Quédate con las palmas hacia arriba unas respiraciones. [18]`,
confianza:`Ponte de pie y ocupa el sitio que ocupas. Ni más pequeño ni más grande. [10]
La clase de hoy va de confianza: repetir algo hasta que el cuerpo lo reconozca como suyo. [8]
Las series se parecen unas a otras a propósito. La segunda vez ya sabrás más que la primera. [8]
Si pierdes el hilo, párate y vuelve a entrar. Volver también da confianza. [8]
Levanta un poco el pecho y deja caer los hombros. [12]`,
alegria:`Hoy abrimos ventanas. No para fingir alegría, sino para dejarle paso si anda cerca. [8]
Habrá pecho abierto, brazos arriba y algún equilibrio que hará que nos tambaleemos. [8]
Reírse está permitido. [6]
Mueve los dedos, sacude las manos y sacude un pie y luego el otro. [15]
Recuerda algo pequeño que te gustara esta semana. Un sabor, una canción, un saludo. [15]`,
gratitud:`Siéntate y junta las palmas, o deja las manos abiertas en las piernas. [8]
La clase de hoy se dedica a dar las gracias, sin obligarse. [8]
Empezaremos por lo más cercano: el cuerpo que te ha traído. [8]
En cada bloque habrá un momento para agradecer una parte concreta. [6]
Si hoy cuesta, basta con reconocer algo que no ha ido mal. [10]
Inclina un poco la cabeza hacia el pecho. Gracias por venir. [12]`,
compasion:`Imagina que hoy llega a clase alguien a quien quieres mucho, y que viene con cansancio. [10]
Piensa cómo le hablarías. Qué le ofrecerías. [12]
Hoy esa persona eres tú. [10]
Practicaremos con ese tono: elegir la versión amable, poner el cojín de más, descansar antes de necesitarlo. [8]
Si aparece la voz que exige, salúdala y sigue a tu ritmo. [8]
Ponte una mano donde te resulte agradable y quédate ahí un momento. [18]`};
const EXTRA_EMO={'Yin para las caderas':['soltar','larga'],'Yin para la espalda':['estres','larga'],'Yin de invierno':['compasion','abeja'],'Kundalini: columna despierta':['alegria','completa'],'Kundalini: fuego y calma':['confianza','brillante'],'Descanso con apoyos':['compasion','larga'],'Fluir con el sol':['alegria','ujjayi'],'Mañana corta':['alegria','completa'],'Primera clase':['confianza','completa'],'Oficina fuera':['estres','larga'],'Caderas sin prisa':['soltar','nadi'],'Piernas largas':['','gemela'],'Centro encendido':['confianza','brillante'],'Camino a la media luna':['confianza','cuadrada'],'Pecho abierto':['tristeza','completa'],'Domingo por la noche':['ansiedad','abeja']};
APP_SEC.forEach(x=>{const e=EXTRA_EMO[x[0]];x.push(...e)});
APP_SEC.unshift(
['Volver al suelo','relajacion',1,'Ritmo regular y posturas cercanas al suelo, para días de ansiedad.',[['Llegar','facil 60','gato 60','vaca 60','nino 90'],['Notar apoyo','perro-pajaro 40','zancada-baja 45','guirnalda 45','montana 60','arbol 40'],['Bajar','pinza-sentada 90','puente 60','rodillas-pecho 60','torsion-tumbada 75','piernas-pared 240','savasana 420']],'hatha','tarde',AP_EMO.ansiedad,'ansiedad','larga'],
['Soltar la jornada','hombros',1,'Suave, para hacer al terminar el trabajo o en una pausa larga.',[['Aflojar','facil 60','giros-hombros 60','gato 45','vaca 45'],['Abrir','cachorro 75','esfinge 75','nino 60','media-pinza 40','pinza-pie 60','brazos-arriba 30'],['Descansar','mariposa 90','torsion-tumbada 75','savasana 360']],'suave','mediodia',AP_EMO.estres,'estres','abeja'],
['Sitio para la tristeza','relajacion',1,'Yin con mucho abrigo. Cada postura lleva su cue y su eco.',[['Llegar','nino 210'],['Acompañar','esfinge 210','mariposa 300','cachorro 180','oruga 240'],['Abrigar','torsion-tumbada 210','piernas-pared 420','savasana 660']],'yin','noche',AP_EMO.tristeza,'tristeza','larga'],
['Fuego con salida','fuerza',2,'Vinyasa intenso para dar cauce al enfado, con una bajada larga.',[['Encender','montana 40','brazos-arriba 20','pinza-pie 25','plancha 30','perro-abajo 45'],['Dar cauce','silla 45','zancada-alta 35','guerrero-1 40','guerrero-2 45','diosa 50','angulo-lateral 40','plancha 40','nino 45'],['Enfriar','pinza-abierta 75','paloma 90','pinza-sentada 90','torsion-tumbada 60','savasana 480']],'vinyasa','tarde',AP_EMO.enfado,'enfado','fresca'],
['Suelo firme','principiantes',1,'Al estilo Iyengar: pocas posturas de pie, bien construidas y sostenidas.',[['Construir','montana 90','brazos-arriba 45','media-pinza 60'],['Sostener','triangulo 60','guerrero-2 60','angulo-lateral 45','piramide 50','arbol 50','silla 40'],['Recoger','baston 60','pinza-sentada 90','puente 60','savasana 420']],'iyengar','manana',AP_EMO.miedo,'miedo','gemela'],
['Despedirse despacio','relajacion',1,'Restaurativa, para días de duelo. Todo con apoyos.',[['Abrigar','rodillas-pecho 90','torsion-tumbada 150'],['Descansar','nino 300','mariposa-tumbada 480','piernas-pared 420'],['Quedarse','savasana 780']],'restaurativo','tarde',AP_EMO.duelo,'duelo','larga'],
['Paso firme','fuerza',2,'Inspirada en Ashtanga: repetición, respiración sonora y orden fijo.',[['Saludos','montana 20','brazos-arriba 10','pinza-pie 15','media-pinza 10','chaturanga 5','perro-arriba 15','perro-abajo 40','montana 20','brazos-arriba 10','pinza-pie 15','media-pinza 10','chaturanga 5','perro-arriba 15','perro-abajo 40'],['De pie','silla 30','guerrero-1 30','guerrero-2 30','triangulo 35','angulo-lateral 35','pinza-abierta 50','piramide 35'],['Sentadas y cierre','baston 30','pinza-sentada 75','mariposa 60','barco 30','barco 30','puente 40','savasana 480']],'ashtanga','manana',AP_EMO.confianza,'confianza','ujjayi'],
['Abrir ventanas','espalda',2,'Pecho, brazos y equilibrio. Ligera y con sitio para reírse.',[['Despertar','gato 30','vaca 30','perro-abajo 45','zancada-baja 40'],['Abrir','guerrero-1 35','guerrero-2 35','media-luna 30','arbol 40','bailarin 25','diosa 40'],['Celebrar','cobra 25','camello 30','nino 45','puente 45','torsion-tumbada 45','savasana 360']],'vinyasa','manana',AP_EMO.alegria,'alegria','completa'],
['Dar las gracias','flexibilidad',1,'Hatha tranquila que agradece el cuerpo parte por parte.',[['Las manos y la espalda','heroe 60','gato 45','vaca 45','nino 60'],['Las piernas','pinza-pie 60','zancada-baja 45','media-apertura 50','triangulo 45','pinza-abierta 60'],['El corazón','puente 60','mariposa 90','pinza-sentada 120','mariposa-tumbada 180','savasana 480']],'hatha','noche',AP_EMO.gratitud,'gratitud','nadi'],
['Manos abiertas','caderas',2,'Inspirada en el Kundalini. Movimiento repetido y pausas para soltar el control.',[['Mover','ola-sentada 120','facil 45','giros-hombros 90','facil 45','gato 60','vaca 60'],['Soltar','rana 40','nino 60','brazos-v 60','facil 60','lagarto 60','nino 60'],['Quedarse','mariposa 120','torsion-tumbada 75','savasana 600']],'kundalini','noche',AP_EMO.soltar,'soltar','cuadrada'],
['Tratarme bien','principiantes',1,'La versión amable de una clase suave, con descansos antes de necesitarlos.',[['Llegar','facil 60','nino 90','gato 45','vaca 45'],['Mover con mimo','cachorro 60','media-pinza 40','guerrero-2 30','arbol 30','nino 60'],['Descansar','mariposa 90','puente 45','rodillas-pecho 60','mariposa-tumbada 240','savasana 480']],'suave','noche',AP_EMO.compasion,'compasion','gemela'],
['Equilibrio paso a paso','equilibrio',3,'Al estilo Iyengar, con preparación detallada de tres equilibrios.',[['Base','montana 60','pinza-pie 45','perro-abajo 60','triangulo 50'],['Equilibrios','arbol 60','guerrero-3 30','media-luna 40','aguila 35','bailarin 30','pinza-abierta 60'],['Cierre','baston 45','pinza-sentada 90','savasana 420']],'iyengar','tarde',`Hoy trabajamos el equilibrio con detalle, a la manera de Iyengar. [6]
Primero construimos los pies y las piernas. Después levantamos una. [6]
Ten un bloque y una pared cerca. Usarlos es parte del método. [6]
El equilibrio se mueve todo el tiempo. Estar quieto es corregir muy poquito y muy a menudo. [8]
Separa los dedos de los pies y apóyalos uno a uno. [12]`,'confianza','cuadrada']
);

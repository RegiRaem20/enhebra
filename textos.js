// Textos originales: estilos, aperturas, savasanas guiados, secuencias por estilo y nidra compasivo.
const ESTILOS={hatha:'Hatha',vinyasa:'Vinyasa',yin:'Yin',kundalini:'Kundalini',restaurativo:'Restaurativo',ashtanga:'Ashtanga',iyengar:'Iyengar',suave:'Suave y silla',otro:'Otro estilo'};
const MOMENTOS={manana:'Mañana',mediodia:'Mediodía',tarde:'Tarde',noche:'Noche'};
const APERTURAS={
hatha:`Te doy la bienvenida. Busca un asiento cómodo y deja que la espalda se ordene sola. [8]
Hoy te propongo Hatha: posturas sostenidas, con tiempo para entrar, estar y salir. [6]
En cada postura te propongo tres preguntas: dónde apoyo, dónde sobra esfuerzo y cómo respiro. [8]
Si algo duele o corta la respiración, deshaz un poco. Eso también es practicar. [6]
Toma aire por la nariz. Suéltalo sin empujar. [10]
Tres respiraciones más, a tu ritmo, y empiezas cuando quieras. [20]`,
vinyasa:`Llega a tu esterilla y nota el contacto con el suelo. [6]
Hoy te propongo Vinyasa. Cada movimiento va unido a una inhalación o a una exhalación. [6]
La respiración marca el paso. Si se acelera o se corta, baja una marcha. [6]
Puedes descansar en la postura del niño siempre que quieras, sin pedir permiso. [6]
Inhala y crece. Exhala y suelta los hombros. [10]
Repite dos veces más y prepárate para moverte. [15]`,
yin:`Acomódate. Ten a mano un cojín, una manta y algo en lo que apoyar la cabeza. [10]
Hoy te propongo Yin. Harás pocas posturas y te quedarás varios minutos en cada una. [8]
Entra hasta la primera sensación clara y párate ahí. No hace falta llegar más lejos. [8]
Después, busca quietud. Y luego, dale tiempo. [8]
Una sensación sorda y amplia es bienvenida. Un dolor agudo, eléctrico o un hormigueo es señal de salir. [8]
Entre postura y postura habrá un momento para notar el eco. [6]
Deja caer el peso con la próxima exhalación. [15]`,
kundalini:`Siéntate con la espalda larga y las manos sobre las rodillas. [6]
Esta clase se inspira en el Kundalini: movimiento repetido, respiración y pausas para sentir el efecto. [8]
Puedes practicar con los ojos cerrados o la mirada baja. Los tiempos van marcados. [6]
Si estás en el embarazo, o tienes epilepsia, tensión alta o problemas de corazón, haz siempre respiración larga en lugar de rápida. [8]
Si te mareas, para, abre los ojos y respira normal. [6]
Junta las palmas delante del pecho. Si sueles abrir con un mantra, este es el momento. [20]
Inhala largo. Exhala largo. Cuando quieras, empieza. [10]`,
restaurativo:`Hoy no hay nada que conseguir. La clase consiste en descansar con apoyos. [8]
Usa todo lo que tengas cerca: cojines, mantas, una pared. [8]
Una postura está bien colocada cuando podrías quedarte en ella diez minutos sin sostener nada. [8]
Tómate el tiempo de ajustar. Un pliegue de manta puede cambiarlo todo. [8]
Afloja la mandíbula. Afloja las manos. [10]
Que el aire tenga hoy el tamaño que quiera. [15]`};
// Savasana final en cinco etapas: cuerpo, respiración, mente, sentir y descanso. Las líneas que empiezan por # son el nombre de la etapa y no se leen.
const SAVASANAS={
hatha:`# Cuerpo
Túmbate boca arriba, con los pies separados y los brazos a los lados. Abrígate si lo necesitas. [8]
Toma aire y tensa a la vez manos, cara y piernas. Suelta todo de golpe al exhalar. [8]
Pesan los pies, las piernas y la pelvis. [8]
La espalda se ensancha en el suelo. Pesan los brazos, hasta la punta de los dedos. [8]
Se aflojan la garganta, la lengua y la frente. [8]
# Respiración
Lleva la atención al aire, sin cambiarlo. [6]
Nota cómo sube y baja el vientre, por sí solo. [8]
Cada exhalación te deja un poco más cerca del suelo. [10]
# Mente
Si llegan pensamientos, déjalos pasar, como quien oye la calle desde casa. [8]
No hay nada que resolver ahora. [8]
# Sentir
Nota lo que ha dejado la práctica: calor, espacio, un cansancio bueno. [10]
Sea lo que sea, tiene sitio. No hace falta ponerle nombre. [10]
# Descanso
Ya no hay postura que mantener ni nada que observar. Descansa. [5]
[silencio]
# Regreso
Empieza a oír de nuevo los sonidos de la sala. [6]
Deja que la próxima inhalación sea un poco más amplia. [6]
Mueve los dedos, las muñecas y los tobillos. [8]
Gira hacia un lado y descansa ahí. [10]
Siéntate despacio, con la cabeza al final. [8]`,
vinyasa:`# Cuerpo
Deja que el cuerpo se tumbe y que el movimiento se vaya apagando. [8]
Nota el calor que ha quedado y el pulso en distintos lugares. [8]
Suelta las piernas, que han sostenido tanto. Suelta los brazos y los hombros. [10]
Afloja la mandíbula y el espacio entre las cejas. [8]
# Respiración
La respiración ha marcado el paso toda la clase. Ahora no dirige nada. [8]
Mira cómo se calma sola, exhalación a exhalación. [10]
Cada exhalación es una ola que se retira. [10]
# Mente
La ola se lleva también la lista de lo que viene después. [8]
Si la mente quiere repasar la clase, dile que ya está hecha. [8]
# Sentir
Quédate con la sensación de fondo: el cuerpo vivo, despierto y quieto a la vez. [10]
No la juzgues. Solo acompáñala. [10]
# Descanso
Queda la orilla, quieta. Descansa en ella. [5]
[silencio]
# Regreso
Vuelve a notar la respiración. Sigue ahí. [6]
Invita un movimiento pequeño en manos y pies. [8]
Estira los brazos por encima de la cabeza, si te apetece. [8]
Rueda hacia un lado y espera una respiración completa. [10]
Sube a sentarte con calma. [8]`,
yin:`# Cuerpo
Sal de la última postura sin prisa y túmbate como quieras: boca arriba, de lado o con las rodillas apoyadas. [12]
No busques una forma correcta. Busca una forma amable. [8]
Recorre el cuerpo y deja que cada zona que ha trabajado hoy se apoye del todo. [12]
# Respiración
Pon una mano en el vientre o en el pecho, si te resulta agradable. [8]
Nota el vaivén bajo la mano. No hace falta ayudarlo. [10]
# Mente
Puedes dejar de cuidar de todo durante unos minutos. [8]
Lo que quede pendiente seguirá ahí después, y tú habrás descansado. [10]
# Sentir
Nota lo que se ha abierto hoy, sin tener que explicarlo. [12]
Y si algo sigue cerrado, puede seguir así. También tiene sitio. [12]
# Descanso
El suelo te sostiene igual en los dos casos. Descansa. [6]
[silencio]
# Regreso
Deja que la respiración se haga un poco más grande. [8]
Mueve despacio lo que pida moverse. [10]
Agradece a tu cuerpo algo concreto que haya hecho hoy. [10]
Gira hacia un lado y quédate un momento. [10]
Incorpórate con la misma suavidad con la que tratarías a alguien que se despierta. [10]`,
kundalini:`# Cuerpo
Túmbate, cierra los ojos y cúbrete. La temperatura baja rápido después del esfuerzo. [10]
Nota el cosquilleo, el calor o la vibración que haya quedado. [10]
Deja caer el peso de las piernas, de la espalda y de los brazos. [10]
# Respiración
No controles la respiración. Ha trabajado mucho y ahora va sola. [10]
Mira cómo se alarga la pausa después de cada exhalación. [10]
# Mente
Recorre la columna desde la base hasta la nuca, como un camino iluminado. [12]
Deja que la mente descanse en esa luz, sin ir a ningún otro sitio. [10]
# Sentir
Deja que la luz se reparta por todo el cuerpo y nota cómo te sientes ahora. [12]
No hay una respuesta correcta. [8]
# Descanso
Y ahora deja también la imagen. Solo descansa. [6]
[silencio]
# Regreso
Respira más hondo. [6]
Gira muñecas y tobillos en círculos. [8]
Frota las palmas de las manos y las plantas de los pies. [8]
Lleva las rodillas al pecho y balancéate a los lados. [10]
Siéntate y junta las palmas. Si sueles cerrar con un canto, este es el momento. [15]`,
restaurativo:`# Cuerpo
Quédate con todos los apoyos que quieras. Una manta encima también cuenta. [10]
Deja que los párpados pesen. Afloja la frente y el entrecejo. [8]
Afloja la garganta, el pecho y el estómago. [10]
Afloja la cadera, las rodillas y los pies. [10]
# Respiración
Que el aire tenga el tamaño que quiera. [8]
Nota el pequeño descanso que hay al final de cada exhalación. [10]
# Mente
Alguien ha apagado el ruido de fondo. Imagina que esa persona eres tú. [10]
Los pensamientos pueden quedarse fuera, esperando. [8]
# Sentir
Nota el peso de la manta, la forma del suelo y cómo estás por dentro. [10]
Trátalo con la amabilidad con la que tratarías a alguien a quien quieres. [10]
# Descanso
Si llega el sueño, que llegue. [6]
[silencio]
# Regreso
No hay prisa por volver. [8]
Mueve solo lo que se quiera mover. [10]
Gira hacia un lado, dobla las rodillas y usa un brazo de almohada. [12]
Al sentarte, deja los ojos entornados un rato más. [10]`};
// Descanso final sin bajar al suelo
SAVASANAS.silla=`# Cuerpo
Apoya la espalda en el respaldo y los dos pies en el suelo. Las manos descansan sobre los muslos. [10]
Si la cabeza pesa, cruza los brazos sobre una mesa y apoya la frente. [8]
Afloja la frente, la mandíbula y la garganta. [8]
Deja que la silla sostenga la pelvis y las piernas. [10]
# Respiración
Que el aire tenga el tamaño que quiera. [8]
Nota el pequeño descanso que hay al final de cada exhalación. [10]
# Mente
Los pensamientos pueden pasar de largo, como gente por la calle. [8]
No hace falta seguir a ninguno. [10]
# Sentir
Nota los pies apoyados, el peso en el asiento y cómo estás por dentro. [10]
Trátalo con la amabilidad con la que tratarías a alguien a quien quieres. [10]
# Descanso
Quédate aquí, sin nada que hacer. [6]
[silencio]
# Regreso
No hay prisa por volver. [8]
Mueve los dedos de las manos y de los pies. [8]
Haz una inhalación más grande y estira los brazos, si te apetece. [10]
Abre los ojos despacio y quédate en la silla un momento antes de levantarte. [10]`;
// Empezar la clase en el suelo: bienvenida y toma de contacto en savasana
APERTURAS.savasana=`Hoy empiezas en el suelo. Túmbate boca arriba, con los pies separados y los brazos a los lados. [8]
Si la zona lumbar lo agradece, dobla las rodillas y apoya los pies. [6]
Antes de moverte, toma contacto con cómo llegas hoy. [6]
No hay que cambiar nada todavía. Solo mirar. [8]`;
const TOMA=`# Cuerpo
Nota los apoyos: talones, piernas, pelvis, espalda, brazos y cabeza. [10]
Fíjate en qué zonas llegan cansadas o tensas y cuáles están a gusto. [10]
# Respiración
Observa la respiración tal como viene: dónde se mueve y a qué ritmo. [10]
Deja que tres exhalaciones salgan largas, por la nariz. [14]
# Mente
Mira cómo llega la mente: rápida, espesa, tranquila. Todo vale. [8]
Deja fuera de la esterilla lo que no haga falta durante la clase. [8]
# Sentir
Pregúntate qué necesitas hoy de la práctica. Quédate con una palabra. [10]
[silencio]
# Regreso
Estira los brazos por encima de la cabeza y alarga todo el cuerpo. [8]
Abraza las rodillas y mécete un poco. Desde aquí empieza a moverse el cuerpo. [12]`;
const est_=(o,m,int)=>({est:o,mom:m});
// Estilo y momento de las secuencias que ya estaban, y su explicación inicial
const EXTRA=[
['vinyasa','manana',`Buenos días. Son unos doce minutos y no hace falta que hayas despertado del todo. [6]\nEmpiezas en el suelo, moviendo la espalda, y terminas de pie. [5]\nUna inhalación para abrir, una exhalación para recoger. [6]\nHazlo pequeño al principio. El cuerpo irá pidiendo más. [8]`],
['hatha','tarde',`Te doy la bienvenida. Si es tu primera clase, no necesitas saber nada. [6]\nVerás posturas básicas de Hatha y te las explicaré antes de hacerlas. [6]\nMira cuando lo necesites y para cuando lo necesites. [6]\nNadie está comparando. Tu postura es la que te permite respirar. [6]\nCierra los ojos un momento y escucha cómo entra y sale el aire. [15]`],
['hatha','mediodia',`Siéntate y sube los hombros hacia las orejas. Déjalos caer. [8]\nHoy la práctica va a los hombros y al cuello, que cargan con la pantalla y con las prisas. [6]\nPrimero mueves la espalda, luego abres el pecho y al final descansas. [6]\nNo tires del cuello con las manos en ningún momento. [5]\nDeja que la barbilla baje un poco y respira hacia la nuca. [15]`],
['hatha','tarde',`Hoy la práctica es para las caderas, con entradas lentas y varias respiraciones en cada lado. [6]\nLos dos lados serán distintos. No hace falta igualarlos. [6]\nSi la rodilla se queja, cambia el ángulo o ponte un cojín debajo. [6]\nA veces, al soltar la cadera, aparece cansancio o emoción. Puede estar ahí. [8]\nNota el peso de la pelvis en el suelo y empieza cuando quieras. [12]`],
['hatha','tarde',`La clase de hoy va hacia la parte de atrás de las piernas. [5]\nEstirar no es tirar. Mantén las rodillas blandas y la espalda larga. [6]\nQuédate siempre un paso antes del límite y dale tiempo. [6]\nInhala para alargar. Exhala para ceder. [12]`],
['vinyasa','manana',`Hoy vas a encender el centro. Será corto y con pausas en la postura del niño. [6]\nEl centro no es solo el abdomen: incluye la espalda, los costados y el suelo pélvico. [6]\nMueve las muñecas en círculos, hacia un lado y hacia otro. [15]\nSi aguantas la respiración, es que toca bajar la intensidad. [6]`],
['vinyasa','tarde',`Esta secuencia prepara un equilibrio: la media luna. [5]\nCada postura anterior enseña una parte: el pie firme, la cadera abierta, el costado largo. [7]\nTen un bloque o un libro grueso a mano. [5]\nCaerse forma parte del trabajo. Vuelve a entrar con curiosidad. [6]\nElige un punto delante de ti y descansa la mirada en él. [12]`],
['hatha','manana',`Hoy vas a abrir el pecho, de menos a más. [5]\nLa espalda se arquea bien cuando las piernas trabajan y el abdomen acompaña. [6]\nEntre extensiones tendrás descansos. No te saltes esos descansos. [6]\nSi notas pinzamiento en la zona lumbar, quédate en la esfinge o en el puente. [6]\nPon las manos en las costillas y nota cómo se abren al respirar. [15]`],
['restaurativo','noche',`Baja la luz si puedes. Esta práctica es para despedir el día. [8]\nCasi todo ocurre en el suelo y sin esfuerzo. [6]\nUsa cojines y mantas sin medida. [6]\nLo que haya quedado por hacer puede esperar fuera de la sala. [8]\nExhala por la boca, como quien empaña un cristal. [12]`]];
const SEC_EST=[
['Yin para las caderas','caderas',1,'Pocas posturas y mucho tiempo en cada una. Ten cojines cerca.',[['Llegar','facil 120'],['Quedarse','mariposa 240','lagarto 150','cisne-dormido 210','nino 60'],['Eco','torsion-tumbada 120','rodillas-pecho 60','savasana 420']],'yin','tarde',`Hoy te propongo Yin para las caderas. [6]\nEstarás entre dos y cuatro minutos en cada postura. [6]\nEntra solo hasta donde la sensación sea clara y tranquila. Luego, quédate. [8]\nPuedes moverte si lo necesitas. La quietud es una invitación, no una orden. [8]\nSi aparece un dolor agudo o un hormigueo, sal despacio. [6]\nPon las manos en la cadera y respira hacia ellas. [20]`],
['Yin para la espalda','espalda',1,'Redondear, extender y girar, siempre con apoyo.',[['Llegar','nino 120'],['Quedarse','esfinge 180','nino 60','oruga 240','banana 150'],['Eco','torsion-tumbada 120','savasana 420']],'yin','noche',`Túmbate un momento y deja que la espalda te cuente cómo viene. [15]\nHoy, en Yin, la llevas en todas las direcciones: hacia delante, hacia atrás, a los lados y en giro. [8]\nNo hay que profundizar. El tiempo hace el trabajo que solemos encargar a la fuerza. [8]\nPrepara un cojín para la frente y otro para las rodillas. [10]\nSuelta el aire y nota cuánto pesa la cabeza. [15]`],
['Yin de invierno','relajacion',2,'Práctica lenta y recogida, para días fríos.',[['Llegar','facil 150'],['Quedarse','libelula 270','oruga 240','silla-montar 150','nino 90','cachorro 120'],['Eco','piernas-pared 300','savasana 540']],'yin','tarde',`Fuera hace frío, o quizá lo traes dentro. Abrígate para esta práctica. [8]\nEl Yin se parece al invierno: por fuera no pasa nada y por debajo todo se prepara. [8]\nHarás pliegues largos y descansos sin prisa. [6]\nTrátate como tratarías a alguien que llega con frío: sin exigir, con una manta. [10]\nNota el lugar más templado de tu cuerpo y quédate cerca. [20]`],
['Kundalini: columna despierta','despertar',1,'Inspirada en el Kundalini. No es una kriya tradicional.',[['Movilizar','ola-sentada 120','facil 30','giros-hombros 90','facil 30','gato 60','vaca 60'],['Activar','estiramiento 45','rodillas-pecho 30','rodillas-brazos 90','nino 45','puente 45'],['Integrar','facil 180','savasana 420']],'kundalini','manana',`Siéntate con la columna larga y las manos en las espinillas. [6]\nHoy mueves la columna con ritmo, y después de cada ejercicio paras a sentir. [7]\nEsa pausa importa tanto como el movimiento. No te la saltes. [6]\nEmpieza lento y deja que la respiración marque la velocidad. [6]\nSi te mareas, para y abre los ojos. [5]\nJunta las palmas en el pecho. Inhala y exhala largo, tres veces. [25]`],
['Kundalini: fuego y calma','fuerza',2,'Inspirada en el Kundalini. Intensa, con pausas marcadas.',[['Calentar','ola-sentada 90','giros-hombros 60','perro-abajo 45'],['Fuego','rana 45','facil 40','brazos-v 90','facil 60','estiramiento 45','rodillas-pecho 40','rodillas-brazos 90'],['Calma','nino 90','facil 180','savasana 540']],'kundalini','tarde',`Hoy hay esfuerzo, y también hay pausas. Las dos partes van juntas. [6]\nEn los brazos en V puedes hacer respiración rápida por la nariz solo si ya la conoces. [7]\nCon embarazo, epilepsia, tensión alta, problemas de corazón o durante la regla si te molesta, respira largo. [8]\nCuando aparezca el «no puedo», mira si es el cuerpo o la costumbre. Si es el cuerpo, baja los brazos. [8]\nCierra los ojos y nota el aire en la punta de la nariz. [20]`],
['Descanso con apoyos','relajacion',1,'Pocas posturas y muchos cojines.',[['Preparar el nido','rodillas-pecho 60','torsion-tumbada 120'],['Descansar','nino 240','mariposa-tumbada 420','piernas-pared 420'],['Silencio','savasana 600']],'restaurativo','noche',`Antes de empezar, reúne cojines, mantas y algo para taparte los ojos. [15]\nEn Restaurativo, los apoyos sostienen y tú descansas. [6]\nSi notas que un músculo trabaja, falta un cojín. [6]\nAjusta todas las veces que quieras. [6]\nNo tienes que relajarte. Basta con estar a gusto. [15]`],
['Fluir con el sol','despertar',2,'Vinyasa clásico, con repeticiones y ritmo de respiración.',[['Calentar','montana 40','brazos-arriba 15','pinza-pie 20','media-pinza 15','plancha 20','cobra 15','perro-abajo 45'],['Fluir','zancada-alta 30','guerrero-2 30','angulo-lateral 30','plancha 20','chaturanga 5','perro-arriba 15','perro-abajo 40','guerrero-1 30','piramide 35','silla 30','pinza-pie 30'],['Bajar','paloma 60','puente 45','torsion-tumbada 60','savasana 420']],'vinyasa','manana',`Ponte de pie, con los pies firmes y las manos sueltas. [6]\nHoy fluimos. Una respiración, un movimiento. [5]\nLa plancha baja se puede hacer con las rodillas en el suelo, y la cobra sustituye al perro boca arriba. [7]\nQuien quiera más, que lo busque en la precisión y no en la prisa. [6]\nInhala, sube los brazos. Exhala, bájalos. Dos veces más. [15]`]];
APP_SEC.forEach((x,i)=>x.push(...EXTRA[i])); APP_SEC.unshift(...SEC_EST);

// Nidra en una línea yin y compasiva: invitar, dar opciones y no exigir
const PIEZAS_C={
'Hacer nido':`Prepárate un lugar en el que te apetezca estar. [10]
Puede ser boca arriba, de lado o con la espalda apoyada. [8]
Quizá un cojín bajo las rodillas, una manta encima, algo suave junto a la cara. [12]
Tómate todo el tiempo que haga falta. Acomodarse ya es la práctica. [15]
Los ojos pueden cerrarse, entornarse o quedarse abiertos. [8]
Y en cualquier momento puedes moverte, cambiar de postura o dejar de escucharme. [10]`,
'Permiso para descansar':`Aquí no hay nada que hacer bien. [10]
Si te duermes, descansas. Si te quedas en vela, también. [10]
Si te pierdes, mi voz seguirá cerca, y no hace falta alcanzarla. [10]
Quizá haya una parte de ti que sigue de guardia. [8]
Puedes darle las gracias. Te ha cuidado mucho tiempo. [10]
Y decirle que, durante un rato, puede sentarse. [15]`,
'Un deseo amable':`Si te apetece, pregúntate qué te haría bien escuchar hoy. [15]
No un propósito ni una tarea. Algo que te diría alguien que te quiere. [15]
Si llega una frase, déjala cerca. [10]
Si no llega nada, quédate con esta: tengo derecho a descansar. [20]`,
'El cuerpo, con cariño':`Voy a acompañarte por el cuerpo. Puedes seguirme o quedarte donde estés a gusto. [10]
Quizá notes los pies. Todo lo que han andado. [10]
Si quieres, dales las gracias y déjalos descansar. [10]
Las piernas, que sostienen sin que se lo pidas. [12]
La cadera, ancha, apoyada. [12]
El vientre, que puede estar blando. Aquí nadie lo mira. [15]
La espalda, y todo lo que ha cargado. El suelo puede llevarlo un rato. [15]
El pecho, que se abre y se cierra a su medida. [15]
Los hombros. [8]
Los brazos, y las manos, que tanto hacen por los demás. [12]
Que ahora las manos no tengan nada que sujetar. [12]
La garganta, con lo dicho y con lo callado. [12]
La cara, que puede dejar de poner cara. [15]
La cabeza, sostenida. [10]
Si hay algún lugar que hoy prefieres no visitar, pasa de largo. También eso es cuidarte. [12]
Y ahora el cuerpo entero, tal como ha venido. [20]`,
'Respirar en compañía':`La respiración lleva contigo desde el primer día. [10]
No hace falta mejorarla. [8]
Quizá la notes en la nariz, en las costillas o en el vientre. Quédate donde sea más agradable. [20]
Al entrar, el aire trae algo. Al salir, deja sitio. [20]
Si te ayuda, puedes decir por dentro: aquí, al inhalar. Y al exhalar: descanso. [40]
Aquí. [12]
Descanso. [40]
Suelta las palabras cuando ya no las necesites. [20]`,
'Sostener lo que hay':`Quizá haya algo en ti que hoy pesa un poco. [10]
No hace falta nombrarlo ni arreglarlo. [10]
Si te resulta demasiado, vuelve al contacto con la manta y quédate ahí. [12]
Si te parece bien, pon una mano donde lo notes, o imagina que la pones. [15]
Como harías con un animal pequeño que se ha asustado. [15]
Sin apretar. Sin pedirle que se vaya. [15]
Puedes decirle: te veo. [15]
Puedes decirle: aquí tienes compañía, estoy contigo. [20]
Y a la vez, en otro lugar del cuerpo, busca algo que esté bien. Una mano templada, un pie tranquilo. [20]
Deja que las dos cosas quepan. Lo que pesa y lo que está en calma. [30]`,
'Volver sin prisa':`En algún momento, sin que sea ahora mismo, irás volviendo. [15]
Si vas a dormir, puedes quedarte aquí y dejar que mi voz se apague. [15]
Si toca regresar, empieza por notar el calor que se ha juntado bajo la manta. [15]
El sonido más cercano. [10]
El peso de tu mano. [10]
Quizá los dedos quieran moverse. Quizá todavía no. [15]
Recuerda la frase amable, si la había, y guárdatela para luego. [15]
Cuando te apetezca, estírate, bosteza, hazte un ovillo. [15]
Incorpórate por el camino más blando. [12]
Y antes de levantarte, mira algo de esta sala que te guste. [12]
Gracias por haberte cuidado este rato.`};
NIDRA.forEach(g=>g.linea='clasica');
NIDRA.unshift(
{id:'app-orilla',linea:'compasiva',name:'Un sitio a tu lado',sub:'Autocompasión para días difíciles. Todo son invitaciones.',blocks:['Hacer nido','Permiso para descansar','Un deseo amable','El cuerpo, con cariño','Respirar en compañía','Sostener lo que hay',['El banco junto al río',`Si te apetece una imagen, aquí hay una. Si no, quédate con la respiración. [10]
Hay un banco de madera junto a un río tranquilo. [12]
Está al sol o a la sombra, como te guste más. [12]
Te sientas. El agua pasa sin preguntarte nada. [20]
Al rato notas que hay alguien a tu lado. Eres tú, con muchos años más. [15]
No tiene prisa. Te mira con ternura, como quien ya sabe que ibas a llegar. [20]
Quizá te diga algo. Quizá solo se quede ahí. [40]
Puedes apoyarte un poco. [25]
El río sigue. El sol se mueve. No te has perdido nada. [40]
Cuando se marche, deja el banco templado. Puedes volver cuando quieras. [20]`],'Volver sin prisa']},
{id:'app-raices',linea:'compasiva',name:'Tierra en invierno',sub:'Línea yin: quietud, oscuridad amable y descanso profundo.',blocks:['Hacer nido','Permiso para descansar',['Caer despacio',`Nota el lugar del cuerpo que más pesa. [12]
Deja que ese peso invite a lo que tiene cerca. [15]
Como la nieve cuando se posa, sin elegir dónde. [15]
Cada exhalación te deja un poco más abajo, y abajo hay suelo. [20]
Siempre hay suelo. [20]`],'El cuerpo, con cariño',['Bajo la tierra',`Imagina, si quieres, un campo en invierno. [12]
Por arriba parece que no ocurre nada. [12]
Por debajo, la tierra guarda el calor del verano. [15]
Ahí dentro hay una semilla. Nadie le pide que crezca hoy. [20]
La oscuridad que la rodea es blanda. La abriga. [20]
Quizá una parte de ti necesite un invierno así. [25]
Sin dar fruto. Sin dar explicaciones. [25]
Hay lluvia, muy arriba. Llega hasta aquí convertida en humedad y silencio. [30]
La semilla no sabe cuándo será primavera. Descansa igual. [60]
Quédate en esta tierra oscura el tiempo que te haga bien. [90]
Nada de lo que está vivo florece todo el año. [40]`],'Respirar en compañía','Volver sin prisa']});
Object.assign(PIEZAS_C,{'Abrir el tema':`(Campana) [12]
Te doy la bienvenida a este rato de yoga nidra. [6]
Hoy lo dedicas a: escribe aquí el tema. [8]
Explica qué significa para ti, con dos o tres frases sencillas. [8]
Cuenta por qué a veces cuesta. [8]
Di qué cambia cuando nos lo permitimos. [10]
No hay que entenderlo todo. Basta con dejar que las palabras se posen. [10]`,
'Frase que acompaña':`Te ofrezco una frase para hoy. Puedes tomarla, cambiarla o dejarla pasar. [8]
Hay sitio para mí, tal como soy. [12]
Hay sitio para mí, tal como soy. [12]
Hay sitio para mí, tal como soy. [15]`});
NIDRA.unshift({id:'app-manta',linea:'compasiva',name:'La manta',sub:'Dedicada a recibir. Una frase que vuelve y una sola imagen de principio a fin.',blocks:[
['Recibir',`(Campana) [12]
Te doy la bienvenida a este rato de yoga nidra. [6]
Hoy lo dedicas a recibir. [8]
A muchas personas nos resulta más fácil dar. [5]
Damos tiempo, damos oído, damos la última ración. [6]
Y cuando alguien nos ofrece algo, decimos: no hacía falta. [8]
Recibir puede dar vergüenza, porque nos deja ver que también necesitamos. [8]
Pero una taza que solo sirve acaba seca. [8]
Necesitar no te hace menos. Te acerca a los demás. [10]
Hoy no tienes que devolver nada. [8]
Durante un rato, el cuidado viene hacia ti. [12]`],
'Hacer nido',
['La frase',`Te ofrezco una frase para hoy. Puedes tomarla, cambiarla o dejarla pasar. [8]
Hay sitio para mí, tal como soy. [12]
Hay sitio para mí, tal como soy. [12]
Hay sitio para mí, tal como soy. [15]
Que se quede cerca, como quien se sienta en la misma habitación. [12]`],
['Una manta tejida',`Imagina que alguien ha tejido una manta para ti. [10]
No sabes cuándo empezó. Pensaba en ti mientras lo hacía. [12]
Es del color que te descansa. [12]
Ahora la extiende, despacio, empezando por los pies. [12]
La lana llega a los tobillos y a las pantorrillas. Pesa lo justo. [15]
Cubre las rodillas, que han doblado y estirado tantos días. [12]
Sube por los muslos y la cadera, y ahí se detiene un momento. [15]
El vientre queda abrigado, y puede ablandarse. [15]
Llega al pecho sin apretarlo. Debajo, el corazón sigue a lo suyo. [18]
Cae sobre los hombros. [10]
Baja por un brazo hasta la mano. Y por el otro, hasta la otra mano. [15]
Dos dedos la ajustan bajo la barbilla, como se hace con quien ya casi duerme. [15]
Queda fuera la cara, con el aire fresco. [12]
Y todo lo demás, a cubierto. [25]`],
['El aire, sin pedirlo',`Mira qué poco has hecho para que llegue el aire. [12]
Llega. [10]
No pregunta si te lo has ganado. [15]
Cada inhalación es algo que recibes. [20]
Cada exhalación, un modo de decir: gracias, ya está. [20]
La manta sube un poco. La manta baja un poco. [30]
Quédate con ese vaivén. [45]
Hay sitio para mí, tal como soy. [20]`],
['Los hilos',`Si te acercas, verás que la manta está hecha de hilos distintos. [12]
Cada hilo es un gesto que alguien tuvo contigo. [12]
Quizá uno sea de alguien que te esperó. [18]
Otro, de quien te guardó un plato caliente. [18]
Otro, de una persona desconocida que te sonrió en un mal día. [18]
Puede que aparezca un gesto concreto. Si llega, deja que te alcance otra vez. [30]
Y si no llega ninguno, o si duele mirar, vuelve al peso de la lana. Con eso basta. [20]
Hay hilos que has puesto tú. [12]
Las veces que te levantaste. Las veces que pediste ayuda. Las veces que paraste. [25]
También hay algún nudo, y algún punto que se escapó. [12]
La manta abriga igual. [25]`],
['Quedarse debajo',`Ahora no hace falta mirar nada más. [12]
La manta sabe estar sin ti. [15]
Tú puedes no saber nada durante un rato. [60]
Descansa. [90]
Todavía queda tiempo. [60]
Hay sitio para mí, tal como soy. [12]
Hay sitio para mí, tal como soy. [12]
Hay sitio para mí, tal como soy. [25]`],
['Doblar la manta',`Poco a poco, la voz vuelve a traerte sonidos. [12]
Alguno de esta sala. Alguno de la calle. [12]
Nota el peso del cuerpo y el calor que se ha quedado contigo. [15]
Mueve los dedos, si les apetece. [12]
Bosteza, suspira, estírate dentro del abrigo. [15]
Gira hacia el lado que prefieras y recógete ahí. [20]
Nota qué ha cambiado, aunque sea poco. [15]
Cuando quieras, siéntate con los ojos cerrados o la mirada baja. [15]
Imagina que doblas la manta y la guardas donde puedas encontrarla. [15]
Y si hoy alguien te ofrece algo, prueba a decir solo: gracias. [12]
Hay sitio para mí, tal como soy. [12]
(Campana) [10]`]]});

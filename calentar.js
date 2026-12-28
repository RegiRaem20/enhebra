/* Cómo empieza una clase: postura de apertura, calentamiento articular que sale de ella,
   y textos (apertura y savasana) escritos a partir de la clase real. app.js usa todo esto. */

/* Las posturas desde las que se puede abrir. cal: flujos de calentamiento, por orden de prioridad */
const INICIOS={
 facil:{n:'Sukhasana',d:'Sentada fácil',cal:['cal-facil-columna','cal-facil-alto','cal-facil-cadera','cal-cuatro']},
 montana:{n:'Tadasana',d:'De pie',cal:['cal-pie-alto','cal-pie-base','cal-pie-cadera','cal-cuatro']},
 'savasana-inicio':{n:'Savasana',d:'Boca arriba',cal:['cal-suelo-piernas','cal-suelo-columna','cal-cuatro']},
 heroe:{n:'Héroe',d:'De rodillas',cal:['cal-rod-columna','cal-rod-brazos','cal-rod-cadera']},
 nino:{n:'Balasana',d:'Postura del niño',cal:['cal-nino-columna','cal-nino-hombros','cal-nino-cadera']},
 'silla-sentada':{n:'En la silla',d:'Con los pies en el suelo',cal:['silla-llegar'],silla:1}
};
const CAMBIA_LADO='Cambia de lado en la segunda vuelta.';
const CALOR={
 'cal-facil-alto':{n:'Cuello, hombros y brazos',d:'Desde sukhasana',t:60,rep:2,nota:CAMBIA_LADO+' Gira también las muñecas, despacio, hacia dentro y hacia fuera.',ids:['facil','cuello','giros-hombros','aguila-sentada','sentada-brazos']},
 'cal-facil-columna':{n:'Columna en todas las direcciones',d:'Desde sukhasana',t:60,rep:2,nota:CAMBIA_LADO+' Mueve con la respiración, sin llegar al límite.',ids:['circulos-sentada','ola-sentada','lateral-sentada','sabio']},
 'cal-facil-cadera':{n:'Tobillos, rodillas y caderas',d:'Desde sukhasana',t:60,rep:2,nota:CAMBIA_LADO+' Con las piernas estiradas, dibuja círculos con los tobillos.',ids:['baston','acunar','mariposa']},
 'cal-cuatro':{n:'Muñecas, columna y caderas',d:'A cuatro apoyos',t:70,rep:2,nota:CAMBIA_LADO+' Antes de empezar, balancea el peso sobre las manos para despertar las muñecas.',ids:['mesa','gato','vaca','mesa-pierna','hilo-aguja','nino']},
 'cal-pie-base':{n:'Pies, tobillos y rodillas',d:'Desde tadasana',t:45,rep:2,nota:'Sube y baja los talones, y dobla y estira las rodillas, con un movimiento pequeño.',ids:['montana','puntillas','cuclillas-brazos','montana']},
 'cal-pie-alto':{n:'Hombros y columna, de pie',d:'Desde tadasana',t:55,rep:2,nota:CAMBIA_LADO+' Empieza con unos círculos de hombros y de muñecas.',ids:['brazos-arriba','luna-pie','dedos-arriba','muneca-trapo']},
 'cal-pie-cadera':{n:'Caderas y piernas, de pie',d:'Desde tadasana',t:55,rep:2,nota:'Cambia de pierna en la segunda vuelta. Con la rodilla arriba, dibuja círculos desde la cadera.',ids:['rodilla-pie','estrella','media-pinza','muneca-trapo']},
 'cal-suelo-piernas':{n:'Tobillos, rodillas y caderas',d:'Desde savasana, boca arriba',t:60,rep:2,nota:'Cambia de pierna en la segunda vuelta. Con la rodilla al pecho, gira el tobillo en círculos.',ids:['estirada','rodilla-pecho','medio-bebe','rodillas-pecho']},
 'cal-suelo-columna':{n:'Pelvis, columna y hombros',d:'Desde savasana, boca arriba',t:60,rep:2,nota:'Sube y baja la pelvis vértebra a vértebra. Al subir, lleva los brazos por encima de la cabeza.',ids:['descanso-constructivo','limpiaparabrisas','puente','rodillas-pecho']},
 'cal-rod-brazos':{n:'Pies, hombros y brazos',d:'Desde la postura del héroe',t:55,rep:2,nota:'En los dedos de los pies quédate poco. Gira las muñecas con los brazos arriba.',ids:['heroe','dedos-pies','rodillas-brazos','nino']},
 'cal-rod-columna':{n:'Costados y columna',d:'Desde la postura del héroe',t:60,rep:2,nota:CAMBIA_LADO,ids:['media-luna-rodillas','gato','vaca','hilo-aguja']},
 'cal-rod-cadera':{n:'Caderas y centro',d:'Desde la postura del héroe',t:55,rep:2,nota:'Cambia de pierna en la segunda vuelta. Haz círculos con la rodilla antes de estirar.',ids:['mesa','mesa-pierna','rodilla-nariz','cachorro']},
 'cal-nino-columna':{n:'Ola desde el niño',d:'Desde balasana',t:55,rep:2,nota:'Inhala al subir y exhala al volver. Reparte el peso por toda la mano para despertar las muñecas.',ids:['nino','mesa','gato','vaca','nino']},
 'cal-nino-hombros':{n:'Hombros y espalda alta',d:'Desde balasana',t:55,rep:2,nota:CAMBIA_LADO,ids:['mesa','hilo-aguja','cachorro','nino']},
 'cal-nino-cadera':{n:'Caderas y tobillos',d:'Desde balasana',t:55,rep:2,nota:'Cambia de pierna en la segunda vuelta. Con la pierna atrás, gira el tobillo en círculos.',ids:['mesa','mesa-pierna','rodilla-nariz','nino']}
};
const CAL_N=new Set([...Object.values(CALOR).map(v=>v.n),'Llegar en silla']);
/* Desde qué postura abre la app cada tema o emoción, si no se elige otra */
const ABRE={caderas:'facil savasana-inicio',espalda:'nino savasana-inicio',hombros:'facil heroe',fuerza:'montana nino',equilibrio:'montana',flexibilidad:'heroe savasana-inicio',relajacion:'savasana-inicio nino',despertar:'savasana-inicio montana',principiantes:'facil',piernas:'montana savasana-inicio',pies:'heroe montana',rodillas:'montana savasana-inicio','rodillas-cuidar':'savasana-inicio facil',abdomen:'savasana-inicio facil',brazos:'heroe nino',ansiedad:'nino facil',estres:'facil savasana-inicio',tristeza:'nino savasana-inicio',enfado:'montana heroe',miedo:'montana',duelo:'savasana-inicio nino',soltar:'nino savasana-inicio',confianza:'montana heroe',alegria:'montana facil',gratitud:'heroe facil',compasion:'nino savasana-inicio'};
/* Posturas que, aunque no cansan, piden llegar con el cuerpo caliente */
const HONDAS=new Set('paloma paloma-bloque paloma-cinturon paloma-real cisne-dormido cisne-apoyo lagarto lagarto-antebrazos media-apertura media-apertura-bloques espagat espagat-bloques guirnalda cuclillas-bloque cuclillas-girada cuadrado cordones cara-vaca ciervo dragon dragon-alado dragon-girado rana-yin rana-abajo media-rana-abajo silla-montar media-silla heroe-tumbado heroe-bloque foca camello camello-suave camello-bloques camello-pared medio-camello puerta angulo-sentado abiertas-tumbada pinza-sentada pinza-pie pinza-cinturon cabeza-rodilla cabeza-rodilla-girada marichi tortuga loto medio-loto garza caracol rueda rey-arturo'.split(' '));

/* ---------- Textos ---------- */
const LLEGA={
facil:`Te doy la bienvenida. Siéntate en sukhasana, con las piernas cruzadas y algo de altura bajo la pelvis si las rodillas quedan altas. [8]
Reparte el peso entre los dos isquiones y deja que la columna crezca desde ahí. [8]
Apoya las manos en los muslos. Suelta los hombros, la mandíbula y el entrecejo. [8]
Cierra los ojos, o deja la mirada baja. Ya has llegado. [8]`,
montana:`Te doy la bienvenida. Colócate de pie, en tadasana, con los pies separados al ancho de la cadera. [8]
Separa los dedos de los pies y reparte el peso entre talones y bases de los dedos. [8]
Desde esa base, deja que crezcan las piernas, la espalda y la nuca. Los brazos cuelgan. [8]
Cierra los ojos, o fija la mirada en un punto. Nota el pequeño balanceo del cuerpo. [10]`,
'savasana-inicio':`Te doy la bienvenida. Túmbate boca arriba, con los pies separados y los brazos a los lados. [8]
Si la zona lumbar lo agradece, dobla las rodillas y apoya los pies. [6]
Deja que el suelo haga el trabajo de sostenerte. [8]
Cierra los ojos, o deja la mirada quieta en el techo. [6]`,
heroe:`Te doy la bienvenida. Siéntate de rodillas, sobre los talones. Si las rodillas o los empeines se quejan, pon un bloque o una manta debajo. [8]
Nota el peso en las piernas y cómo la columna sube con facilidad. [8]
Deja las manos sobre los muslos y ablanda el vientre. [8]
Cierra los ojos, o deja la mirada baja. Ya has llegado. [8]`,
nino:`Te doy la bienvenida. Lleva la pelvis hacia los talones y la frente al suelo, o sobre un cojín. Llegas en la postura del niño. [8]
Separa las rodillas lo que necesites y deja los brazos donde descansen mejor. [8]
Aquí no hay nada que mirar ni nada que hacer bien. [8]
Suelta el peso de la cabeza y afloja la mandíbula. [8]`,
'silla-sentada':`Te doy la bienvenida. Siéntate hacia el centro de la silla, con los dos pies bien apoyados. [8]
Si los pies no llegan, pon un bloque o un cojín debajo. [6]
Deja que la espalda crezca sin apoyarla en el respaldo, y suelta los hombros. [8]
Cierra los ojos, o deja la mirada baja. Ya has llegado. [8]`};
const RESPIRA={
'':`Lleva la atención al aire, sin cambiarlo todavía. Nota por dónde entra y hasta dónde llega. [10]
Con cada inhalación haces un poco de sitio. Con cada exhalación sueltas lo que traías puesto. [10]
Haz tres respiraciones más, a tu ritmo. [18]`,
nino:`Lleva el aire hacia la espalda. Nota cómo se ensanchan las costillas por detrás. [10]
Con cada exhalación, la pelvis pesa un poco más hacia los talones. [10]
Haz tres respiraciones más, a tu ritmo. [18]`};
/* Qué es la clase y cómo cuidarse en ella, según el tipo de yoga */
const POR_EST={
hatha:[`La práctica de hoy es Hatha: posturas sostenidas, con tiempo para entrar, estar y salir. [6]`,`En cada postura puedes hacerte tres preguntas: dónde apoyo, dónde sobra esfuerzo y cómo respiro. [8]
Si algo duele o te corta la respiración, deshaz un poco. Eso también es practicar. [6]`],
vinyasa:[`La práctica de hoy es Vinyasa: cada movimiento va unido a una inhalación o a una exhalación. [6]`,`La respiración marca el paso. Si se acelera o se corta, baja una marcha. [6]
Puedes descansar en la postura del niño siempre que quieras, sin pedir permiso. [6]`],
yin:[`La práctica de hoy es Yin: pocas posturas, cerca del suelo, y varios minutos en cada una. [6]`,`Entra hasta la primera sensación clara y párate ahí. Después, busca quietud y dale tiempo. [8]
Una sensación sorda y amplia es bienvenida. Un dolor agudo, eléctrico o un hormigueo es señal de salir. [8]`],
kundalini:[`La práctica de hoy se inspira en el Kundalini: movimiento repetido, respiración y pausas para sentir el efecto. [6]`,`Si te mareas, para, abre los ojos y respira normal. [6]
Con embarazo, epilepsia, tensión alta o problemas de corazón, respira siempre largo y despacio, nunca rápido. [8]`],
restaurativo:[`La práctica de hoy es restaurativa: posturas largas en las que los apoyos hacen el trabajo. [6]`,`Una postura está bien colocada cuando podrías quedarte diez minutos en ella sin sostener nada. [8]
Tómate el tiempo de ajustar. Un pliegue de manta puede cambiarlo todo. [8]`],
ashtanga:[`La práctica de hoy sigue el orden del Ashtanga: se repite, se cuenta y se respira. [6]`,`Mantén la respiración audible y pareja. Es ella quien dice si vas deprisa. [6]
Dobla las rodillas y usa las variantes que necesites. La serie se adapta a ti, no al revés. [6]`],
iyengar:[`La práctica de hoy es de estilo Iyengar: pocas posturas, construidas con detalle desde la base. [6]`,`Ten cerca bloques, cinturón y pared. Usarlos forma parte del método. [6]
Si pierdes la forma, sal, respira y vuelve a construirla. [6]`],
suave:[`La práctica de hoy es suave: movimientos pequeños, pausas frecuentes y apoyos siempre que ayuden. [6]`,`Haz la mitad de lo que crees que puedes. Suele ser suficiente. [6]
Puedes parar, sentarte o saltarte una postura en cualquier momento. [6]`],
otro:[`Hoy tienes un rato para moverte, respirar y escucharte. [6]`,`Si algo duele o te corta la respiración, deshaz un poco. Eso también es practicar. [6]`]};
/* Tema o emoción. h: de qué va hoy (3 frases) · i: intención · s: cómo vuelve en savasana (2 frases) */
const POR_TEMA={
despertar:{h:`Es una clase para despertar: para que el cuerpo entre en el día sin sobresaltos. [6]
Primero se mueve lo pequeño, después lo grande, y la energía llega sola. [6]
No hace falta traer ganas. Suelen aparecer por el camino. [6]`,i:`Piensa en cómo te gustaría sentirte al salir de aquí. Elige una palabra. [12]`,s:`Nota lo que se ha despertado: calor, espacio, ganas. [10]
Guarda un poco de esa claridad para el resto del día. [10]`},
espalda:{h:`Hoy la atención va a la espalda, desde la pelvis hasta la nuca. [6]
Vas a moverla en todas sus direcciones: redondear, extender, inclinar y girar. [6]
Una espalda a gusto necesita movilidad, y también un centro y unas piernas que la ayuden. [6]`,i:`Lleva la atención a la zona de la espalda que más pide hoy. Practica para ella. [12]`,s:`Nota la espalda entera sobre el suelo. Compárala con la que traías al llegar. [10]
Deja que cada vértebra tenga su sitio, sin ordenarlas tú. [10]`},
caderas:{h:`Hoy la atención va a las caderas: por delante, por los lados y por detrás. [6]
Pasan muchas horas en la misma posición. Les vas a dar otras, primero en movimiento y después con calma. [6]
Nada de forzar rodillas. Si la rodilla protesta, el trabajo no está llegando a la cadera. [6]`,i:`Donde las caderas aprietan suele haber algo de prisa. Practica para darte tiempo. [12]`,s:`Nota las ingles, los glúteos y el peso de los muslos. [10]
Hay más sitio en la pelvis. Deja que la respiración lo ocupe. [10]`},
hombros:{h:`Hoy la atención va a los hombros y al cuello, donde se queda buena parte del día. [6]
Vas a moverlos en círculo, abrir el pecho y dar espacio entre los omóplatos. [6]
Cada vez que notes los hombros cerca de las orejas, suéltalos. Pasará más de una vez. [6]`,i:`Piensa en algo que estés cargando y que hoy puedas dejar fuera de la esterilla. [12]`,s:`Nota el peso de los brazos y cómo se separan los hombros del cuello. [10]
Lo que cargabas al llegar sigue fuera. Por ahora no hace falta recogerlo. [10]`},
fuerza:{h:`Es una clase de fuerza: piernas, centro y brazos, con pausas para recuperar. [6]
Vas a sostener un poco más de lo cómodo y un poco menos de lo que te rompe la respiración. [6]
La fuerza que buscas es la que se mantiene mientras respiras. [6]`,i:`Recuerda algo que hayas sostenido últimamente. Hoy se nota cuánta fuerza tienes. [12]`,s:`Nota el calor en los músculos y cómo ahora no tienen nada que hacer. [10]
Descansar también construye la fuerza. [10]`},
equilibrio:{h:`Hoy la atención va al equilibrio, y el equilibrio empieza en los pies. [6]
Primero despiertas la base y el centro, y después levantas una pierna. [6]
Tambalearse es parte del trabajo. Ten una pared cerca si te da tranquilidad. [6]`,i:`Practica con curiosidad: cada vez que te caigas de una postura, vuelve a entrar. [12]`,s:`Nota las plantas de los pies, que han trabajado tanto. Ahora no sostienen nada. [10]
Todo el cuerpo está apoyado. No hay equilibrio que guardar. [10]`},
flexibilidad:{h:`Es una clase para ganar espacio: detrás de las piernas, en las caderas y en los costados. [6]
Antes de estirar, calientas. El cuerpo cede mejor cuando está caliente y no tiene prisa. [6]
Dobla las rodillas siempre que lo necesites. Importa más la espalda larga que llegar al suelo. [6]`,i:`Practica para hacer sitio, no para llegar. [12]`,s:`Nota el espacio que ha quedado en las piernas y en los costados. [10]
Es tuyo aunque mañana el cuerpo amanezca distinto. [10]`},
relajacion:{h:`Es una clase para bajar el ritmo. Habrá movimiento, pero sin prisa y sin metas. [6]
Las posturas irán siendo cada vez más quietas y más cerca del suelo. [6]
Si en algún momento solo te apetece tumbarte, esa es tu postura. [6]`,i:`Durante este rato no hay nada que resolver. Practica para descansar. [12]`,s:`Nota lo despacio que va todo ahora. [10]
Este ritmo también es tuyo. Puedes volver a él cuando lo necesites. [10]`},
principiantes:{h:`Es una clase para empezar: posturas sencillas, explicadas con calma. [6]
Habrá siempre una opción más fácil. Elegirla es saber practicar. [6]
Si te pierdes, vuelve a la respiración y únete en la postura siguiente. [6]`,i:`Practica con la curiosidad de la primera vez, aunque no lo sea. [12]`,s:`Nota qué partes del cuerpo has descubierto hoy. [10]
Has hecho una clase entera. Con eso basta. [10]`},
piernas:{h:`Hoy la atención va a las piernas: fuerza por delante y espacio por detrás. [6]
Despiertas tobillos, rodillas y caderas antes de pedirles que sostengan. [6]
Entre esfuerzo y esfuerzo tendrás un momento para soltarlas. [6]`,i:`Piensa en todos los sitios a los que te han llevado tus piernas. Practica para ellas. [12]`,s:`Nota el peso de los muslos, las pantorrillas y los talones. [10]
Han hecho mucho. Ahora las sostiene el suelo. [10]`},
pies:{h:`Hoy la atención va a los pies y a los tobillos, la base de todo lo que haces de pie. [6]
Vas a mover los dedos, girar los tobillos y repartir el peso con cuidado. [6]
Cuando los pies despiertan, las rodillas y las caderas lo agradecen. [6]`,i:`Practica como si pisaras por primera vez. [12]`,s:`Nota las plantas de los pies: quizá haya calor, hormigueo suave o más espacio entre los dedos. [10]
Deja que caigan hacia fuera, sin sostenerlos. [10]`},
rodillas:{h:`Es una clase para dar fuerza a lo que sostiene las rodillas: muslos, glúteos y pies. [6]
La rodilla mira siempre hacia donde miran los dedos del pie. [6]
Trabaja en el recorrido que sientas cómodo. Si hay dolor, reduce o sal. [6]`,i:`Practica con paciencia. Las articulaciones agradecen la constancia más que la intensidad. [12]`,s:`Nota las rodillas sueltas, sin peso encima. [10]
Deja que el calor de la práctica las acompañe un rato. [10]`},
'rodillas-cuidar':{h:`Es una clase para cuidar las rodillas: sin apoyarlas en el suelo y sin doblarlas del todo. [6]
El movimiento llegará a las caderas, a los tobillos y a la espalda, que también las ayudan. [6]
Usa mantas y apoyos sin ahorrar. Si hay dolor, sal de la postura. [6]`,i:`Practica con la amabilidad con la que tratarías a alguien que se está recuperando. [12]`,s:`Pon un cojín bajo las rodillas si te alivia, y nota cómo descansan. [10]
Hoy las has cuidado. Quédate con esa sensación. [10]`},
abdomen:{h:`Hoy la atención va al centro: abdomen, costados y la parte profunda de la espalda. [6]
El centro trabaja mejor cuando exhalas y recoges, sin meter tripa ni bloquear el aire. [6]
Entre serie y serie, descansas. El vientre también necesita ablandarse. [6]`,i:`Practica para sentir desde dónde te sostienes. [12]`,s:`Ablanda el vientre. Deja que suba y baje sin sujetarlo. [10]
Nota el apoyo que hay ahora por dentro, incluso en reposo. [10]`},
brazos:{h:`Hoy la atención va a los brazos, las muñecas y los hombros. [6]
Antes de cargar peso en las manos, las despiertas con calma. [6]
Reparte el peso por toda la mano. Si las muñecas se quejan, apoya antebrazos o puños. [6]`,i:`Piensa en todo lo que hacen tus manos en un día. Practica para agradecérselo. [12]`,s:`Nota las palmas abiertas y los dedos sueltos. [10]
Las manos no tienen que coger ni que hacer nada. [10]`},
otra:{h:`Esta clase es un rato para ti, para moverte y respirar sin prisa. [6]
Empezarás por movimientos pequeños e irás haciéndolos más grandes. [6]
Al final habrá tiempo para que todo se asiente. [6]`,i:`Elige una palabra para hoy y vuelve a ella cuando te distraigas. [12]`,s:`Nota lo que ha cambiado desde que llegaste, aunque sea poco. [10]
Recuerda la palabra con la que empezaste, si elegiste una. [10]`},
ansiedad:{h:`Esta clase acompaña a la ansiedad. No intentes quitarla: dale un suelo. [6]
Harás posturas cercanas al suelo, con ritmo regular y sin sorpresas. [6]
Puedes tener los ojos abiertos toda la clase y parar cuando quieras. [6]`,i:`Nota ahora mismo tres puntos del cuerpo que tocan el suelo. Ese es tu sitio seguro para volver. [14]`,s:`Vuelve a los puntos de apoyo del principio. Siguen ahí. [10]
Si queda algo de prisa por dentro, puede descansar contigo. [10]`},
estres:{h:`Hoy vas a aflojar el estrés donde se suele quedar: mandíbula, hombros, espalda y manos. [6]
Primero aprietas un poco para reconocer la tensión, y luego sueltas. [6]
La única tarea es soltar un momento antes de lo habitual. [6]`,i:`Imagina que dejas la lista de pendientes junto a la puerta. Seguirá ahí al salir. [12]`,s:`Recorre mandíbula, hombros y manos, y suelta lo que quede. [10]
Los pendientes siguen junto a la puerta. Todavía no hay que recogerlos. [10]`},
tristeza:{h:`Esta clase hace sitio a la tristeza, si está. Y si no está, también tienes sitio. [6]
Habrá posturas que recogen y otras que abren el pecho, siempre despacio. [6]
Si aparecen lágrimas, no interrumpen nada. [6]`,i:`Pon una mano en el pecho, si te apetece, y dile a lo que haya: puedes estar. [14]`,s:`Nota el pecho y la garganta, sin pedirles nada. [10]
Lo que sientas cabe aquí y no tienes que sostenerlo a solas: el suelo te sostiene. [10]`},
enfado:{h:`Esta clase da cauce al enfado. Es energía, y la energía se puede mover. [6]
Trabajarás con piernas y centro, con exhalaciones claras, y después habrá una bajada larga. [6]
Fuerza sí, daño no. Si una postura duele, afloja. [6]`,i:`Pregúntate qué está protegiendo tu enfado. No hace falta responder ahora. [14]`,s:`Nota el calor que queda y cómo se va extendiendo hasta apagarse. [10]
Lo que era importante sigue siéndolo. Ahora puedes mirarlo con más calma. [10]`},
miedo:{h:`Hoy practicas con el miedo de la mano, sin empujarlo. [6]
Buscarás lo firme: los pies, las piernas y la pared si te ayuda. [6]
Cada postura tendrá una salida clara y sabrás cuánto queda. [6]`,i:`Avanza solo hasta donde puedas seguir respirando. Esa es la medida de hoy. [12]`,s:`Nota lo firme que es el suelo debajo de ti. [10]
Has avanzado a tu paso. Ese paso vale. [10]`},
duelo:{h:`Esta práctica es para los días de despedida, sea de quien sea o de lo que sea. [6]
El cuerpo también se despide, y a veces se cansa mucho. Hoy lo mueves poco y lo abrigas bien. [6]
No hay una forma correcta de estar aquí. [6]`,i:`Si aparece un recuerdo, puede quedarse un rato. Si no quieres mirarlo, vuelve a la respiración. [14]`,s:`Deja que lo que echas de menos esté cerca, si quiere, o que descanse también. [10]
No tienes que despedirte de nada hoy. [10]`},
soltar:{h:`Esta clase va de soltar el control. Se practica con el cuerpo, no con la cabeza. [6]
Habrá movimiento repetido, para que la mente deje de dirigir, y pausas para notar. [6]
No tienes que decidir qué vas a soltar. El cuerpo suele saberlo antes. [6]`,i:`Aprieta los puños, nota el esfuerzo y ábrelos despacio. Practica con esa diferencia. [14]`,s:`Deja las palmas hacia arriba, abiertas. [10]
Nota lo que ocurre cuando no diriges nada. [10]`},
confianza:{h:`Esta clase va de confianza: repetir algo hasta que el cuerpo lo reconozca como suyo. [6]
Habrá posturas firmes y alguna que te pida un poco de valor. [6]
Si pierdes el hilo, párate y vuelve a entrar. Volver también da confianza. [6]`,i:`Ocupa el sitio que ocupas. Ni más pequeño ni más grande. [12]`,s:`Recuerda una postura en la que te hayas sentido fuerte y nota dónde queda en el cuerpo. [10]
Esa fuerza sale de aquí contigo. [10]`},
alegria:{h:`Hoy abres ventanas. No para fingir alegría, sino para dejarle paso si anda cerca. [6]
Habrá pecho abierto, brazos arriba y algún equilibrio que quizá te haga tambalearte. [6]
Reírse está permitido. [6]`,i:`Recuerda algo pequeño que te gustara esta semana: un sabor, una canción, un saludo. [14]`,s:`Vuelve a ese recuerdo pequeño del principio y nota si algo se mueve en el pecho. [10]
Deja que la cara se ablande. No hace falta sonreír, pero puedes. [10]`},
gratitud:{h:`Esta clase se dedica a dar las gracias, sin obligarse. [6]
Empezarás por lo más cercano: el cuerpo que te ha traído hasta aquí. [6]
Si hoy cuesta, basta con reconocer algo que no ha ido mal. [6]`,i:`Elige una parte del cuerpo y dale las gracias por algo concreto. [14]`,s:`Repasa la práctica y agradece un momento, solo uno. [10]
Deja que ese agradecimiento sea pequeño y verdadero. [10]`},
compasion:{h:`Imagina que hoy llega a clase alguien a quien quieres mucho, y que viene con cansancio. [6]
Piensa cómo le hablarías y qué le ofrecerías. Hoy esa persona eres tú. [6]
Descansa antes de necesitarlo. No hay que ganarse las pausas. [6]`,i:`Busca una frase amable que puedas decirte durante la clase. Que sea corta. [14]`,s:`Dite otra vez la frase amable del principio, si la recuerdas. [10]
Trátate así un rato más, también después de la clase. [10]`}};
const minusc=n=>n[0].toLowerCase()+n.slice(1), enLista=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' y '+L.at(-1);
/* Savasana del estilo, con dos frases del tema. n=1: versión breve */
function savTexto(base,tema,n){ const S=[];base.split('\n').forEach(l=>{if(l[0]==='#')S.push([l]);else S.at(-1).push(l)}); const t=POR_TEMA[tema]?.s.split('\n')||[];
 return S.map(b=>{const [h,...L]=b; if(h==='# Sentir')return [h,...(n===1?t.slice(0,1):[...t,...L]).filter(Boolean),...(n===1&&!t.length?L.slice(0,1):[])]; if(n===1&&h!=='# Descanso')return [h,...(h==='# Regreso'?L.slice(-3):L.slice(0,2))]; if(n===3&&h==='# Respiración')return [h,...L,'Sigue el camino del aire: la nariz, la garganta, el pecho, el vientre. Y la vuelta. [14]']; return b}).flat().join('\n') }
/* Zonas que despierta cada flujo, para contarlo en la apertura */
const CAL_Z={'Cuello, hombros y brazos':'cuello hombros muñecas','Columna en todas las direcciones':'columna','Tobillos, rodillas y caderas':'tobillos rodillas caderas','Muñecas, columna y caderas':'muñecas columna caderas','Pies, tobillos y rodillas':'pies tobillos rodillas','Hombros y columna, de pie':'hombros columna','Caderas y piernas, de pie':'caderas piernas','Pelvis, columna y hombros':'pelvis columna hombros','Pies, hombros y brazos':'pies hombros muñecas','Costados y columna':'costados columna','Caderas y centro':'caderas centro','Ola desde el niño':'columna muñecas','Hombros y espalda alta':'hombros espalda','Caderas y tobillos':'caderas tobillos','Llegar en silla':'columna hombros caderas'};

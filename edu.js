// Guía del productor bananero (contenido educativo orientativo para Ecuador)
const S=(t,h)=>`<details class="edu"><summary>${t}</summary><div>${h}</div></details>`;
const OJO=t=>`<div class="k rec mid"><p>${t}</p></div>`;
const ALERTA=t=>`<div class="k rec bad"><p>${t}</p></div>`;
const F=(href,t)=>`<p class="mut">Fuente: <a href="${href}" target="_blank" rel="noopener">${t}</a></p>`;

export default [
{id:'densidad',t:'Densidad de siembra y población',s:'Cuántas plantas por hectárea y cómo manejarlas',h:
S('¿Cuántas plantas por hectárea?',`<p>En fincas de banano Cavendish de exportación en Ecuador se trabaja, como referencia, con <b>1.500 a 2.000 plantas productivas por hectárea</b>. Cada "planta" es una unidad de producción: la madre con su hijo y su nieto.</p>
<ul><li><b>Muy pocas plantas:</b> salen menos racimos y menos cajas por hectárea, y entra más maleza.</li>
<li><b>Demasiadas plantas:</b> los racimos salen más chicos, la planta tarda más en parir, hay más sombra y humedad, y más Sigatoka.</li></ul>`)+
S('Sistemas y distancias',`<ul><li><b>Cuadro:</b> la misma distancia entre plantas y entre hileras. Con 2,5 m × 2,5 m salen 1.600 plantas por hectárea.</li>
<li><b>Triángulo (tres bolillo):</b> cada planta forma un triángulo con sus vecinas. Con la misma distancia entra un 15% más de plantas: con 2,5 m salen unas 1.850 por hectárea.</li>
<li><b>Doble hilera:</b> dos hileras juntas y una calle ancha. Facilita el paso de cosecha, fumigación y cable vía.</li></ul>
<p>Usa la calculadora de abajo para tu distancia.</p>`)+
`<div class="card" id="calcDens"><h3>Calculadora de densidad</h3><div class="two"><div><label>Distancia entre plantas (m)</label><input id="dd" inputmode="decimal" value="2.5"></div><div><label>Sistema</label><select id="ds"><option value="c">Cuadro</option><option value="t">Triángulo</option></select></div></div><p id="dr" class="big-num"></p></div>`+
S('Manejo de la población',`<ul><li><b>Deshije:</b> deja una sola línea de producción por punto: madre, hijo y nieto. Escoge el hijo de espada (hojas angostas y cormo grande) en la misma dirección de avance del surco. Elimina los hijos de agua (hojas anchas) y los que sobran.</li>
<li><b>Recuento:</b> cuenta cada año las plantas productivas de cada lote. Si faltan puntos, resiembra con plantas sanas de vivero certificado o de laboratorio (meristemos).</li>
<li><b>Alineación:</b> mantén las plantas en su hilera; las plantas que "caminan" fuera de la línea dificultan el trabajo y desordenan la densidad.</li></ul>`)},

{id:'fertilizacion',t:'Fertilización',s:'Ley del mínimo, cuántos kg y cómo aplicar',h:
S('La Ley del mínimo',`<p>La planta crece hasta donde la deja <b>el nutriente que más le falta</b>, no el que más tiene. Imagina un barril hecho de tablas de distinto alto: el agua se sale por la tabla más baja. Cada tabla es un nutriente (nitrógeno, potasio, magnesio, zinc...).</p>
<p>Por eso no sirve echar más urea si lo que falta es potasio o magnesio. Primero hay que saber qué falta: con <b>análisis de suelo</b> (una vez al año) y <b>análisis foliar</b> (dos veces al año, en la hoja número 3).</p>`)+
S('¿Cuánto se lleva el racimo?',`<p>Cada tonelada de fruta que sale de la finca se lleva aproximadamente <b>2 kg de nitrógeno</b>, <b>0,3 kg de fósforo</b> y <b>5 a 6 kg de potasio</b>, además de magnesio y calcio. El banano es un cultivo que pide sobre todo <b>potasio</b>.</p>`)+
S('Cantidades de referencia por hectárea al año',`<table class="tedu"><tr><th>Elemento</th><th>Rango orientativo</th></tr>
<tr><td>Nitrógeno (N)</td><td>300 a 400 kg</td></tr><tr><td>Potasio (K₂O)</td><td>500 a 750 kg</td></tr><tr><td>Fósforo (P₂O₅)</td><td>50 a 100 kg</td></tr><tr><td>Magnesio (MgO)</td><td>80 a 150 kg</td></tr><tr><td>Azufre (S)</td><td>40 a 80 kg</td></tr><tr><td>Calcio, zinc y boro</td><td>Según el análisis</td></tr></table>
<p>En un ensayo en Ecuador con Williams Cavendish, la mayor producción se logró con unos <b>358 kg de N</b> y <b>596 kg de K₂O</b> por hectárea. En la hoja, los niveles suficientes fueron de 3,2 a 3,3% de N y 3,4 a 3,5% de K.</p>`+F('https://repositorio.unesp.br/items/f46e39d7-26af-4021-b774-a8f4b42eef30/full','Niveles críticos de N y K para banano en Ecuador (UNESP)'))+
S('Cómo aplicar',`<ul><li><b>Divide</b> el total del año en 8 a 12 aplicaciones, cada 4 a 6 semanas. Poco y seguido se aprovecha mejor que mucho de golpe.</li>
<li>Aplica en <b>media luna</b> delante del hijo, a 30 a 60 cm, donde están las raíces nuevas.</li>
<li>Aplica con el suelo <b>húmedo</b>, no encharcado ni seco.</li>
<li>Si el pH del suelo está bajo 5,5, el fertilizante se aprovecha mal: corrige con cal según el análisis.</li>
<li>Con riego por goteo puedes dar el fertilizante con el agua (fertirriego).</li></ul>`)+
S('Cuánto producto comprar',`<p>Los sacos dicen cuánto nutriente traen (la "ley"). Por ejemplo:</p>
<ul><li>Urea: 46% de N</li><li>Muriato de potasio: 60% de K₂O</li><li>Sulpomag: 22% de K₂O, 18% de MgO y 22% de S</li><li>Nitrato de amonio: 33% de N</li><li>DAP: 18% de N y 46% de P₂O₅</li></ul>
<p>Kilos de producto = kilos de nutriente ÷ ley × 100. Usa la calculadora:</p>`)+
`<div class="card" id="calcFert"><h3>Calculadora de fertilizante</h3><div class="two"><div><label>Kilos de nutriente por ha</label><input id="fn" inputmode="decimal" value="100"></div><div><label>Producto</label><select id="fp"><option value="46">Urea (46% N)</option><option value="60">Muriato de potasio (60% K₂O)</option><option value="33">Nitrato de amonio (33% N)</option><option value="22">Sulpomag (22% K₂O)</option><option value="18">Sulpomag (18% MgO)</option><option value="46">DAP (46% P₂O₅)</option></select></div></div><label>Hectáreas</label><input id="fh" inputmode="decimal" value="1"><p id="fr" class="big-num"></p></div>`},

{id:'plagas',t:'Plagas',s:'Trips, nematodos, picudos, cochinilla y gusanos',h:
S('Trips de la mancha roja',`<p><b>Qué ves:</b> manchas color óxido o rojizas en la cáscara, sobre todo entre los dedos. No daña la pulpa, pero la fruta se rechaza o baja de calidad.</p>
<p><b>Qué hacer:</b> enfunda temprano con funda tratada con un insecticida registrado, controla la maleza alrededor de la planta y revisa racimos jóvenes cada semana.</p>`)+
S('Trips de la flor',`<p><b>Qué ves:</b> puntitos oscuros y ásperos en la cáscara ("granulado"). Atacan cuando la bellota abre y las flores están expuestas.</p>
<p><b>Qué hacer:</b> enfunde precoz, desflore a tiempo y eliminar la bellota (desbellote) cuando ya salieron las manos útiles.</p>`)+
S('Nematodos',`<p>Son gusanos microscópicos que dañan las raíces. El más dañino en banano es el <b>barrenador</b> (<i>Radopholus similis</i>); también hay <i>Helicotylenchus</i>, <i>Meloidogyne</i> y <i>Pratylenchus</i>.</p>
<p><b>Qué ves:</b> raíces con manchas oscuras y podridas, plantas que se viran o caen con el racimo, racimos más chicos y ciclos más largos.</p>
<p><b>Qué hacer:</b><ul><li>Saca muestras de raíz cada 3 o 4 meses y mándalas a un laboratorio para saber cuántos hay.</li><li>Siembra plantas limpias de laboratorio.</li><li>Añade materia orgánica, que favorece a los enemigos naturales del nematodo.</li><li>Usa nematicidas solo si el análisis lo justifica, rotando productos.</li></ul></p>`)+
S('Picudo negro',`<p>Es un escarabajo negro (<i>Cosmopolites sordidus</i>). Las larvas hacen túneles en el cormo.</p>
<p><b>Qué ves:</b> galerías en el cormo, plantas débiles que se caen y hijos que no prosperan.</p>
<p><b>Qué hacer:</b><ul><li>Pon trampas de pseudotallo: un pedazo de tallo de planta cosechada partido a lo largo y puesto boca abajo junto a la planta.</li><li>Cuenta los picudos cada semana. Si las capturas suben, intensifica el control.</li><li>Pica en pedazos los tallos cosechados para que no se vuelvan criaderos.</li><li>Puedes aplicar el hongo <i>Beauveria bassiana</i> en las trampas.</li><li>Siembra cormos o plantas sanas.</li></ul></p>`)+
S('Picudo rayado',`<p>Picudo con rayas (<i>Metamasius hemipterus</i>). Ataca sobre todo los pseudotallos heridos o de plantas cosechadas. Se maneja igual que el picudo negro: trampas, picar los residuos y no dejar tallos tirados enteros.</p>`)+
S('Cochinilla',`<p>Insectos blancos algodonosos que se esconden en el racimo y la corona. Algunos mercados la consideran plaga cuarentenaria, y además transmite virus.</p>
<p><b>Qué hacer:</b> enfunde, limpiar el racimo, controlar las hormigas que la protegen y revisar bien en la empacadora.</p>`)+
S('Gusanos de la hoja',`<p>Orugas como <i>Ceramidia</i>, <i>Opsiphanes</i> y <i>Caligo</i> que comen la hoja y reducen el área verde.</p>
<p><b>Qué hacer:</b> vigila los brotes; el <i>Bacillus thuringiensis</i> (biológico) controla bien las larvas pequeñas sin matar a los enemigos naturales.</p>`)},

{id:'enfermedades',t:'Enfermedades',s:'Sigatoka, Fusarium R4T, Moko, virosis y más',h:
ALERTA(`<b>Fusarium raza 4 tropical ya está en Ecuador.</b> Agrocalidad confirmó un caso en diciembre de 2025 en la finca La Carolina, y otro el 14 de julio de 2026 en el sector El Quemado. Los dos están en la parroquia Santa Rosa, El Oro. No tiene cura: la única defensa es la bioseguridad de cada finca.`)+
S('Fusarium raza 4 tropical (Foc R4T)',`<p>Hongo del suelo que tapa los vasos de la planta. Ataca al Cavendish y puede vivir décadas en el suelo.</p>
<p><b>Qué ves:</b> las hojas viejas se ponen amarillas desde el borde y se doblan, colgando alrededor del tallo como una falda. La base del pseudotallo se raja. Si cortas el pseudotallo, los vasos están color café rojizo.</p>
<p><b>Cómo se mueve:</b> con tierra pegada en botas, llantas, herramientas y animales, con el agua, y con plantas o hijos traídos de otro lugar.</p>
<p><b>Bioseguridad en tu finca:</b><ul><li>Una sola entrada, con pediluvio (baño de botas) y lavado de llantas con desinfectante, por ejemplo amonio cuaternario.</li><li>No dejes entrar vehículos ni visitas sin desinfectar.</li><li>Herramientas propias de la finca.</li><li>Nunca traigas hijos ni plantas de otra finca. Compra plantas a viveros autorizados.</li></ul></p>
<p><b>Si sospechas:</b> no cortes ni muevas la planta, marca y aísla el sitio, y avisa de inmediato a Agrocalidad.</p>`+F('https://www.primicias.ec/economia/ecuador-nuevo-caso-plaga-fusarium-foc-r4t-plaga-eloro-127961/','Primicias, 2026'))+
S('Sigatoka negra',`<p>La enfermedad de hoja más importante. La causa el hongo <i>Pseudocercospora fijiensis</i>. Se favorece con humedad alta y temperaturas de 21 a 28 °C (lo calcula la sección Clima de esta app).</p>
<p><b>Qué ves:</b> rayitas café en la hoja que se vuelven manchas negras con un borde amarillo, y la hoja se seca. Con pocas hojas sanas el racimo madura antes de tiempo en el barco.</p>
<p><b>Qué hacer:</b><ul><li>Deshoje sanitario y cirugía (cortar solo la parte manchada) cada semana.</li><li>Buen drenaje y control de maleza para bajar la humedad.</li><li>Ciclos de fungicida rotando productos de distinto modo de acción, para que el hongo no se vuelva resistente.</li><li>La meta es llegar a la cosecha con varias hojas sanas.</li></ul></p>`)+
S('Moko',`<p>Bacteria (<i>Ralstonia solanacearum</i>) muy contagiosa.</p>
<p><b>Qué ves:</b><ul><li>La hoja más joven se pone amarilla desde los bordes, y las hojas secas cuelgan.</li><li>El racimo madura antes de tiempo y de forma desigual.</li><li>La pulpa se pudre o se pone café.</li><li>Al cortar, puede salir un líquido lechoso o café.</li></ul></p>
<p><b>Cómo se mueve:</b> machetes sin desinfectar, tierra, agua, plantas infectadas e insectos que visitan la flor.</p>
<p><b>Qué hacer:</b><ul><li>Desinfecta el machete entre planta y planta.</li><li>Haz el desbellote temprano para que los insectos no lleven la bacteria.</li><li>Elimina las heliconias silvestres, que también la hospedan.</li><li>Si aparece, aísla el sitio y sigue el plan de erradicación de Agrocalidad.</li></ul></p>`+F('https://www.eluniverso.com/noticias/economia/moko-banano-bacteria-plaga-ecuador-fusarium-raza-4-agrocalidad-nota/','El Universo, Agrocalidad'))+
S('Virosis',`<ul><li><b>Virus del rayado (BSV):</b> rayas amarillas en las hojas que luego se ponen negras. Lo transmite la cochinilla y las plantas enfermas usadas como semilla.</li>
<li><b>Mosaico del pepino (CMV):</b> hojas con manchas de mosaico y pudrición del cogollo. Lo transmiten pulgones que vienen de malezas como la <i>Commelina</i> (siempreviva).</li>
<li><b>Bunchy top (BBTV):</b> no se ha reportado en América, pero vigila plantas enanas con hojas en roseta.</li></ul>
<p><b>Qué hacer:</b> siembra plantas sanas certificadas, elimina las plantas enfermas y controla las malezas hospederas.</p>`)+
S('Erwinia (pudrición acuosa)',`<p>Bacteria que pudre el cormo y la base del tallo, con olor fuerte. Las plantas se caen. Se favorece con exceso de agua y heridas. Mejora el drenaje y evita herir la planta.</p>`)+
S('Pudrición de corona (en la empacadora)',`<p>Hongos que pudren la corona de los clústers durante el viaje. Se previene con higiene en la empacadora (agua limpia, tinas lavadas), corte limpio y el tratamiento poscosecha autorizado.</p>`)},

{id:'riego',t:'Riego y drenaje',s:'Sistemas de riego y cuánta agua necesita',h:
S('¿Cuánta agua necesita?',`<p>El banano necesita agua todo el año: unos <b>1.500 a 2.500 mm al año</b> bien repartidos. En la época seca de la Costa (más o menos de junio a diciembre) consume <b>4 a 6 mm por día</b>, es decir, 40 a 60 m³ por hectárea al día.</p>
<p>Basta una semana de falta de agua para que el racimo salga más chico y los dedos más cortos. Pero el exceso también daña: las raíces se ahogan y entran Erwinia y Moko.</p>`)+
S('Tipos de riego',`<ul><li><b>Goteo:</b> el que mejor usa el agua (cerca del 90%) y permite fertirriego. Necesita agua limpia y filtros.</li>
<li><b>Microaspersión:</b> moja un área mayor y se tapa menos que el goteo.</li>
<li><b>Aspersión subfoliar:</b> muy común en Ecuador. Los aspersores mojan debajo de las hojas. Gasta más agua que el goteo.</li>
<li><b>Gravedad o inundación:</b> barata, pero desperdicia mucha agua y lava el fertilizante.</li></ul>`)+
S('Recomendaciones',`<ul><li>Mide la humedad del suelo con tensiómetros a 30 y 60 cm, y riega antes de que el suelo se seque.</li>
<li>Riega más seguido y con menos agua en suelos arenosos, y menos seguido en suelos arcillosos.</li>
<li>Revisa cada semana boquillas tapadas y fugas.</li>
<li><b>Drenaje:</b> el agua del suelo debe estar a más de 1,2 m de profundidad. Limpia los canales antes de las lluvias.</li></ul>`+F('https://www.fao.org/world-banana-forum/projects/good-practices/water-footprint/es/','Foro Mundial del Banano, FAO'))},

{id:'malezas',t:'Malezas y su control',s:'Tipos de maleza y cómo controlarlas',h:
S('Tipos de maleza',`<ul><li><b>Gramíneas:</b> pajas y la caminadora (<i>Rottboellia</i>). Compiten fuerte por agua y nutrientes.</li>
<li><b>Hoja ancha:</b> bledo, verdolaga y siempreviva (<i>Commelina</i>), que además hospeda el virus del mosaico.</li>
<li><b>Coquito (<i>Cyperus</i>):</b> se reproduce por bulbitos bajo tierra y es muy difícil de eliminar.</li></ul>`)+
S('Cuándo importa más',`<p>En una plantación nueva, los primeros <b>4 a 5 meses</b> son críticos: la maleza le gana a la planta joven. En plantaciones adultas, la sombra del banano ayuda, pero las calles abiertas se llenan rápido.</p>`)+
S('Cómo controlarlas',`<ul><li><b>Chapia (machete o desbrozadora):</b> no daña el suelo, pero hay que repetirla seguido.</li>
<li><b>Herbicidas:</b> aplica dirigido al suelo con pantalla, <b>sin tocar hojas, hijos ni tallos</b>, porque el glifosato daña al banano. Rota productos de distinto modo de acción.</li>
<li><b>Coberturas vivas:</b> el maní forrajero (<i>Arachis pintoi</i>) cubre el suelo, frena la maleza y la erosión, y aporta nitrógeno.</li>
<li><b>Plateo:</b> mantén limpio un círculo alrededor de cada planta, donde fertilizas.</li></ul>`)+
OJO('Usa siempre equipo de protección (guantes, mascarilla y botas) y respeta el tiempo de reingreso indicado en la etiqueta.')},

{id:'labores',t:'Labores del cultivo',s:'Enfunde, deshoje, desflore, apuntalamiento',h:
S('Enfunde y cinta',`<p>Enfunda el racimo apenas se pueda, cuando las brácteas empiezan a abrir. La funda protege de trips, golpes y quemaduras de sol, y mejora el llenado. Ponle la cinta del color de la semana: así sabes la edad del racimo y cuándo cosecharlo, normalmente entre <b>10 y 13 semanas</b> según la zona y la época. Con eso esta app calcula el recobro.</p>`)+
S('Desflore y desbellote',`<p>Quita las flores secas de la punta de los dedos cuando estén frescas: evita cicatrices y la entrada de trips y hongos. Corta la bellota (el "corazón") después de la última mano útil: el racimo se llena mejor y se reduce el riesgo de Moko.</p>`)+
S('Deshoje',`<p>Quita las hojas secas, dobladas o enfermas cada semana, y las que rozan el racimo. No quites hojas sanas: cada hoja verde es "fábrica" del racimo.</p>`)+
S('Apuntalamiento y amarre',`<p>Una planta con racimo pesado se cae con el viento o por raíces débiles. Amárrala con piola a las plantas vecinas o apuntálala con caña, sin tocar el racimo.</p>`)+
S('Protección de manos',`<p>Coloca protectores (corbatines o daipas) entre las manos para que no se rocen. El rozado y las cicatrices son de los primeros motivos de rechazo.</p>`)},

{id:'cosecha',t:'Cosecha y calidad',s:'Edad, calibración y cómo bajar el rechazo',h:
S('Cuándo cosechar',`<p>Cosecha por <b>edad</b> (color de cinta) y por <b>calibración</b> (grosor del dedo, medido en grados con el calibrador). Cada exportadora pide un rango de grado y largo del dedo: pregúntalo antes de cortar. La fruta muy llena puede madurar en el barco.</p>`)+
S('Ratio y recobro',`<p>El <b>ratio</b> son las cajas que salen por racimo: entre 1,30 y 1,45 es una finca rentable. El <b>recobro</b> compara los racimos que cosechas con los que enfundaste hace unas 11 semanas: si es bajo, se están perdiendo racimos por caídas, robo o mal manejo. La sección Resultados de la app los calcula solos.</p>`)+
S('Cómo bajar el rechazo',`<ul><li>Transporta el racimo con cuna o cable vía, nunca a la espalda sin protección.</li><li>Mantén limpias las tinas y cambia el agua.</li><li>Corta bien la corona y deja escurrir el látex antes de empacar.</li><li>Apunta los motivos de rechazo de cada embarque para saber qué corregir primero.</li></ul>`)},

{id:'seguridad',t:'Seguridad y buenas prácticas',s:'Agroquímicos, trabajadores y certificaciones',h:
S('Manejo de agroquímicos',`<ul><li>Usa solo productos registrados en Agrocalidad, con la dosis de la etiqueta.</li><li>Equipo de protección completo al mezclar y aplicar.</li><li>Respeta el periodo de reingreso al lote y el tiempo antes de cosechar.</li><li>Triple lavado de envases vacíos, perforarlos y entregarlos al centro de acopio. Nunca reutilizarlos.</li><li>Bodega con llave, ventilada y separada de la comida.</li></ul>`)+
S('Trabajadores',`<ul><li>Afiliación al IESS y pago al menos del salario básico.</li><li>Botiquín, agua potable y baños en la finca.</li><li>Capacitación en el uso del machete, la cuna y el cable vía.</li></ul>`)+
S('Certificaciones',`<p>Muchos compradores piden GlobalG.A.P., Rainforest Alliance o Fairtrade. Llevar tus registros al día (costos, aplicaciones, cosecha) es la mitad del trabajo, y esta app te ayuda con eso.</p>`)}
];

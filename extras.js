// Contenido de regalo de cada mes. Se puede editar acá y correr `node crear.js`.
// Receta: [nombre, tipo (d desayuno, p plato, s colación), minutos, contiene (g gluten, l lácteos, c carne o pescado, n frutos secos, h huevo), ingredientes, pasos]
const RECETAS = [
 ['Avena cremosa con banana','d',8,'gl',['avena (½ taza)','leche (1 taza)','banana (1)','canela'],'Cociná la avena en la leche 5 minutos revolviendo. Sumá la banana en rodajas y canela.'],
 ['Tostadas con palta y huevo','d',10,'gh',['pan integral (2 rodajas)','palta (½)','huevo (1)','limón'],'Tostá el pan, pisá la palta con limón y coroná con el huevo a la plancha.'],
 ['Licuado de frutillas y yogur','d',5,'l',['frutillas (1 taza)','yogur natural (1 pote)','banana (½)'],'Licuá todo. Si queda espeso, agregá agua fría.'],
 ['Panqueques de banana','d',12,'h',['banana (1)','huevo (2)','canela'],'Pisá la banana, mezclá con los huevos y cociná de a cucharadas en sartén antiadherente.'],
 ['Bol de frutas con semillas','d',5,'',['manzana (1)','naranja (1)','banana (½)','semillas de chía (1 cda)'],'Cortá las frutas, regalas con el jugo de media naranja y espolvoreá la chía.'],
 ['Tostadas de boniato','d',15,'',['boniato (1)','palta (½)','tomate (1)'],'Cortá el boniato en láminas, doralo en la tostadora u horno y sumá palta y tomate.'],
 ['Yogur con granola y manzana','d',5,'gln',['yogur natural (1 pote)','granola (3 cdas)','manzana (1)','nueces (4)'],'Armá en capas. La granola al final para que quede crocante.'],
 ['Chía pudding de durazno','d',5,'',['semillas de chía (3 cdas)','bebida de arroz (1 taza)','durazno (1)'],'Mezclá chía y bebida, dejá en la heladera toda la noche y sumá el durazno.'],
 ['Guiso rápido de lentejas','p',25,'',['lentejas en lata (1)','cebolla (1)','zanahoria (1)','morrón (½)','tomate triturado (1 taza)'],'Rehogá las verduras, sumá tomate y lentejas y cociná 15 minutos.'],
 ['Pollo al horno con boniato','p',40,'c',['muslos de pollo (2)','boniato (2)','cebolla (1)','aceite de oliva'],'Todo en una asadera con aceite y condimentos, 35 minutos a horno fuerte.'],
 ['Tortilla de espinaca','p',20,'h',['huevo (3)','espinaca (1 atado)','cebolla (½)'],'Saltá la espinaca con la cebolla, mezclá con los huevos y cuajá de los dos lados.'],
 ['Arroz con arvejas y atún','p',20,'c',['arroz (1 taza)','arvejas (1 taza)','atún al natural (1 lata)','morrón (½)'],'Cociná el arroz y mezclalo con las arvejas, el atún y el morrón picado.'],
 ['Fideos integrales con brócoli','p',18,'gl',['fideos integrales (150 g)','brócoli (1)','ajo (1 diente)','queso rallado (2 cdas)'],'Herví los fideos con el brócoli en la misma olla. Saltealos con ajo y queso.'],
 ['Zapallo relleno','p',45,'l',['zapallo cabutiá (1 chico)','choclo (1 taza)','cebolla (1)','queso fresco (100 g)'],'Horneá el zapallo al medio, rellená con choclo y cebolla salteados y gratiná con queso.'],
 ['Ensalada completa de garbanzos','p',10,'',['garbanzos en lata (1)','tomate (2)','pepino (1)','cebolla morada (½)','aceite de oliva'],'Escurrí los garbanzos y mezclá con todo picado. Condimentá con limón y oliva.'],
 ['Wok de verduras y arroz','p',20,'',['arroz (1 taza)','zapallito (2)','zanahoria (1)','morrón (1)','cebolla (1)'],'Salteá las verduras a fuego fuerte y mezclá con el arroz cocido.'],
 ['Hamburguesas de lentejas','p',25,'g',['lentejas en lata (1)','pan rallado (4 cdas)','zanahoria (1)','perejil'],'Procesá, armá las hamburguesas y doralas en sartén 4 minutos por lado.'],
 ['Carne salteada con verduras','p',20,'c',['carne magra en tiras (250 g)','cebolla (1)','morrón (1)','zanahoria (1)'],'Sellá la carne, retirala, salteá las verduras y juntá todo un minuto.'],
 ['Sopa de calabaza','p',30,'',['calabaza (1 kg)','cebolla (1)','zanahoria (1)','jengibre'],'Herví todo con agua que apenas cubra y licuá. Se puede congelar.'],
 ['Merluza con puré','p',30,'cl',['filetes de merluza (2)','papa (3)','leche (½ taza)','limón'],'Cociná el pescado al horno con limón y acompañá con puré.'],
 ['Tarta de zapallitos','p',40,'glh',['tapa de tarta (1)','zapallito (4)','cebolla (1)','huevo (2)','queso (100 g)'],'Salteá el relleno, sumá huevo y queso y horneá 30 minutos.'],
 ['Porotos con arroz','p',20,'',['porotos en lata (1)','arroz (1 taza)','cebolla (1)','tomate (1)'],'Rehogá cebolla y tomate, sumá los porotos y serví sobre el arroz.'],
 ['Wraps de pollo y vegetales','p',20,'gc',['tortillas (2)','pechuga (200 g)','lechuga','tomate (1)','zanahoria (1)'],'Dorá el pollo en tiras y armá los wraps con las verduras.'],
 ['Revuelto de zapallito','p',12,'h',['zapallito (3)','huevo (2)','cebolla (1)'],'Salteá cebolla y zapallito y sumá los huevos revolviendo.'],
 ['Manzana con manteca de maní','s',3,'n',['manzana (1)','manteca de maní (1 cda)'],'Cortá la manzana en gajos y usá el maní para untar.'],
 ['Hummus con bastones','s',10,'',['garbanzos en lata (1)','limón','ajo (1 diente)','zanahoria (2)'],'Procesá los garbanzos con limón, ajo y un poco de agua. Comé con bastones de zanahoria.'],
 ['Huevo duro y tomatitos','s',12,'h',['huevo (2)','tomates cherry (1 taza)'],'Herví los huevos 10 minutos. Se guardan pelados en la heladera.'],
 ['Yogur helado con frutillas','s',5,'l',['yogur natural (1 pote)','frutillas (1 taza)'],'Mezclá, poné en moldes y llevá al freezer dos horas.'],
 ['Bananas congeladas','s',5,'',['banana (2)','cacao amargo'],'Congelá en rodajas y procesá hasta que quede cremoso. Sumá cacao.'],
 ['Garbanzos crocantes','s',30,'',['garbanzos en lata (1)','pimentón','aceite de oliva'],'Secalos bien, condimentá y horneá 25 minutos moviendo a la mitad.'],
 ['Puñado de frutos secos y pasas','s',1,'n',['mix de frutos secos (un puñado)','pasas (1 cda)'],'Dejá porciones armadas en frascos para tener a mano.'],
 ['Sándwich de queso y tomate','s',5,'gl',['pan integral (2 rodajas)','queso fresco (2 fetas)','tomate (1)'],'Armá y, si querés, tostalo un minuto.']
];
const RESTRICCION = ['c', 'g', 'l', 'n', 'h']; // mismo orden que la pregunta sobre comida

// Reto de 30 días: [título, qué hacer]
const RETOS = [
 ['Agua a mano','Dejá una botella donde pasás más tiempo y tomá un vaso cada vez que le des de comer a alguien.'],
 ['Diez minutos de caminata','Salí a caminar diez minutos, con o sin cochecito. Cuenta aunque sea ida y vuelta a la esquina.'],
 ['Medio plato de color','En una comida del día, que la mitad del plato sea verdura o fruta.'],
 ['Pantalla afuera','Media hora antes de dormir, dejá el teléfono lejos de la cama.'],
 ['Tres respiraciones','Antes de levantarte y antes de dormir, tres respiraciones largas apoyando la mano en el abdomen.'],
 ['Pausa de postura','Cada vez que te sientes a dar de comer, apoyá la espalda y relajá los hombros.']
];

function recetasDelMes(a, m) {
  const no = (a.comida || []).map(i => RESTRICCION[i]);
  return [['d', 2], ['p', 4], ['s', 2]].flatMap(([tipo, n]) => {
    const l = RECETAS.filter(r => r[1] === tipo && !no.some(c => r[3].includes(c)));
    return [...Array(Math.min(n, l.length))].map((_, i) => l[(m * n + i) % l.length]);
  });
}
const compras = recetas => [...new Set(recetas.flatMap(r => r[4].map(i => i.split(' (')[0])))].sort();
const retoDelMes = m => RETOS[m % RETOS.length];
// Rutina para los días imposibles: 4 ejercicios simples que ella puede hacer.
function expres(a, m) {
  return ['sentadilla', 'empuje', 'gluteo', 'centro', 'carga', 'tiron'].map(p => {
    const l = E[p].filter(x => apto(x, a) && !x[5]);
    return l.length && l[m % l.length][0];
  }).filter(Boolean).slice(0, 4);
}

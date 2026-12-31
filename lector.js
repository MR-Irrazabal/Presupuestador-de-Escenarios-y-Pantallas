// Lector de pedidos por reglas, sin IA. Español rioplatense.
// Lector.leer(texto, hoy) devuelve lo mismo que devolvía la IA:
// {ancho, fondo, cambios, extras, cliente, sinPrecio, dudas, resumen, entendi, noEntendi}
(function (raiz) {
  const NUM = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, dieciseis: 16, dieciocho: 18, veinte: 20, treinta: 30, cincuenta: 50, cien: 100, doscientas: 200, doscientos: 200, trescientas: 300, trescientos: 300, quinientas: 500, quinientos: 500 };
  const MES = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
  const DIA = { domingo: 0, lunes: 1, martes: 2, miercoles: 3, jueves: 4, viernes: 5, sabado: 6 };
  const PAL = Object.keys(NUM).join('|');
  const N = '(\\d+(?:\\.\\d+)?|' + PAL + ')';
  const num = s => s == null ? null : NUM[s] ?? parseFloat(s);
  // [clave del catálogo, expresión, cantidad si no dice número]
  const EXTRAS = [
    ['dj', /\b(dj|disc ?jockey)\b/, 1],
    ['chis', /\b(chispas?( frias)?|chisperos?|maquinas? de chispas|sparkulars?|pirotecnia fria)\b/, 4],
    ['co2', /\b(co2|canones? de co2|cryo|criogenico)\b/, 2],
    ['conf', /\b(confeti|confetti|papelitos)\b/, 2],
    ['humo', /\b(humo bajo|nube baja|hielo seco)\b/, 1],
    ['laser', /\b(laser|laseres|lasers)\b/, 1],
    ['fuego', /\b(lanzallamas|llamaradas?|fuego)\b/, 2],
    ['cam', /\b(camaras?|filmacion|camarografos?)\b/, 2],
    ['str', /\b(streaming|transmision|en vivo por (youtube|instagram|redes))\b/, 1],
    ['dron', /\b(drones?|dron)\b/, 1],
    ['esca', /\b(escaleras?)\b/, 1],
    ['rampa', /\b(rampa|silla de ruedas|accesib\w*)\b/, 1],
    ['telon', /\b(telon(es)?|aforo negro|cortinas?)\b/, 30],
    ['alf', /\b(alfombras?)\b/, 20],
    ['carpa', /\b(gazebos?|carpas?)\b/, 1],
    ['cama', /\b(camarin(es)?)\b/, 1],
    ['bano', /\b(banos?( quimicos)?)\b/, 4],
    ['perim', /\b(vallado perimetral|valla perimetral|cerco perimetral)\b/, 50],
    ['seg', /\b(seguridad|patovicas?|guardias?)\b/, 4],
    ['ambu', /\b(ambulancia|area protegida|medico)\b/, 1],
    ['silla', /\b(sillas)\b/, 0],
    ['grada', /\b(gradas?|tribunas?)\b/, 0],
    ['ilum', /\b(torres? de iluminacion|iluminacion del predio)\b/, 2],
    ['mon', /\b(monitores?( de piso)?)\b/, 4],
    ['iem', /\b(in ?ears?|ear ?monitors?)\b/, 1],
    ['mic', /\b(microfonos? inalambricos?|micros? inalambricos?|microfonos? para (discursos?|el locutor|hablar))\b/, 2],
    ['delay', /\b(delays)\b/, 2], ['side', /\b(side ?fills?)\b/, 1], ['lastre', /\b(lastre)\b/, 4], ['pasa', /\b(pasacable)\b/, 20],
    ['tec', /\b(teclados?)\b/, 1], ['bat', /\b(bateria)\b/, 1], ['ampg', /\b(amplis?|amplificador(?:es)?) de guitarra\b/, 1], ['ampb', /\b(amplis?|amplificador(?:es)?) de bajo\b/, 1],
    ['sw', /\b(switcher|direccion de camaras)\b/, 1], ['stage', /\b(stage manager|jefe de escenario)\b/, 1], ['cont', /\b(contenido (?:a medida|para (?:las )?pantallas?))\b/, 1],
    ['piso', /\b(piso led|pista led|pista de baile led)\b/, 20],
    ['tubo', /\b(tubos? led)\b/, 8],
    ['vj', /\b(vj|visuales)\b/, 1],
    ['hotel', /\b(hotel|alojamiento)\b/, 0],
    ['comi', /\b(viandas?|catering para (el )?personal)\b/, 0],
    ['perm', /\b(permisos?|habilitacion)\b/, 1],
  ];
  const EVENTOS = [[/\bcasamiento|boda\b/, 'Casamiento'], [/\b(cumple(anos)? de 15|fiesta de 15|quince anos)\b/, 'Fiesta de 15'], [/\bcumple(anos)?\b/, 'Cumpleaños'], [/\begresad\w*|fiesta de (fin de )?ano\b/, 'Fiesta de egresados'], [/\bfestival\b/, 'Festival'], [/\brecital\b/, 'Recital'], [/\b(corporativo|empresa|lanzamiento|convencion)\b/, 'Evento corporativo'], [/\b(aniversario)\b/, 'Aniversario'], [/\b(acto|fiesta patronal|fiesta del pueblo|fiesta provincial|fiesta nacional)\b/, 'Acto o fiesta popular'], [/\b(desfile)\b/, 'Desfile'], [/\b(expo|feria)\b/, 'Expo'], [/\b(fiesta electronica|fiesta|boliche)\b/, 'Fiesta']];
  const CORTES = /\b(hola|buenas?( tardes| noches| dias)?|que tal|como (estas|andas|va)|necesito|necesitamos|quiero|queremos|queria|quisiera|consulto|consultar|consulta|cotizar|cotizacion|presupuesto|precio|cuanto (sale|cuesta|me sale)|me pasas?|pasame|podes|podrias|si es posible|por favor|porfa|gracias|saludos|abrazo|un saludo|desde ya|espero (tu )?respuesta|para|un|una|unos|unas|el|la|los|las|lo|de|del|con|sin|por|en|y|o|a|al|que|es|son|seria|sería|va|van|algo|tipo|mas o menos|aprox|aproximadamente|nos|me|te|se|si|tambien|todo|toda|bien|ahi|esto|este|esta|eso|ese|esa|mi|su|sus|muy|vos|ustedes|tenemos|tienen|hay|hacer|hacemos|armar|cosa|cosas|ok|dale|bueno|evento|show|noche|dia|tarde|manana|buen|onda|metros?|mts?|m|escenario|tarima|precisamos|precisaria|preciso|completo|completa|lunes|martes|miercoles|jueves|viernes|sabado|domingo|chico|chica|grande|algo|unos|unas|boliche|salon|municipio|armame|arriba|modelo|pedi|pediste|dije|dame|negro|negra|logo|puedes|podes|armarlo|armarla|hacerlo|hacerla|ponerle|agregar|sumar|quisiera|hacele|haceme|piso|doble|baranda|barandas|techno|electronica|aca|asi|cambia|cambiale|cambiame|subi|subile|baja|bajale|bajame|alarga|agranda|achica|mas|menos|cada|dos|mismo|debe|libres?|minimo|maximo|medidas?|incluye|total|solo|solamente|estructura|lado|lados|atras|adelante|frente|layher|tipo|led|podemos|puede|pueden|sera|seria|mejor|dejalo|dejala|hacelo|hacela|ponelo|ponele|haga|falta|sus|tener|tenga|que|cual|cuales|cuanto|armá|arma|armanos|haceme|hace|poneme|pone|agregale|agrega|sumale|suma|dame|cubos?|mismo|misma|cada|uno|lado|iguales?|modulos?)\b/g;
  // Cómo se nombra cada cosa en obra, riders y pliegos → la palabra que usa este lector
  const SINON = [
    [/\bpantalla(?: led)? de (\d+(?:\.\d+)? x (?:0?\.\d+|1(?:\.\d+)?))(?: m| metros?)?,? (?:de )?(?:adelante|al frente|de frente|en el frente|frontal)\b(?! de la espalda)/g, 'mesa de $1'],
    [/\b(back ?wall|pared (?:trasera|de atras|del fondo)|muro (?:trasero|de fondo)|respaldo|fondo layher|estructura trasera)\b/g, 'espalda'],
    [/\bespalda (?:layher|trasera|de atras|con contrafuertes?)\b/g, 'espalda'],
    [/\b(embocadura|boca (?:de escena|libre|de escenario)|arco de proscenio)\b/g, 'boca'],
    [/\b(entarimado|tablado|plataforma de piso|stage|scenario)\b/g, 'tarima'],
    [/\b(cubierta(?: layher)?(?: a dos aguas)?|techo a dos aguas|toldo|techito|ground ?support|roof)\b/g, 'techo'],
    [/\b(runway|catwalk|lengueta|pasarela central)\b/g, 'pasarela'],
    [/\b(mangrullo (?:tecnico|foh|de (?:operado|sonido|control))|torre (?:de control|foh)|puesto (?:de operadores|tecnico|de sonido|de mezcla)|cabina de (?:control|sonido)|front of house)\b/g, 'mangrullo'],
    [/\b(torres? de retardos?(?: de sonido)?|torres? (?:de |para )?delays?|delay towers?|torres? repetidoras?)\b/g, 'torre delay'],
    [/\b(torres? laterales(?: de (?:p\.?a\.?|sonido))?|torres? (?:de |para )(?:p\.?a\.?|pa|colgar (?:el )?sonido|line ?array)|stacks?(?: laterales)?|alas de sonido|torres? volad[ao]s?)(?![a-z])/g, 'torres'],
    [/\b(pantallas? (?:gigantes?|grandes?) (?:de )?led|videowall|video wall|pared de led|led wall|panel(?:es)? led)\b/g, 'pantalla led'],
    [/\b(tapa ?cables?|pasa ?cables?|yellow ?jackets?)\b/g, 'pasacable'],
    [/(?<!(?:pantallas?|banners?|led|torres?|dos|2) )\blaterales(?= de \d)/g, 'pantallas laterales'],
    [/\b(contra fuertes?|patas? de gallo|refuerzos? (?:de atras|traseros?|de (?:la )?espalda)|patas? (?:de atras|traseras?)|apoyos? (?:de atras|traseros?))\b/g, 'contrafuerte'],
    [/\b(pesos? muertos?|contrapesos?|bloques? de hormigon)\b/g, 'lastre'],
    [/\b(vallas? (?:anti ?avalanchas?|free ?standing|autoportantes?|mojo|de contencion)|vallado (?:free ?standing|anti ?avalancha)|barricadas?)\b/g, 'valla frontal'],
    [/\b(cegadoras?|minibrutos?|blinders?)\b/g, 'blinder'], [/\b(estrobos?|strobos?|strobes?|estroboscopicas?|flashes)\b/g, 'stormer'],
    [/\b(hazers?|hazes?|maquinas? de (?:niebla|haze))\b/g, 'maquina de humo'], [/\b(seguidores|canon(?:es)? de seguimiento|followspots?)\b/g, 'seguidor'],
    [/\b(moving ?heads?|robots?|moviles)\b/g, 'beam'], [/\b(grupo generador|usina|generadores|planta electrica)\b/g, 'generador'],
    [/\b(risers?|tarimas? (?:para|de) (?:la |los |el )?(?:bateria|baterista|musicos?|orquesta|banda))\b/g, 'practicable'],
    [/\b(contrahuella|profundo)\b/g, 'fondo'], [/\bpilares\b/g, 'columnas'], [/\bsubwoofers?\b/g, 'subs'], [/\b(bocinas|altavoces|bafles?)\b/g, 'parlantes'],
    [/\b(casorio)\b/g, 'casamiento'], [/\b(quinceanera|quince de|15 anos)\b/g, 'fiesta de 15'],
  ];
  // corrige errores de tipeo en las palabras que importan
  const VOC = ['escenario', 'escenarios', 'tarima', 'tarimas', 'espalda', 'pantalla', 'pantallas', 'sonido', 'generador', 'pasarela', 'cenefa', 'laterales', 'mangrullo', 'iluminacion', 'profundidad', 'altura', 'metros', 'contrafuerte', 'practicable', 'practicables', 'plataforma', 'personas', 'casamiento', 'escalera', 'modulos', 'parlantes'], BIEN = new Set([...VOC, 'seguridad', 'sentido', 'sonidos', 'alturas', 'metro', 'cadena', 'lateral', 'persona', 'personal', 'modulo', 'pantalon', 'espaldas', 'espalda', 'escaleras', 'plataformas', 'casamientos', 'parlante', 'generadores', 'tarimita']);
  const dist = (a, b) => { let v = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const w = [i]; for (let j = 1; j <= b.length; j++)w[j] = Math.min(v[j] + 1, w[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = w } return v[b.length] };
  const corrige = w => { if (w.length < 5 || BIEN.has(w)) return w; let mejor = w, md = 9; for (const x of VOC) { if (Math.abs(x.length - w.length) > 2 || x[0] !== w[0] && x.slice(1, 4) !== w.slice(0, 3)) continue; const d = dist(w, x); if (d <= (x.length >= 9 ? 2 : 1) && d < md) { md = d; mejor = x } } return mejor };
  const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), plano = t => normal(t).trim();
  // texto listo para leer: lo aprendido primero, después errores de tipeo y sinónimos
  function prepara(t, apr) {
    let s = normal(t);
    for (const { de, a } of [...(apr || [])].sort((x, y) => String(y.de).length - String(x.de).length)) { const d = plano(de || ''); if (d.length < 3 || /^[\d.\s]+$/.test(d)) continue; s = s.replace(new RegExp('(^|[^a-z0-9])' + escRe(d) + '(?![a-z0-9])', 'g'), (_, p) => p + plano(a || '')) }
    s = s.replace(/[a-z]{5,}/g, corrige);
    for (const [re, x] of SINON) s = s.replace(re, x);
    return s.replace(/(\d)\s*(?:metros)\b/g, '$1 m').replace(/(\d) m x/g, '$1 x').replace(/[ \t]+/g, ' ');
  }
  const quitaTildes = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function normal(t) {
    let s = ' ' + quitaTildes(String(t || '').toLowerCase()).replace(/\r/g, '') + ' ';
    s = s.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2');                    // 1.500 → 1500
    s = s.replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');                  // 7,71 → 7.71
    s = s.replace(/(\d+(?:\.\d+)?)\s*mil\b/g, (_, a) => String(Math.round(parseFloat(a) * 1000)));
    s = s.replace(/(\d)\s*(?:mts|mtrs|mtr|mt|metros|metro|m)\b\.?/g, '$1 m');
    s = s.replace(/(\d)\s*[x×*]\s*(\d)/g, '$1 x $2').replace(/(\d) por (\d)/g, '$1 x $2');
    s = s.replace(new RegExp('\\b(' + PAL + ')(?= (?:por|x|m|metros?|mts?|modulos?|y medi[oa]) ?)', 'g'), x => x === 'una' || x === 'uno' ? x : String(NUM[x]));
    s = s.replace(new RegExp('(\\d(?: m)?) (?:por|x) (' + PAL + ')\\b', 'g'), (_, a, b) => a + ' x ' + NUM[b]).replace(/(\d) por (\d)/g, '$1 x $2');
    s = s.replace(/(\d+)( m| metros?)? y medi[oa]\b/g, '$1.5$2').replace(/(\d) metros?\b/g, '$1 m').replace(/(\d) m por (?=\d)/g, '$1 x ').replace(/\bmedio metro\b/g, '0.5 m').replace(/(\d+) (?:cm|centimetros)\b/g, (_, a) => +a / 100 + ' m');
    s = s.replace(/(\d) m x/g, '$1 x');
    // medidas dichas en centímetros, como en obra: "514 por 514", "771 de fondo"
    s = s.replace(/\b(\d{3,4}) x (\d{2,4})(?: x (\d{2,3}))?\b(?! ?(?:px|pixeles|personas))/g, (t, a, b, z) => +a >= 100 && +a <= 4000 && +b >= 50 ? `${+a / 100} x ${+b / 100}${z ? ` x ${+z / 100}` : ''}` : t).replace(/\b(\d{3,4})(?= (?:de |m de )?(?:ancho|boca|frente|fondo|profundidad|alto|altura)\b)/g, (t, a) => +a >= 100 && +a <= 4000 ? String(+a / 100) : t);
    return s.replace(/[ \t]+/g, ' ');
  }

  function leerTodo(texto, hoy = new Date(), apr = []) {
    // pantallas con forma ("pantalla redonda de 4 x 4", "banner en forma de corazón"): se leen primero para que no corten la medida
    const formas = [], s = prepara(texto, apr).replace(/(?:(?:con|en|de) )?forma (?:de )?(?:un |una )?(?:circulo|circular|redonda|ovalada|rombo|diamante|triangulo|triangular|piramide|corazon|arco|marco|escalera|escalonada|cruz|rectangulo|rectangular)\b|\b(circular(?:es)?|redondas?|ovaladas?|triangular(?:es)?|escalonadas?)\b/g, (m, suelta, i, t) => {
      const an = t.slice(0, i), u = [['dj', /mesa|cabina/g], ['cen', /cenefa/g], ['lat', /laterales/g], ['ban', /banners?/g], ['pant', /pantalla|espalda|led/g]].map(([k, re]) => [k, Math.max(-1, ...[...an.matchAll(re)].map(x => x.index))]).sort((x, y) => y[1] - x[1])[0];
      if (suelta && (u[1] < 0 || u[0] === 'dj')) return m;
      formas.push({ p: u[1] < 0 ? 'pant' : u[0], f: [[/circul|redond|ovalad/, 'circulo'], [/rombo|diamante/, 'rombo'], [/triang|piramide/, 'triangulo'], [/corazon/, 'corazon'], [/arco/, 'arco'], [/marco/, 'marco'], [/escaler|escalon/, 'escalera'], [/cruz/, 'cruz'], [/rectang/, 'rect']].find(([re]) => re.test(m))[1] }); return '' }).replace(/ {2,}/g, ' '), usado = new Array(s.length).fill(false);
    const marca = (i, n) => { for (let k = i; k < i + n && k < s.length; k++) usado[k] = true };
    const busca = (re, f) => { const g = new RegExp(re.source, 'g'); let m, hubo = false; while ((m = g.exec(s))) { if (!usado.slice(m.index, m.index + m[0].length).some(Boolean) && f(m) !== false) { marca(m.index, m[0].length); hubo = true } if (!m[0].length) g.lastIndex++ } return hubo };
    const tiene = re => re.test(s);
    const o = { ancho: null, fondo: null, cambios: {}, extras: {}, cliente: { nom: '', ev: '', lu: '', fe: '', h3: '' }, sinPrecio: [], dudas: [], entendi: [], noEntendi: [], resumen: '' };
    const c = o.cambios, ent = x => o.entendi.push(x), f1 = v => String(Math.round(v * 100) / 100).replace('.', ',');
    const no = w => new RegExp('\\b(sin|sac[aá]\\w*|quit[aá]\\w*|borra\\w*|no (lleva|necesit\\w+|quier\\w+|hace falta|va|van)|no hace falta( la| el)?)( (el|la|los|las))? ' + w);

    o.mas = []; o.rel = {};
    // pantalla sola, sin tarima
    if (busca(/\bsin (?:la )?(?:tarima|escenario)\b|\bsolas?\b(?! ?pantalla)|\bsolo(?= (?:la |una )?pantalla)/, m => { if (/^sola/.test(m[0]) && !/pantalla/.test(s.slice(0, m.index))) return false })) { o.solo = 1; ent('Pantalla sola, sin tarima') }
    // empezar de nuevo
    if (busca(/\b(empeza(mos)? de (cero|nuevo)|arranca(mos)? de cero|borra todo|saca todo|limpia todo)\b/, () => { })) { o.limpio = true; ent('Arranco de cero') }
    // estructuras aparte y accesorios: van antes para que sus medidas no se tomen como las del escenario
    const DIM = '(?: de)?(?: ' + N + ' x ' + N + '(?: x ' + N + ')?(?: m)?)?';
    if (busca(no('(mangrullo|foh)'), () => { c.foh = 0 })) ent('Sin puesto de control');
    else if (busca(new RegExp('\\b(?:mangrullo|foh)\\b' + DIM), () => { c.foh = 1 })) ent('Puesto de control (FOH)');
    busca(new RegExp('(?:' + N + ' )?torre delay' + DIM + '(?:(?: de)? ' + N + ' m)?'), m => { const v = num(m[1]) || 2; o.extras.delay = v });
    busca(new RegExp('(?:' + N + ' )?practicables?' + DIM + '(?: (?:de|a) ' + N + ' m)?(?: de (?:alto|altura))?'), m => { o.extras.prac = num(m[1]) || 1 });
    busca(new RegExp('(?:' + N + ' )?torres? (?:de|para) (?:las? )?(?:camaras?|seguidor|filmacion)(?: de ' + N + ' m)?'), m => { const h = Math.max(2, Math.min(4, Math.round(num(m[2]) || 2))); for (let i = 0; i < (num(m[1]) || 1); i++)o.mas.push({ k: 'mang:' + h }); ent(`Torre de cámara o seguidor, piso a ${h} m`) });
    busca(new RegExp('(?:' + N + ' )?(?:palcos?|plataformas?|tarimas? (?:sueltas?|aparte|chicas?|para (?:el |la |los )?(?:dj|prensa|novios|camaras?|discapacitados|silla de ruedas))|pistas? de baile)(?: (?:de prensa|vip|elevad[oa]|para (?:el |la |los )?[a-z]+))?(?: de)? ' + N + ' x ' + N + '(?: m)?(?:(?: a| x) ' + N + '(?: m)?)?(?: de (?:alto|altura))?'), m => {
      const q = v => Math.max(1, Math.min(9, Math.round(v / 2.57))), a = q(num(m[2])), b = q(num(m[3])), h = Math.max(.5, Math.min(2, Math.round((num(m[4]) || .5) * 2) / 2)), k = `plat:${h}:${Math.max(a, b)}x${Math.min(7, a, b)}`;
      for (let i = 0; i < Math.min(8, num(m[1]) || 1); i++)o.mas.push({ k }); ent(`Tarima aparte de ${f1(Math.max(a, b) * 2.57)} × ${f1(Math.min(a, b) * 2.57)} m, a ${f1(h)} m`) });
    busca(new RegExp('(?:' + N + ' )?barras?(?: layher| de tragos| para tragos)?(?: de)? ' + N + ' m(?: de (?:largo|frente))?'), m => { const n = Math.max(1, Math.min(8, Math.round(num(m[2]) / 2.57))); for (let i = 0; i < Math.min(8, num(m[1]) || 1); i++)o.mas.push({ k: 'cubo:2.5:' + n }); ent(`Barra de ${f1(n * 2.57)} m`) });
    busca(new RegExp('\\b(?:portal|arco|portico)(?: de (?:ingreso|entrada|acceso|bienvenida))?(?: de ' + N + ' m)?(?: de (?:alto|altura))?'), m => { const v = num(m[1]) || 5, h = [4, 5, 5.5, 6].reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a); o.mas.push({ k: 'port:' + h }); ent(`Portal de ingreso de ${f1(h)} m de alto`) });
    busca(new RegExp('\\b(?:tunel|manga|pergola)(?: de (?:ingreso|entrada|acceso|led))?(?: de ' + N + ' m)?(?: de largo)?'), m => { const n = Math.max(1, Math.min(16, Math.round((num(m[1]) || 7.71) / 2.57))); o.mas.push({ k: 'tun:3:' + n }); ent(`Túnel de ${f1(n * 2.57)} m`) });
    // medidas en módulos: "4 módulos de ancho por 2 de fondo", "5 x 3 módulos"
    busca(new RegExp(N + ' modulos?(?: de (?:ancho|frente|boca))? (?:x|por|y) ' + N + '(?: modulos?)?(?: de (?:fondo|profundidad))?|' + N + ' x ' + N + ' (?:modulos|cubos|panos)'), m => { const a = num(m[1] || m[3]), b = num(m[2] || m[4]); if (!(a >= 1 && a <= 14 && b >= 1 && b <= 5)) return false; o.ancho = a * 2.57; o.fondo = Math.round(b * 257) / 100 });
    if (formas.length) o.formas = formas;
    // cómo va montada: colgada desde arriba, o apilada desde la base con ratchets
    // base de truss: marco en el piso, con o sin columnas
    busca(new RegExp('(?:una? )?(?:base|cubo|cuadrado|marco|cabina|cajon)(?: cuadrad[ao])? de truss?(?: de)?(?: (20|25) ?x ?(?:20|25)(?: de)?)?(?: ' + N + ' x ' + N + '(?: x ' + N + ')?(?: m| metros)?)?(?:,? (?:con |y )?(?:4 )?(?:columnas?|patas?|alto)(?: de)? ' + N + '(?: m| metros)?)?(?:,? (?:y )?con piso)?'), m => { const h = num(m[4] || m[5]); (o.mas ??= []).push({ bt: { s: m[1] || '25', x: num(m[2]) || 3, y: num(m[3]) || 3, h: h ?? (/^cubo|^cabina/.test(m[0].replace(/^una? /, '')) ? 3 : 0), t: 1, p: /con piso/.test(m[0]) ? 1 : 0 } }); ent(`Base de truss de ${f1(num(m[2]) || 3)} × ${f1(num(m[3]) || 3)} m${h ? `, con columnas de ${f1(h)} m` : ''}`) });
    // columnas LED: varias pantallas angostas en fila, con la punta inclinada
    busca(new RegExp(N + ' (?:columnas?|tiras?|totems?|banderas?|banners?|pantallas? verticales?)(?: de)?(?: (?:pantallas?|led))*(?: verticales)?(?: de)?(?: ' + N + ' x ' + N + '(?: m| metros)?)?(?:,? (?:separad[ao]s|cada)(?: a| por)? ' + N + '(?: m| metros)?)?(?:,? (?:con )?(?:la )?(?:punta|parte de arriba)(?: de arriba)?(?: de ' + N + '(?: m| metros)?)? ?(?:inclinad|doblad|quebrad)a(?: ' + N + '(?: grados)?)?|,? (?:quebrad|inclinad|doblad)[ao]s)?'), m => { const c = num(m[1]); if (!(c >= 2 && c <= 12) || !/pantalla|led|totem|banner/.test(m[0]) || /banner|bandera/.test(m[0]) && !/inclinad|doblad|quebrad/.test(m[0])) return false; const a = num(m[2]) || .5, b = num(m[3]) || 3, w = Math.min(a, b), h = Math.max(a, b), qd = /inclinad|doblad|quebrad/.test(m[0]); (o.mas ??= []).push({ led: { n: c, w, h, sp: Math.max(0, Math.round(((num(m[4]) || w + .6) - w) * 100) / 100), qb: qd ? num(m[5]) || 1 : 0, qa: num(m[6]) || 35, z: 0, ap: 'l' } }); ent(`${c} banners LED de ${f1(w)} × ${f1(h)} m${qd ? ', con la punta inclinada' : ''}`) });
    // puentes de truss: sección, largo, apoyos, altura y pantalla colgada
    busca(new RegExp('(?:(?:(?:un|una|con|' + N + ') )?(?:puentes?|porticos?|porterias?|arcos?|goal ?posts?) (?:de |con |en )*)?(?:un |el )?truss?e?s?\\b(?:(?! y (?!(?:una |la |con )?(?:pantalla|patas?|columnas?|torres?|raptors?)))(?:[^;\\n.]|\\.(?=\\d)))*'), m => {
      let t = m[0]; const q = {}, x = re => { const k = re.exec(t); if (k) t = t.replace(k[0], ' '); return k }, R = z => new RegExp(z);
      const can = Math.min(6, num(m[1]) || 1); let k = x(/\b(20|25|0\.20?|0\.25) ?x ?(?:20|25|0\.20?|0\.25)\b(?: ?cm)?/); q.s = k ? (/25/.test(k[1]) ? '25' : '20') : /grande|riel|para puentes|de puente/.test(t) ? 'G' : '25';
      k = x(R('(?:pantalla|led)[a-z ]*? (?:de )?' + N + ' x ' + N)); if (k) { q.w = num(k[1]); q.hl = num(k[2]) }
      k = x(/raptors? ?(?:modelo |de |la )?(3\.6|5\.2|6\.2|325)?/); if (k) { q.ap = 't'; if (k[1]) q.mod = k[1] } if (q.ap || /telescop|patas|torres? elev|elevador/.test(t)) { q.ap = 't'; k = x(R(N + ' (?:patas?|torres?)')); if (k) q.n = num(k[1]) } else if (/columna/.test(t)) { q.ap = 'c'; k = x(R(N + ' columnas?')); if (k) q.n = num(k[1]) } else if (/linga|colgad[oa] del? (?:el )?techo/.test(t)) q.ap = 'e';
      k = x(/(?:(primer|segund|tercer)[ao]? (?:altura|nivel|tramo)|(?:altura|nivel) ([123])\b(?! ?m))/); if (k) q.nv = k[2] ? +k[2] : { primer: 1, segund: 2, tercer: 3 }[k[1]];
      k = x(R('\\ba ' + N + '(?: m)?(?: de (?:alto|altura))?')) || x(R(N + '(?: m)? de (?:alto|altura)')); if (k) q.alt = num(k[1]);
      k = x(R('(?:de |largo )' + N + '(?: m)?')); if (k) q.L = num(k[1]);
      if (q.alt && !q.ap) q.ap = 'c'; if (q.alt && q.ap === 't') { q._a = q.alt; delete q.alt; delete q.nv }
      for (const z of Object.keys(q)) if (q[z] === undefined) delete q[z]; const ob = q._a; delete q._a;
      for (let i = 0; i < can; i++) o.mas.push({ tr: { ...q } });
      ent(`${can > 1 ? can + ' puentes' : 'Puente'} de truss ${{ 20: '20 × 20', 25: '25 × 25', G: 'grande con riel' }[q.s]}${q.L ? ` de ${f1(q.L)} m` : ', de 6 m'}${q.ap === 'c' ? ', con columnas de truss' : q.ap === 'e' ? ', colgado con eslingas' : `, con patas telescópicas${q.mod ? ' Raptor ' + q.mod : ''}`}${q.w ? ` y pantalla de ${f1(q.w)} × ${f1(q.hl)} m` : ''}`); if (ob > 6.2) { o.dudas = [...(o.dudas || []), `Las Raptor llegan a 6,2 m: a ${f1(ob)} m no suben. ¿Era el largo del truss?`] } if (ob) { for (const e of o.mas) if (e.tr && e.tr.ap === 't') e.tr._alt = ob }
    });
    if (busca(/(?:^ ?(?:(?:las|los) )?(?:pantallas?|cenefas?|banners?)(?: (?:de|en) (?:la |las )?pared(?:es)?)? )?(?:(?:va|van|que|se|cuelgan?|colgar|colgad[oa]s?|con|de|del|desde|el|la|unas?) )*(?:(?:e?s)?lingas?(?: (?:de(?:l| la| el)?|desde (?:el|la)|a la|al) (?:techo|vigas?|losa))?|colgad[oa]s? (?:del|desde el|al) (?:techo|cielorraso))\b/, () => { o.parAp = 'c' })) ent('Pantallas de pared colgadas con eslingas');
    busca(/(?:(?:va|van|todo|todas?|armad[oa]s?|montad[oa]s?|sujet[oa]s?|y) )*(?:(?:con )?(?:ratch?et?\w*|ratch\w*|criquets?|criqued?ad[oa]s?|crickets?)(?: desde (?:la )?(?:base|abajo)(?: del (?:armado|escenario))?)?|apilad[oa]s?(?: desde (?:la )?(?:base|abajo))?|desde la base(?: del (?:armado|escenario))?(?: con ratch\w*)?)|\bcolgad[oa]s?\b(?: (?:de|desde) (?:arriba|la torre|las torres))?/, m => { const an = s.slice(0, m.index), u = [['lat', /laterales?/g], ['ban', /banners?/g], ['pant', /pantalla de fondo|espalda|pantalla(?! lateral)/g]].map(([k, re]) => [k, Math.max(-1, ...[...an.matchAll(re)].map(x => x.index))]).sort((a, b) => b[1] - a[1])[0]; if (u[1] < 0) return false; (o.mon ||= []).push({ p: u[0], m: /colgad/.test(m[0]) ? 0 : 1 }) });
    // contrafuerte: el mínimo lo pone la app según el alto; acá solo se refuerza
    const CFR = 'contrafuertes?';
    if (busca(no(CFR), () => { })) { o.cf = 1; c.cfA = 0; c.cfF = 1; c.cfT = 0; o.dudas.push('Dejé el contrafuerte mínimo: desde 4 m de alto la espalda lo necesita para no volcarse.') }
    else {
      const si = () => { o.cf = 1 };
      busca(new RegExp('\\b(?:dobles? ' + CFR + '|' + CFR + ' dobles?|' + CFR + ' (?:(?:de|a) )?(?:5\\.14|2 modulos)(?: m)?(?: (?:para|hacia) atras| de (?:fondo|profundidad|base))?|' + CFR + ' mas (?:largos?|profundos?|grandes?|anchos?|atras))'), () => { si(); c.cfF = 2 });
      busca(new RegExp(CFR + ' (?:en|a) (?:todos (?:los )?(?:ejes|modulos|parantes|lados|verticales)|todo el ancho|toda la espalda|cada (?:eje|modulo|2\\.57(?: m)?))'), () => { si(); c.cfT = 1 });
      busca(new RegExp(CFR + ' mas altos?'), () => { si(); o.rel.cfA = 1 });
      busca(new RegExp(CFR + ' (?:(?:de|a) )?' + N + '(?: m)?(?: de (?:alto|altura))?'), m => { const v = num(m[1]); si(); if (v > 0 && v < 13 && Math.abs(v - 2.57) > .02) c.cfA = Math.min(12, 2 * Math.ceil(v / 2)) });
      busca(new RegExp('(?:(?:agrega|suma|pone|poner|mete|lleva|quiero|necesito)\\w* )?(?:(?:con|un|una|el|la|los|las|mas) )*' + CFR), si);
      if (o.cf) ent('Contrafuerte')
    }
    // cambios relativos: "más ancho", "un módulo más de fondo", "bajá la espalda"
    const REL = { ancho: 'nx', ancha: 'nx', frente: 'nx', boca: 'nx', fondo: 'fondo', profundidad: 'fondo', alto: 'alto', alta: 'alto', altura: 'alto', bajo: 'alto', baja: 'alto', espalda: 'espalda', lengua: 'lengua', pasarela: 'lengua' }, NR = { nx: 'de ancho', fondo: 'de fondo', alto: 'de alto de tarima', espalda: 'de espalda', lengua: 'de lengua' };
    const rel = (k, n) => { o.rel[k] = (o.rel[k] || 0) + n; ent(`${n > 0 ? 'Más' : 'Menos'} ${NR[k]}`) };
    busca(new RegExp('(?:' + N + ' modulos? )(mas|menos)(?: de)? (ancho|frente|boca|fondo|lengua|pasarela)'), m => { rel(REL[m[3]], (m[2] === 'mas' ? 1 : -1) * (num(m[1]) || 1)) });
    busca(/\b(?:espalda|pared) mas (alta|baja)\b/, m => { rel('espalda', m[1] === 'alta' ? 1 : -1) }); busca(/\b(?:lengua|pasarela) mas (larga|corta)\b/, m => { rel('lengua', m[1] === 'larga' ? 1 : -1) });
    busca(/\bmas (ancho|ancha|alto|alta|bajo|baja|angosto|chico|grande)\b/, m => { if (/pantalla|cenefa|techo|torre/.test(s.slice(Math.max(0, m.index - 14), m.index))) return false; if (m[1] === 'grande' || m[1] === 'chico') { const v = m[1] === 'grande' ? 1 : -1; rel('nx', v); rel('fondo', v) } else rel(m[1] === 'angosto' ? 'nx' : REL[m[1]], /baj|angosto/.test(m[1]) ? -1 : 1) });
    busca(/\bmas (?:de )?(fondo|profundidad)\b/, () => { rel('fondo', 1) });
    // pantalla al frente de la cabina del DJ
    const DJ_ = '(?:para|de|del|en|al frente de|delante de|frente a) (?:el |la |los )?(?:frente (?:de|del) (?:la |el )?)?(?:dj|cabina(?: del? dj)?|booth|mesa(?: del? dj)?)', PDJ = 'pantallas?(?: led)?';
    if (busca(new RegExp('\\b(?:sin|sac\\w*|quit\\w*|borra\\w*) (?:la )?' + PDJ + ' ' + DJ_), () => { c.djs = 0 })) ent('Sin pantalla de DJ');
    else busca(new RegExp(PDJ + ' ' + DJ_ + '(?: led)?(?: de| que sea de)?(?: ' + N + ' x ' + N + '(?: m)?)?|' + PDJ + '(?: de)? ' + N + ' x ' + N + '(?: m)? ' + DJ_ + '|(?:frente|cabina|booth) (?:led )?(?:de |del )?dj led(?: de)?(?: ' + N + ' x ' + N + '(?: m)?)?'), m => {
      const a = num(m[1] || m[3] || m[5]), b = num(m[2] || m[4] || m[6]); c.djs = 1; if (a == null) { ent('Pantalla para el DJ'); o.dudas.push('¿De qué tamaño la pantalla del DJ? Puse 3 × 1 m.'); c.djW = 3; c.djH = 1; return }
      c.djW = Math.max(.5, Math.min(40, a)); c.djH = Math.max(.5, Math.min(12, b)); ent(`Pantalla para el DJ de ${f1(c.djW)} × ${f1(c.djH)} m`) });
    // "espalda de pantalla", "espalda LED de 5 x 3", "espalda de 5 x 2": es la pantalla de atrás
    const EP = '(?:(?: (?:de|con|en))?(?: (?:pantallas?|led))+)';
    busca(new RegExp('espalda' + EP + '?(?: de| que sea de)? ' + N + ' x ' + N + '(?: m)?(?: (?:de |en )?(?:led|pantalla(?: led)?))?|pantallas?(?: led)?(?: de| en| para)(?: la)? espalda(?: led)?(?: de)? ' + N + ' x ' + N + '(?: m)?|' + N + ' x ' + N + '(?: m)? de espalda'), m => { o._pW = num(m[1] || m[3] || m[5]); o._pH = num(m[2] || m[4] || m[6]); o._esp = 1 });
    if (!o._pW) busca(new RegExp('espalda' + EP + '(?:(?: de)? ' + N + '(?: m)?(?: de (?:alto|altura))?)?|pantallas?(?: led)? (?:de|en|para)(?: la)? espalda'), m => { o.pantLlena = num(m[1]) || 0; c.pant = 1; ent('Espalda de pantalla LED, a todo el ancho' + (o.pantLlena ? `, de ${f1(o.pantLlena)} m de alto` : '')) });
    busca(new RegExp('cenefa(?: (?:de |en )?(?:pantalla )?led| de pantalla)?(?: de)? ' + N + ' x ' + N + '(?: m)?'), m => { c.cenW = num(m[1]); c.cenefa = Math.min(8, num(m[2])); ent(`Cenefa LED de ${f1(c.cenW)} × ${f1(c.cenefa)} m`) });
    // espalda medida desde la tarima, no desde el suelo
    const SOB = '(?:(?:contando |medid[oa]s? |libres? )*(?:desde|sobre|arriba de|por encima de|encima de|a partir de) (?:el piso de )?(?:la tarima|el escenario|el piso del escenario|tarima))';
    busca(new RegExp('espalda(?: (?:de|a|con))? ' + N + '(?: m)?(?: de (?:alto|altura))? ' + SOB + '|espalda ' + SOB + '(?: de| a)? ' + N + '(?: m)?(?: (?:de (?:alto|altura)|(?:para |hacia )?arriba|mas arriba))?'), m => { const v = num(m[1] || m[2]); if (!(v >= 1 && v <= 13)) return false; o.espSobre = v; ent(`Espalda de ${f1(v)} m contados desde la tarima`) });
    // pantallas en las paredes del lugar, sueltas del escenario
    {
      const LU = '(?:boliche|discoteca|disco|pub|salon|galpon|local|lugar|club)', DO = '(?:(?:(?:que )?(?:va|van|puest[oa]s?|colgad[oa]s?|suelt[oa]s?|repartid[oa]s?) )*(?:(?:en|sobre|por|contra) (?:(?:la|las|una|cada|todas las|los) )?pared(?:es)?(?: (?:de(?:l| la)? )?(?:izquierda|derecha|fondo|atras|entrada|' + LU + '))?|(?:todo |toda |todas |todos )?(?:a la vuelta|alrededor|rodeando)(?: (?:de(?:l| la| todo el)?|el|la) (?:' + LU + '|pista|escenario))?))';
      busca(new RegExp('\\b' + LU + '(?: \\w+)? de ' + N + ' x ' + N + '(?: x ' + N + ')?(?: m)?'), m => { const a = num(m[1]), b = num(m[2]), h = num(m[3]); if (a < 4 || b < 4) return false; o.sala = [a, b, h || 0]; ent(`Lugar de ${f1(a)} × ${f1(b)} m${h ? `, ${f1(h)} m de alto` : ''}`) });
      if (busca(/\b(?:sin|saca(?:le|me|r)?|quita(?:le|me|r)?|borra(?:me)?) (?:las? |los )?(?:pantallas?|cenefas?|banners?)(?: led)? (?:de|en) (?:la |las )?pared(?:es)?\b/, () => { o.sinPar = true })) ent('Sin pantallas en pared');
      else busca(new RegExp('(?:' + DO + ' (?:con |unas? |unos )?)?(?:' + N + ' )?(?:cenefas?|pantallas?|banners?|baners?|paneles?)(?: (?:led|suelt[oa]s?|chic[oa]s?|vertical(?:es)?|colgad[oa]s?))*(?: de ' + N + '(?: x ' + N + ')?(?: m)?(?: de alto)?)?(?: ' + DO + ')*(?: de ' + N + '(?: x ' + N + ')?(?: m)?(?: de alto)?)?(?: a ' + N + ' m(?: de(?:l| la)? (?:altura|alto|suelo|piso))?)?'), m => {
        const t = m[0]; if (!/pared|a la vuelta|alrededor|rodeando/.test(t)) return false;
        const cen = /cenefa/.test(t), A = num(m[2]) ?? num(m[4]), B2 = num(m[2]) != null ? num(m[3]) : num(m[5]), q = { t: cen ? 'cen' : 'sue', n: num(m[1]) || 0 };
        if (B2 != null) { q.w = A; q.h = B2 } else if (A != null) q.h = A; if (num(m[6]) != null) q.z = num(m[6]);
        q.m = /izquierda/.test(t) ? 'i' : /derecha/.test(t) ? 'd' : /entrada/.test(t) ? 'e' : /pared(?:es)?(?: de(?:l| la)?)? (?:fondo|atras)/.test(t) ? 'f' : null; o.par = q;
        ent(`${cen ? 'Cenefa LED' : q.n > 1 ? q.n + ' pantallas LED' : 'Pantallas LED'} en ${{ i: 'la pared izquierda', d: 'la pared derecha', e: 'la pared de entrada', f: 'la pared del fondo' }[q.m] || 'las paredes, a la vuelta del lugar'}${q.w ? ` de ${f1(q.w)} × ${f1(q.h)} m` : q.h ? `, de ${f1(q.h)} m de alto` : ''}`)
      });
      const AP = [[/\b(?:(?:las|los|pantallas?|cenefas?|banners?|va|van|apoyad[oa]s?|armad[oa]s?|montad[oa]s?|colgad[oa]s?|con|en|sobre|de|una|las|unas) )*perchas?(?: (?:con|y|de) (?:su |una )?bases?)?\b/, 'b', 'Apoyadas en perchas con base'], [/\b(?:(?:las|los|pantallas?|cenefas?|banners?|va|van|apoyad[oa]s?|armad[oa]s?|montad[oa]s?|con|en|sobre|un|una|marcos?|torres?|modulos?|layher|de) )*0\.7[03]?(?: m)?(?: (?:layher|de fondo))?(?: (?:por|a cada|de cada|en cada) (?:lado|costado))\b/, 'l', 'Apoyadas en marcos Layher de 0,73, uno por lado'], [/\b(?:(?:las|los|pantallas?|cenefas?|banners?|va|van|con) )*(?:amurad[oa]s?|atornillad[oa]s?|fijad[oa]s?)(?: (?:a|en) (?:la|las) pared(?:es)?)?\b/, 'p', 'Fijadas a la pared']]; for (const [re, k, n] of AP) if (busca(re, () => { o.parAp = k })) ent(n);
    }
    // banners y lonas impresas: dónde van y de qué medida
    o.ban = [];
    const BN = '(?:banners?|baners?|lonas? impresas?|graficas?|gigantografias?|backing|carteles?|cartel)', DB = '(?:(?: (?:de |en )?(?:pantalla )?led| de pantalla| impres[oa]s?| de lona| con (?:el )?(?:logo|marca|nombre)| del? (?:sponsor|auspiciantes?|marca))*)', LG = '(?: (?:a los (?:costados|lados)|laterales|en los (?:costados|lados|laterales)|a cada (?:lado|costado)|(?:en|sobre|para|de) (?:la |las |el )?(?:espalda|frente(?: de (?:la )?tarima)?|adelante|tarima|cenefa|torres|fondo|arriba)|al frente|adelante|al fondo|atras|arriba))?';
    if (busca(no(BN), () => { o.sinBan = true })) ent('Sin banners');
    else {
      busca(new RegExp('\\bcenefa (?:impresa|de lona|con (?:el )?(?:logo|marca|nombre))' + '(?:(?: de)? ' + N + ' m)?'), m => { o.ban.push({ n: 1, w: 0, h: Math.min(2, num(m[1]) || 1), pos: 'cenefa', imp: 1 }); ent('Cenefa impresa a todo el ancho') });
      busca(new RegExp('(?:' + N + ' )?' + BN + DB + LG + '(?:(?: de)? ' + N + ' x ' + N + '(?: m)?)?' + LG), m => {
        const t = m[0], pos = /costado|lado|laterales/.test(t) ? 'lados' : /cenefa|arriba/.test(t) ? 'cenefa' : /torres/.test(t) ? 'torres' : /espalda|fondo|atras/.test(t) ? 'espalda' : /frente|adelante|tarima/.test(t) ? 'frente' : null;
        let n = num(m[1]) || (pos === 'lados' || pos === 'torres' ? 2 : 1), w = num(m[2]), h = num(m[3]); const p = pos || (n >= 2 ? 'lados' : 'espalda');
        if (w == null) { [w, h] = { lados: [1, 3], torres: [2, 4], espalda: [3, 2], frente: [0, 0], cenefa: [0, 1] }[p]; if (w) o.dudas.push(`¿De qué tamaño los banners? Puse ${f1(w)} × ${f1(h)} m.`) }
        n = Math.min(12, n); const imp = /impres|lona|grafic|gigantograf/.test(t) ? 1 : 0; o.ban.push({ n, w: Math.min(40, w), h: Math.min(14, h), pos: p, ...(imp && { imp }) }); const D = { lados: 'a los costados', torres: 'en las torres', espalda: 'en la espalda', frente: 'en el frente de la tarima', cenefa: 'arriba, de cenefa' }[p];
        ent(`${n > 1 ? n + ' banners' : 'Banner'} ${imp ? 'impreso' + (n > 1 ? 's' : '') : 'LED'} ${D}${w ? ` de ${f1(w)} × ${f1(h)} m` : ', a todo el ancho'}`) });
    }
    if (o._lat) { o.ban.push(...o._lat); delete o._lat }
    // la mesa del DJ es una pantalla LED; el "set de DJ" son los equipos
    busca(/\b(?:mesa|consola) de (?:sonido|mezclas?|luces|iluminacion)\b/, () => { o.dudas.push('La mesa de sonido o de luces es la consola: ya va incluida cuando sumás sonido o luces.') });
    if (busca(no('(mesa|cabina)( (de|del|para el) dj)?'), () => { o.extras.mesa = 0; c.djs = 0; o.sinMesa = true })) ent('Sin mesa');
    else {
      if (busca(/\b(?:mesa|cabina)(?: (?:de|para el|del) dj)? (?:sin pantalla|sin led|comun)\b|\bmueble(?: (?:de|para el|del) dj)?\b/, () => { o.extras.mesa = 1; o.sinPantDJ = true })) { }
      busca(new RegExp('(?:' + N + ' )?(?:mesas?|cabinas?|booth|mesada)(?: led| de led| de pantalla| con pantalla| pantalla)*(?: (?:para|de|del) (?:el |la )?dj)?(?: led| de led| de pantalla(?: led)?| con pantalla(?: led)?)*(?:(?: de| que sea de)? ' + N + ' x ' + N + '(?: m)?|(?: de)? ' + N + ' m)?'), m => {
        if (/salon|invitados|novios/.test(s.slice(m.index, m.index + m[0].length + 14))) return false; const a = num(m[2] || m[4]), b = num(m[3]);
        if (c.djs && a == null) return; c.djs = 1; c.djW = Math.max(.5, Math.min(40, a ?? 2)); c.djH = Math.max(.5, Math.min(12, b ?? 1)); ent(`Mesa LED del DJ de ${f1(c.djW)} × ${f1(c.djH)} m`); if (a == null) o.dudas.push('¿De qué tamaño la mesa LED? Puse 2 × 1 m.') })
    }
    // pantallas laterales con medida
    busca(new RegExp('(?:(?:dos|2) )?pantallas?(?: led)?(?: laterales?| a los (?:costados|lados)) de ' + N + ' x ' + N + '(?: m)?|(?:dos|2) pantallas?(?: led)? de ' + N + ' x ' + N + '(?: m)?(?: (?:laterales|a los (?:costados|lados)|una (?:de|a) cada lado))'), m => { const lw = num(m[1] || m[3]), lh = num(m[2] || m[4]); if (lw > 3 || lh > 5) { (o._lat ||= []).push({ n: 2, w: lw, h: lh, pos: 'lados' }); ent(`Pantallas laterales de ${f1(lw)} × ${f1(lh)} m`); return } c.lateral = 1; c.latW = Math.min(3, num(m[1] || m[3])); c.latH = Math.min(5, num(m[2] || m[4])); ent(`Pantallas laterales de ${f1(c.latW)} × ${f1(c.latH)} m`); if (num(m[1] || m[3]) > 3) o.dudas.push('Las laterales entran de hasta 3 m de ancho en la torre: ¿sirve esa medida?') });
    if (o._lat) { o.ban.push(...o._lat); delete o._lat }
    // descuento e IVA
    busca(/\b(\d{1,2}) ?(?:%|por ciento) (?:de )?descuento\b|\bdescuento (?:de |del )?(\d{1,2}) ?(?:%|por ciento)/, m => { c.descuento = Math.min(50, +(m[1] || m[2])); ent(`Descuento de ${c.descuento} %`) });
    if (busca(/\bsin iva\b/, () => { c.iva = 0 })) ent('Sin IVA'); else if (busca(/\b(con|mas|\+) iva\b/, () => { c.iva = 1 })) ent('Con IVA');
    // pantalla con medida, antes que la tarima para no confundirlas
    busca(new RegExp('pantalla(?: led)?(?: de fondo| atras| grande| gigante)?(?: de)? ' + N + ' x ' + N + '(?: m)?(?: de fondo| (?:en|para|sobre) la espalda| atras)?'), m => { o._pW = num(m[1]); o._pH = num(m[2]) });
    // sumar cubos a lo que ya está: "agregale otro cubo a la derecha", "2 cubos más atrás"
    { const LD = '(?:(?:al|a|en|de|del|por|hacia) )?(?:(?:el|la|lo) )?(?:(?:costado|lado|parte de) )?(derecha|izquierda|atras|detras|adelante|delante|arriba|encima|costado|lado)(?: del escenario| de la tarima)?', q = m => { const w = m[3], a = num(m[2]); (o.cub ||= []).push({ n: Math.max(1, num(m[1]) || 1), alto: a >= .5 && a <= 2 ? Math.round(a * 2) / 2 : 0, lado: w === 'izquierda' ? 'i' : /atras|detras/.test(w) ? 'at' : /delante/.test(w) ? 'ad' : /arriba|encima/.test(w) ? 'ar' : 'd' }); if (/costado|lado/.test(w)) o.dudas.push('Lo puse a la derecha: si era del otro lado, decime «a la izquierda».') };
      busca(new RegExp('(?:(?:agrega|suma|pone|mete|quiero|poner|agregar|sumar)\\w* )?(?:' + N + ' |un )?(?:otros? )?cubos? (?:mas )?(?:de ' + N + '(?: m)?(?: de (?:alto|altura))? )?(?:mas )?' + LD), q);
      const g = o.cub ? 0 : busca(/(?:agrega|suma|pone|mete)\w* (?:un |otro |1 )(?:otro )?cubo(?: mas)?(?! de \d| ?\d)|\botro cubo(?: mas)?\b/, () => { (o.cub ||= []).push({ n: 1, alto: 0, lado: 'd' }); o.dudas.push('No dijiste de qué lado: lo puse a la derecha.') }) }
    // varios cubos o escenarios iguales: "2 cubos de 5,14 x 5,14", "3 cubos de 2,57"
    busca(new RegExp(N + ' (?:cubos?|escenarios|tarimas|bloques?)(?: iguales)?(?: de)? ' + N + '(?: m)?(?: x ' + N + ')?(?: x ' + N + ')?(?: m)?'), m => {
      if (o.ancho != null) return false; const n = num(m[1]), a = num(m[2]), b = m[3] == null ? a : num(m[3]), z = num(m[4]);
      if (!(n >= 1 && n <= 8 && a >= 1 && a <= 40 && b >= 1 && b <= 20)) return false;
      if (z != null && z <= 2.5) c.alto = z;
      if (a < 3.8 && n > 1) { o.ancho = a * n; o.fondo = b; ent(`${n} cubos de ${f1(a)} × ${f1(b)} m, pegados`); o.dudas.push('Puse los cubos pegados: ¿van juntos o separados?') }
      else { o.ancho = a; o.fondo = b; o.copias = n; if (n > 1) { ent(`${n} escenarios separados`); o.dudas.push('Puse los cubos separados: ¿van juntos o separados?') } }
    });
    // medidas: ancho x fondo (x alto)
    busca(new RegExp(N + ' x ' + N + '(?: x ' + N + ')?(?: m)?(?: de (alto|altura))?'), m => {
      if (o.ancho != null) return false; const a = num(m[1]), b = num(m[2]), z = num(m[3]);
      if (!(a >= 2 && a <= 40 && b >= 1 && b <= 20)) return false;
      if (!/(?:escenario|tarima)[^,.;]{0,14}$/.test(s.slice(Math.max(0, m.index - 26), m.index)) && /pantalla|led|lona|banner|cartel|telon|mesa|cabina|carpa|camarin|pasillo|rampa|gazebo|torres?|stand|deposito/.test(s.slice(Math.max(0, m.index - 22), m.index))) return false;
      o.ancho = a; o.fondo = b; if (z != null && z <= 2.5) c.alto = z; return true
    });
    busca(new RegExp('(?:boca|frente|ancho)( de)? ' + N + '|' + N + '(?: m)? de (?:boca|frente|ancho)'), m => { const v = num(m[2] || m[3]); if (!(v >= 3 && v <= 40)) return false; o.ancho = v });
    busca(new RegExp('(?:fondo|profundidad)( de)? ' + N + '(?!(?: m)? de alt)|' + N + '(?: m)? de (?:fondo|profundidad)'), m => { const v = num(m[2] || m[3]); if (!(v >= 1 && v <= 20)) return false; o.fondo = v });
    if (o.ancho != null || o.fondo != null) ent(`Escenario de ${o.ancho != null ? f1(o.ancho) : '¿?'} × ${o.fondo != null ? f1(o.fondo) : '¿?'} m`);
    if (o.ancho != null && o.fondo == null) o.dudas.push('¿Qué fondo necesitan? Tomé el que ya estaba.');

    // alto de tarima
    busca(new RegExp('(?:tarima|escenario|piso|altura del escenario)[^.\\n]{0,25}?(?:a|de) ' + N + '(?: m)? ?(?:de (?:alto|altura)|del piso|de piso)|(?:altura|alto) de (?:la )?tarima (?:de )?' + N + '|' + N + '(?: m)? de (?:alto|altura)(?! de (?:espalda|pared|techo|pantalla))|\\b(?:alto|altura)(?: de)? ' + N + '(?: m)?'), m => {
      const v = num(m[1] || m[2] || m[3] || m[4]); if (!(v > 0 && v <= 2.5)) return false; c.alto = v });
    if (/\b(a ras del piso|a nivel del piso|bajito|bajita)\b/.test(s)) { c.alto = .5; busca(/a ras del piso|a nivel del piso|bajit[oa]/, () => { }) }
    if (c.alto != null) ent(`Tarima a ${f1(c.alto)} m`);

    // espalda
    if (busca(no('(espalda|pared de fondo|fondo de estructura)'), () => { c.espalda = 0 })) ent('Sin espalda');
    else busca(new RegExp('(?:espalda|pared( de fondo)?|estructura de fondo|fondo de estructura)(?: (?:de|a|con))? ' + N + '(?: m)?(?: de (?:alto|altura))?(?: (?:de|con|por|x) (?:base (?:de )?)?' + N + '(?: m)?(?: de (?:base|fondo|profundidad))?)?'), m => {
      const v = num(m[2]), b = num(m[3]); if (!(v >= 3 && v <= 14)) return false; c.espalda = Math.round(v * 2) / 2; if (Math.abs(c.espalda - v) > .01) o.dudas.push(`Pidieron ${f1(v)} m de espalda: los verticales van de a 0,50 m, queda en ${f1(c.espalda)}.`); ent(`Espalda de ${f1(c.espalda)} m de alto`);
      if (b != null) { if (b > 2 && b < 3 && c.espalda >= 4) ent('Base de la espalda con contrafuerte de 2,57 m, por detrás'); o.dudas.push(`¿Los ${f1(b)} m de la espalda van dentro del fondo de la tarima o por detrás? La puse por detrás.`) }
    });

    // techo
    if (busca(no('techo'), () => { c.techo = 0 })) ent('Sin techo');
    else if (busca(/\b(techo|techado|techada|cubierto|cubierta|que no se mojen|por si llueve|lluvia)\b(?: (?:de|a) (\d+(?:\.\d+)?)(?: m)?(?: de (?:alto|altura))?)?/, m => { c.techo = 1; if (m[2] && +m[2] >= 4) { c.techoH = Math.min(12, +m[2]); if (+m[2] > 12) o.dudas.push('El techo más alto que calculo es de 12 m.') } })) ent(c.techoH ? `Techo a ${f1(c.techoH)} m` : 'Techo');

    // pantallas
    const sinPant = busca(no('(pantallas?|led)'), () => { c.pant = 0; c.lateral = 0; c.cenefa = 0 });
    if (sinPant) ent('Sin pantallas');
    else {
      if (busca(/\bpantallas? (led )?(a los (costados|lados)|laterales?)|\blaterales\b|dos pantallas (a los costados|a los lados)/, () => { c.lateral = 1 })) ent('Pantallas laterales');
      if (o._pW) { c.pant = 1; c.pantW = Math.min(40, o._pW); c.pantH = Math.min(12, o._pH) }
      if (c.pant == null && busca(/\bpantalla( led)?( de fondo| atras| grande| gigante| central| al fondo)?\b|\bpantallas led\b|\bled de fondo\b/, m => { if (c.lateral && !m[2]) return false; c.pant = 1 })) { }
      if (c.pant && o.pantLlena == null) { ent(c.pantW ? `${o._esp ? 'Espalda de pantalla LED' : 'Pantalla de fondo'} de ${f1(c.pantW)} × ${f1(c.pantH)} m` : 'Pantalla de fondo'); if (!c.pantW) o.dudas.push('¿De qué tamaño quieren la pantalla de fondo?') }
    }
    if (busca(no('cenefa'), () => { c.cenefa = 0 })) ent('Sin cenefa');
    else busca(new RegExp('cenefa(?: (?:de |en )?(?:pantalla )?led| de pantalla)?(?: de ' + N + '(?: m)?(?: de (?:alto|altura))?)?'), m => { const v = num(m[1]); c.cenefa = v && v <= 8 ? Math.round(v * 2) / 2 : 1; c.cenW = 0; ent(`Cenefa LED a todo el ancho, de ${f1(c.cenefa)} m`) });
    if ((c.pant || c.cenefa) && c.espalda === 0) o.dudas.push('La pantalla y la cenefa necesitan espalda: ¿la sumamos?');

    // "tarima a 1 m", "cubos ... a 1,50 m"
    if (c.alto == null) busca(new RegExp('\\ba ' + N + '(?: m)?\\b(?! ?(?:x|personas|dias|hs|horas|%|de (?:espalda|pantalla|techo|distancia)))'), m => {
      const v = num(m[1]), pre = s.slice(Math.max(0, m.index - 45), m.index), u = pre.match(/tarima|escenario|cubos?|piso|espalda|techo|pared|torre|pantalla|cenefa/g);
      if (c.alto != null || !(v > 0 && v <= 2) || !u || !/tarima|escenario|cubo|piso/.test(u.at(-1))) return false; c.alto = v; ent(`Tarima a ${f1(v)} m`)
    });
    // lengua o pasarela
    if (busca(no('(lengua|pasarela)'), () => { c.lengua = 0 })) ent('Sin lengua');
    else busca(new RegExp('(?:lengua|pasarela|pasillo hacia el publico)(?: de ' + N + '( modulos?| m)?(?: de largo)?)?'), m => {
      const v = num(m[1]); c.lengua = v == null ? 2 : m[2] && m[2].includes('mod') ? Math.round(v) : Math.max(1, Math.round(v / 2.57)); c.lengua = Math.min(6, c.lengua);
      ent(`Lengua de ${c.lengua} ${c.lengua > 1 ? 'módulos' : 'módulo'}`); if (v == null) o.dudas.push('¿De qué largo la lengua? Puse 2 módulos (5,14 m).')
    });

    // torres
    if (busca(no('torres?'), () => { c.torres = 0 })) ent('Sin torres');
    else busca(new RegExp('(?:(?:dos|2|un par de) )?torres?(?: de sonido)?(?:(?: (?:de|a))?(?: ' + N + ' x ' + N + ' x| ' + N + ' x)? ' + N + ' m)?(?: de (?:alto|altura))?'), m => { const v = num(m[4]); if (v != null && v < 2) return false; c.torres = v == null ? 8 : Math.min(8, Math.max(2, Math.round(v / 2) * 2)); ent(`Torres de ${c.torres} m`); if (v > 9) o.dudas.push(`Pidieron torres de ${f1(v)} m: la app calcula hasta 8 m, lo más alto va con cálculo aparte.`) });

    // público y VIP
    let pub = null;
    busca(new RegExp(N + ' (?:personas|pers|asistentes|invitados|espectadores|almas|tipos|chicos|jovenes)|(?:para|publico de|capacidad( de| para)?) ' + N + ' (?:personas|de publico|pers)?'), m => { const v = num(m[1] || m[3]); if (!(v >= 10 && v <= 100000)) return false; if (/vip/.test(s.slice(Math.max(0, m.index - 12), m.index + m[0].length + 10))) return false; pub = v });
    if (busca(no('vip'), () => { c.vip = 0 })) ent('Sin VIP');
    else busca(new RegExp('(?:vip(?: de| para)? ' + N + '(?: personas| pers)?|' + N + ' (?:personas |pers )?(?:en el |en )?vip|\\bvip\\b)'), m => {
      const v = num(m[1] || m[2]); if (v != null && v >= 10) { c.vip = Math.min(1000, Math.round(v / 50) * 50 || 50); ent(`VIP para ${c.vip} personas`) } else if (c.vip == null) { c.vip = 200; o.dudas.push('¿Para cuántas personas el VIP? Puse 200.'); ent('VIP') }
      if (/(vip elevad|vip en altura|vip arriba|vip con tarima|tarima vip|vip en alto|elevado)/.test(s)) { c.vipAlto = 1 }
    });
    if (c.vipAlto) { ent('VIP elevado a 1 m'); busca(/elevad[oa]|en altura|vip arriba/, () => { }) }
    if (pub) ent(`Público de ${pub.toLocaleString('es-AR')} personas`);

    // sonido, banda, dj
    const sinSon = busca(/(sin sonido|el sonido (lo )?(ponen?|traen?|tienen?|esta)|sonido (propio|ya (esta|lo tenemos))|no (necesitamos|hace falta|lleva) (el )?sonido)/, () => { c.cajas = 0; c.subs = 0 });
    if (sinSon) ent('Sin sonido');
    const banda = busca(/\b(banda|bandas|musica en vivo|en vivo|musicos|grupo|orquesta|cantante|folklore|cumbia|rock|cuarteto|recital)\b/, () => { });
    if (banda && !tiene(/\bbanda de (rock|cumbia)? ?(sonido|led)\b/)) {
      Object.assign(o.extras, { bat: 1, ampg: 2, ampb: 1, mics: 1, mon: 6, cmon: 1 }); ent('Backline para banda: batería, amplificadores, micrófonos y monitores'); o.dudas.push('¿Cuántos músicos son y traen backline propio?')
    }
    const sonido = !sinSon && busca(/\b(sonido|line ?array|parlantes|audio)\b/, () => { });
    if (!sinSon && pub && (sonido || banda || tiene(/\bdj\b/))) {
      const [cj, sb] = pub <= 300 ? [2, 2] : pub <= 1000 ? [4, 2] : pub <= 3000 ? [6, 4] : pub <= 8000 ? [8, 6] : [12, 8]; c.cajas = cj; c.subs = sb;
      ent(`Sonido para ${pub.toLocaleString('es-AR')} personas: ${cj} cajas y ${sb} subs por lado`); o.dudas.push('Propuse el sonido por la cantidad de gente: confirmalo con el cliente.')
    } else if (sonido && !pub) { c.cajas = 4; c.subs = 2; ent('Sonido: 4 cajas y 2 subs por lado, hasta saber cuánta gente va'); o.dudas.push('¿Cuánta gente esperan? Define el sonido.') }

    // ya tienen escenario
    if (busca(/((el )?(escenario|tarima) (ya )?(lo |la )?(tienen|ponen|tiene|pone|esta)|ya tienen (escenario|tarima)|sin escenario)/, () => { })) { o.sinEscenario = true; ent('Ya tienen escenario'); o.dudas.push('Dicen que ya tienen escenario: cotizá solo lo demás y sacá la tarima del total si no va.') }
    // luces
    if (busca(no('(luces|iluminacion)'), () => { Object.assign(c, { beam: 0, wash: 0, frontal: 0, stormer: 0, seguidor: 0, luzMod: 0, filas: 0 }) })) ent('Sin luces');
    else if (busca(/\b(luces|iluminacion)\b(?! del predio)/, () => { })) { Object.assign(c, { beam: 8, wash: 8, frontal: 4, hazer: 1 }); ent('Luces: 8 beam, 8 wash y 4 frontales'); o.dudas.push('Puse un set de luces básico: confirmá cantidades.') }
    busca(new RegExp('(?:' + N + ' )?(?:cabezas? moviles|beams?)'), m => { const v = num(m[1]); if (v) { c.beam = Math.min(40, v); ent(`${v} beam`) } });
    busca(new RegExp(N + ' (?:cabezas )?wash'), m => { c.wash = Math.min(40, num(m[1])); ent(`${c.wash} wash`) });
    busca(new RegExp(N + ' stormer'), m => { c.stormer = Math.min(24, num(m[1])); ent(`${c.stormer} strobos`) });
    busca(new RegExp(N + ' frontales'), m => { c.frontal = Math.min(24, num(m[1])); ent(`${c.frontal} frontales`) });
    busca(new RegExp('(?:' + N + ' )?blinder'), m => { const v = num(m[1]) || 6; c.luzMod = 3; c.filas = Math.max(1, Math.min(8, Math.ceil(v / 6))); ent(`Fondo de ${c.filas * 6} blinders`) });
    busca(new RegExp(N + ' (?:cajas|line ?array)(?: de line ?array)?( por lado)?'), m => { const v = num(m[1]); c.cajas = Math.min(16, m[2] ? v : Math.ceil(v / 2)); ent(`${c.cajas} cajas por lado`) });
    busca(new RegExp(N + ' subs?( por lado)?'), m => { const v = num(m[1]); c.subs = Math.min(16, m[2] ? v : Math.ceil(v / 2)); ent(`${c.subs} subs por lado`) });
    busca(new RegExp('(?:' + N + ' )?(?:seguidor(?:es)?|canon seguidor)'), m => { const v = num(m[1]) || 1; c.seguidor = Math.min(4, v); ent(`${c.seguidor} ${c.seguidor > 1 ? 'seguidores' : 'seguidor'}`) });
    busca(new RegExp('(?:' + N + ' )?(?:maquinas? de humo|humo)(?! bajo)'), m => { c.hazer = Math.min(6, num(m[1]) || 1); ent('Máquina de humo') });

    // servicios
    if (busca(/(hay (luz|corriente|energia|tomas?)|tienen (luz|corriente|energia)|sin generador|no (necesita|necesitamos|hace falta)( el)? generador|tablero (propio|del lugar)|conexion electrica)/, () => { c.generador = 0 })) ent('Sin generador: hay energía en el lugar');
    else if (busca(/\b(generador|grupo electrogeno|no hay (luz|corriente|energia))\b/, () => { c.generador = 1 })) ent('Generador');
    if (busca(/\b(foh|mangrullo|puesto de control|consola al medio|torre de control)\b/, () => { c.foh = 1 })) ent('Puesto de control (FOH)');

    // días y feriado
    busca(new RegExp('(?:por |durante )?' + N + ' dias'), m => { const v = num(m[1]); if (!(v >= 1 && v <= 30)) return false; c.dias = v; ent(`${v} días`) });
    if (c.dias == null && busca(/\bfin de semana( largo)?\b/, m => { c.dias = m[1] ? 3 : 2 })) ent(`${c.dias} días`);

    // extras del catálogo
    for (const [k, re, def] of EXTRAS) {
      if (o.extras[k] && k !== 'mon') continue;
      busca(new RegExp('(?:' + N + ' (?:de )?)?' + re.source.replace(/^\\b/, '').replace(/\\b$/, '')), m => {
        if (k === 'humo' && c.hazer) { delete c.hazer }
        const n = num(m[1]); if (k === 'mon' && !n && o.extras.mon) return;
        const v = n && n < 10000 ? n : def; if (!v) { o.dudas.push(`¿Cuántas ${k === 'silla' ? 'sillas' : k === 'grada' ? 'plazas de grada' : 'unidades'} necesitan?`); o.extras[k] = 0; return }
        o.extras[k] = v
      });
    }
    for (const [k, v] of Object.entries(o.extras)) if (v && !['bat', 'ampg', 'ampb', 'mics', 'cmon'].includes(k) && !(k === 'mon' && banda)) ent(`${NOMX[k] || k}: ${v}`);
    for (const k of Object.keys(o.extras)) if (!o.extras[k]) delete o.extras[k];

    // fecha y horario
    const anio = hoy.getFullYear(), mes0 = hoy.getMonth() + 1, d0 = hoy.getDate();
    const arma = (d, m, y) => { if (!(d >= 1 && d <= 31)) return ''; if (!m) { m = d >= d0 ? mes0 : mes0 % 12 + 1 } if (!y) y = m < mes0 || (m === mes0 && d < d0) ? anio + 1 : anio; else if (y < 100) y += 2000; const f = new Date(y, m - 1, d); if (f.getMonth() !== m - 1) return ''; return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
    busca(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/, m => { const f = arma(+m[1], +m[2], m[3] && +m[3]); if (!f) return false; o.cliente.fe = f });
    if (!o.cliente.fe) busca(new RegExp('\\b(\\d{1,2}) de (' + Object.keys(MES).join('|') + ')(?: (?:de |del )?(\\d{4}))?'), m => { o.cliente.fe = arma(+m[1], MES[m[2]], m[3] && +m[3]) });
    if (!o.cliente.fe) busca(new RegExp('\\b(?:el|para el|este|el dia|(?:' + Object.keys(DIA).join('|') + '))\\s+(\\d{1,2})\\b(?! (?:m|x|personas|dias|cajas|subs|de (?:alto|ancho|fondo|boca)))'), m => { const f = arma(+m[1]); if (!f) return false; o.cliente.fe = f });
    if (!o.cliente.fe) busca(new RegExp('\\b(?:este|el proximo|proximo|el)\\s+(' + Object.keys(DIA).join('|') + ')\\b'), m => { const dd = (DIA[m[1]] - hoy.getDay() + 7) % 7 || 7, f = new Date(anio, hoy.getMonth(), d0 + dd); o.cliente.fe = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}` });
    if (!o.cliente.fe && busca(/\b(navidad|nochebuena)\b/, () => { })) o.cliente.fe = arma(24, 12); if (!o.cliente.fe && busca(/\b(ano nuevo|fin de ano|31 a la noche)\b/, () => { })) o.cliente.fe = arma(31, 12);
    busca(/\ba las (\d{1,2})(?::(\d\d)| y (media|cuarto))?(?: ?(hs|horas|h))?\b/, m => { let h = +m[1]; if (h > 24) return false; if (h < 12 && /noche|tarde/.test(s)) h += 12; o.cliente.h3 = `${String(h % 24).padStart(2, '0')}:${m[2] || (m[3] === 'media' ? '30' : m[3] ? '15' : '00')}` });
    if (!o.cliente.h3) busca(/\b(a la noche|de noche|nocturno|a la tarde|de tarde|al mediodia|a la manana)\b/, m => { o.cliente.h3 = m[1].replace(/^(a la|de|al) /, '').replace(/^./, x => x.toUpperCase()).replace('Nocturno', 'Noche').replace('Mediodia', 'Mediodía').replace('Manana', 'Mañana') });
    if (o.cliente.fe) { const [y, m, d] = o.cliente.fe.split('-'); ent(`Fecha: ${+d}/${+m}/${y}${o.cliente.h3 ? ', show ' + (o.cliente.h3.includes(':') ? 'a las ' + o.cliente.h3 : o.cliente.h3.toLowerCase()) : ''}`) }

    // evento, nombre y lugar (sobre el texto original, para respetar mayúsculas)
    for (const [re, n] of EVENTOS) if (re.test(s)) { o.cliente.ev = n; busca(re, () => { }); break }
    const orig = String(texto || '');
    const mn = orig.match(/\b(?:[Ss]oy|[Mm]e llamo|[Hh]abla|[Tt]e escribe|[Ll]es escribe)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?)/);
    if (mn) { o.cliente.nom = mn[1]; busca(new RegExp('\\b(?:soy|me llamo|habla|te escribe|les escribe) ' + quitaTildes(mn[1].toLowerCase())), () => { }) }
    const ml = orig.match(/\b(?:en|lugar:?)\s+((?:el |la |los |las )?(?:(?:[A-ZÁÉÍÓÚÑ0-9][\wáéíóúñ.]*|de|del|la|el)\s?){1,6})/);
    if (ml) { const lu = ml[1].trim().replace(/\s+(de|del|la|el)$/i, ''); if (/[A-ZÁÉÍÓÚÑ]/.test(lu) && !/^(Navidad|Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre)$/.test(lu)) { o.cliente.lu = lu; busca(new RegExp('\\b' + quitaTildes(lu.toLowerCase()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), () => { }) } }
    if (o.cliente.ev) ent(`Evento: ${o.cliente.ev}`); if (o.cliente.nom) ent(`Cliente: ${o.cliente.nom}`); if (o.cliente.lu) ent(`Lugar: ${o.cliente.lu}`);
    if (/\b(aire libre|al aire libre|afuera|exterior|plaza|parque|predio|cancha|playa|campo)\b/.test(s)) { busca(/\b(al aire libre|aire libre|afuera|exterior)\b/, () => { }); if (c.techo == null) o.dudas.push('Es al aire libre: ¿quieren techo por si llueve?') }

    // lugar del evento
    for (const [re, k, n] of [[/\b(centro de convenciones|centro de exposiciones|predio ferial)\b/, 'conv', 'Centro de convenciones'], [/\b(boliches?|discotecas?|disco|pub|local bailable)\b/, 'boliche', 'Boliche'], [/\b(galpon|nave|deposito)\b/, 'galpon', 'Galpón'], [/\b(salon|salones|quinta con salon|hotel)\b/, 'salon', 'Salón'], [/\b(pasto|cesped|parque|campo|finca|quinta|estancia)\b/, 'pasto', 'Césped']]) if (re.test(s)) { o.ent = k; ent('Lugar: ' + n); busca(re, () => { }); break }
    // pedidos frecuentes que no tienen precio propio: van a Otros costos
    for (const [re, n] of [[/\b(valla frontal)\b/, 'Valla antiavalancha frontal'], [/\b(faldon(?:es)?|pollera)\b/, 'Faldón frontal'], [/\b(entelado|camara negra|caja negra)\b/, 'Entelado negro'], [/\b(enlonado|cerramientos?|media ?sombra)\b/, 'Cerramiento lateral de lona'], [/\b(visera|alero)\b/, 'Visera del techo'], [/\b(ciclorama|panorama)\b/, 'Ciclorama'], [/\b(corbata|proscenio)\b/, 'Corbata al frente'], [/\b(deck)\b/, 'Deck'], [/\b(motores|aparejos)\b/, 'Motores']]) busca(new RegExp('(?:' + N + '(?: m)?(?: de)? )?' + re.source.slice(2)), m => { const x = (m[1] && !PAL.split('|').includes(m[1]) ? m[1].replace('.', ',') + (/ m\b/.test(m[0]) ? ' m de ' : ' ') : '') + n; if (!o.sinPrecio.includes(x)) o.sinPrecio.push(x[0].toUpperCase() + x.slice(1)) });
    // lo que quedó sin leer
    let resto = '';
    for (let i = 0; i < s.length; i++) resto += usado[i] ? '|' : s[i];
    delete o._pW; delete o._pH; delete o._esp;
    o.noEntendi = resto.split(/\.(?!\d)|[|,;:!?¡¿\n()]+|\s-\s/).map(x => x.trim()).filter(x => {
      const lim = x.replace(CORTES, ' ').replace(/[\d\s'"-]+/g, ' ').trim();
      return lim.length >= 4 && lim.split(' ').some(w => w.length >= 4)
    }).map(x => x.replace(/\s+/g, ' ').replace(/^(?:(?:con|el|la|los|las|un|una|de|del|en|y|a|al|que|para|lo) )+/, '').replace(/(?: (?:con|el|la|los|las|un|una|de|del|en|y|a|al|que|para))+$/, '')).filter((x, i, a) => a.indexOf(x) === i).slice(0, 6);

    // qué falta preguntar
    const D = [];
    const edita = o.ancho == null && (o.par || o.parAp || o.sinPar || o.sala || o.cf || o.cub || o.formas || o.mon || Object.keys(c).length || Object.keys(o.rel).length || o.mas.length || o.solo || o.ban.length || o.sinBan || o.sinMesa || Object.keys(o.extras).length);
    if (edita) { o.dudas = o.dudas.slice(0, 6); o.resumen = `Tomé ${o.entendi.length} ${o.entendi.length > 1 ? 'cambios' : 'cambio'}.`; return o }
    if (o.ancho == null) D.push('¿Qué medida de escenario necesitan (ancho y fondo)?');
    if (!o.cliente.fe) D.push('¿Para qué fecha es?');
    if (!o.cliente.lu) D.push('¿Dónde es? ¿Al aire libre o bajo techo?');
    if (!pub && !sinSon && c.cajas == null) D.push('¿Cuánta gente esperan?');
    if (c.generador == null) D.push('¿Hay energía en el lugar o llevamos generador?');
    o.dudas = [...o.dudas, ...D].filter((x, i, a) => a.indexOf(x) === i).slice(0, 6);
    o.resumen = o.entendi.length ? `Tomé ${o.entendi.length} ${o.entendi.length > 1 ? 'datos' : 'dato'} del pedido.` : 'No encontré medidas ni equipos en el texto.';
    return o;
  }
  const f_ = v => String(Math.round(v * 100) / 100).replace('.', ',');
  const LYS = { luces: ['beam', 'wash', 'frontal', 'stormer', 'seguidor', 'hazer', 'luzMod', 'filas'], sonido: ['cajas', 'subs'] }, XLYS = ['mon', 'side', 'iem', 'mic', 'mics', 'cmon', 'dj', 'bat', 'ampg', 'ampb', 'tec', 'co2', 'chis', 'conf', 'humo', 'laser', 'fuego'];
  function leer(texto, hoy, apr) {
    const PZ = { mesa: 'dj', cabina: 'dj', dj: 'dj', espalda: 'pant', pantalla: 'pant', cenefa: 'cen', banner: 'ban', lateral: 'lat' }, PR_ = '(mesas?|cabinas?|dj|espaldas?|pantallas?|cenefas?|banners?|laterales)', mv = [], di = [], NP = { dj: 'mesa LED', pant: 'pantalla de atrás', cen: 'cenefa', ban: 'banners', lat: 'laterales' };
    const clave = w => PZ[w.replace(/es$|s$/, x => w.startsWith('lateral') ? '' : x === 'es' ? '' : '')] || PZ[w.replace(/s$/, '')] || 'dj';
    const cl_ = String(texto || '').split(/([,;\n]|\.(?!\d)| y (?=(?:mov|corr|gir|rot|adelant|atras|sub|baj|curv)))/i).map(t => {
      const q = prepara(t, apr); let m;
      if ((m = q.match(new RegExp('\\b(?:mov\\w*|corr\\w*|desplaz\\w*|adelant\\w*|atrasa\\w*|sub\\w*|baj\\w*|lleva\\w*|pone\\w*) (?:la |las |el |los )?' + PR_ + '(?: (?:led|del? dj|de atras|de fondo))*(.*)')))) {
        const v = m[0].split(' ')[0], r = m[2], n = r.match(/(\d+(?:\.\d+)?) ?m\b/), d = /derecha/.test(r) ? ['dx', 1] : /izquierda/.test(r) ? ['dx', -1] : /adelante|publico|frente/.test(r) || /^adelant/.test(v) ? ['dy', 1] : /atras|fondo/.test(r) || /^atrasa/.test(v) ? ['dy', -1] : /arriba/.test(r) || /^sub/.test(v) && !/\ba \d/.test(r) ? ['dz', 1] : /abajo/.test(r) || /^baj/.test(v) && !/\ba \d/.test(r) ? ['dz', -1] : null;
        if (d && !/ x /.test(r) && !(/^(pone|lleva)/.test(v) && !n && !/derecha|izquierda/.test(r))) { const a = n ? +n[1] : .5, p = clave(m[1]); mv.push({ p, [d[0]]: d[1] * a }); di.push(`Moví ${NP[p]} ${f_(a)} m ${{ 'dx1': 'a la derecha', 'dx-1': 'a la izquierda', 'dy1': 'hacia adelante', 'dy-1': 'hacia atrás', 'dz1': 'hacia arriba', 'dz-1': 'hacia abajo' }[d[0] + d[1]]}`); return ' ' }
      }
      if ((m = q.match(new RegExp('\\b(?:gir|rot|inclin)\\w* (?:la |las |el |los )?' + PR_ + '[^\\d]*(\\d+)?')))) { const a = +(m[2] || 30), p = clave(m[1]); mv.push({ p, rot: a }); di.push(`Giré ${NP[p]} ${a}°`); return ' ' }
      if (/\bcurv\w*|\brect[ao]s?\b/.test(q) && (m = [...q.matchAll(new RegExp('\\b' + PR_ + '\\b', 'g'))]).length) {
        const i = q.search(/\bcurv|\brect[ao]/), an = m.filter(x => x.index < i).at(-1) || m[0], p = clave(an[1]), g = q.match(/(\d+) ?(?:grados|°|º)/), rec = !/\bcurv/.test(q); mv.push({ p, cur: rec ? 0 : +(g ? g[1] : 60) }); di.push(rec ? `${NP[p][0].toUpperCase() + NP[p].slice(1)}: recta` : `${NP[p][0].toUpperCase() + NP[p].slice(1)}: curva de ${g ? g[1] : 60}°`);
        const solo = q.replace(/\b(curv\w*|rect[ao]s?|\d+ ?(?:grados|°|º)|hace\w*|pone\w*|deja\w*|que|sea|en|de|del|la|el|los|las|una|con|forma|quiero|dj|led)\b/g, ' ').replace(new RegExp('\\b' + PR_ + '\\b'), ' ').replace(/[\s¿?¡!°º]+/g, '');
        if (!solo) { if (/quiero|con |una /.test(q) && !rec && p === 'dj') return ' mesa '; return ' ' }
        return t.replace(/\s*\b(en )?curv\S*(\s+de\s+\d+\s*(grados|°|º))?/gi, '').replace(/\s*\brect[ao]s?\b/gi, '')
      }
      return t
    }).join('');
    const o = leerTodo(cl_, hoy, apr), c = o.cambios; o.aparte = []; o.mv = mv; if (!cl_.replace(/[\s,.;]+/g, '')) { o.noEntendi = []; o.dudas = [] }
    const dl = quitaTildes(String(texto || '').toLowerCase()), pide = (re, neg) => re.test(dl) && !neg.test(dl);
    if (LYS.luces.some(k => c[k] > 0)) o.aparte.push('Luces'); if (LYS.sonido.some(k => c[k] > 0) || pide(/\b(sonido|line ?array|parlantes)\b/, /sin sonido|torres? de sonido|retardo/)) o.aparte.push('Sonido');
    for (const k of [...LYS.luces, ...LYS.sonido]) delete c[k];
    if (o.extras.bat) { o.aparte.push('Equipos de la banda'); ['bat', 'ampg', 'ampb', 'mics', 'cmon', 'mon'].forEach(k => delete o.extras[k]) }
    for (const k of XLYS) if (o.extras[k]) { o.aparte.push(NOMX[k] || k); delete o.extras[k] }
    // la torre de delay es estructura; el sonido que cuelga, no
    if (o.extras.delay) { for (let i = 0; i < Math.min(8, o.extras.delay); i++)o.mas.push({ k: 'torre:6:v' }); o.entendi.push(`${o.extras.delay} ${o.extras.delay > 1 ? 'torres' : 'torre'} de delay de 6 m, solo la estructura`); delete o.extras.delay }
    o.entendi = o.entendi.filter(x => !/^(Sonido|Sin sonido|Luces|Sin luces|Backline|Máquina de humo|Fondo de|Torres de delay|\d+ (beam|wash|strobos|frontales|seguidor|cajas|subs))/.test(x) && !(XLYS.some(k => x.startsWith((NOMX[k] || '~') + ':'))));
    o.dudas = o.dudas.filter(x => !/sonido|luces|músicos|gente esperan/i.test(x));
    o.entendi.push(...di); if (mv.length && o.ancho == null) o.dudas = o.dudas.filter(x => !/^¿(Qué medida|Para qué fecha|Dónde es|Hay energía)/.test(x));
    if (o.entendi.length) o.resumen = `Tomé ${o.entendi.length} ${o.entendi.length > 1 ? 'datos' : 'dato'}.`; else if (o.aparte.length) o.resumen = 'Eso es luz o sonido: no lo sumo al armado.';
    return o
  }
  const NOMX = { mesa: 'Mesa o cabina de DJ',  delay: 'Torres de delay', side: 'Side fill', lastre: 'Lastre, t', pasa: 'Pasacable, m', tec: 'Teclado', sw: 'Switcher', stage: 'Stage manager', cont: 'Contenido a medida', prac: 'Practicables',  dj: 'Set de DJ', chis: 'Chispas frías', co2: 'Cañones de CO2', conf: 'Cañones de confeti', humo: 'Humo bajo', laser: 'Láser', fuego: 'Lanzallamas', cam: 'Cámaras', str: 'Transmisión en vivo', dron: 'Drone', esca: 'Escalera', rampa: 'Rampa accesible', telon: 'Telón, m²', alf: 'Alfombra, m²', carpa: 'Gazebos', cama: 'Camarín', bano: 'Baños químicos', perim: 'Valla perimetral, m', seg: 'Seguridad', ambu: 'Ambulancia', silla: 'Sillas', grada: 'Gradas', ilum: 'Torres de iluminación', mon: 'Monitores', iem: 'In-ear', mic: 'Micrófonos inalámbricos', piso: 'Piso LED, m²', tubo: 'Tubos LED', vj: 'Operador de visuales', hotel: 'Hotel', comi: 'Comida', perm: 'Permisos' };
  // Conceptos: qué es cada cosa, cómo más se la nombra y un ejemplo para pedirla
  const GLOS = [
    ['Tarima', 'escenario entarimado piso', 'El piso elevado donde se trabaja. Se mide ancho (boca) por fondo, y aparte el alto desde el suelo. Con Layher crece de a módulos de 2,57 m.', 'escenario de 7,71 x 5,14 a 1 m'],
    ['Boca', 'embocadura frente ancho', 'El ancho del escenario visto desde el público. Es la primera medida que se da: «10 de boca por 6 de fondo».', '10 de boca por 6 de fondo'],
    ['Módulo', 'cubo pano', 'Un cuadrado de estructura de 2,57 × 2,57 m. Todo se arma sumando módulos: 2 son 5,14 m; 3 son 7,71; 4 son 10,28.', 'escenario de 4 módulos por 2'],
    ['Espalda', 'back wall backwall respaldo pared', 'Lo de atrás del escenario. «Espalda de 4 m» es la pared de caños; «espalda de pantalla» o «espalda de 5 x 3» es la pantalla LED que cuelga de ella. La app sube los caños para que entre.', 'espalda de pantalla de 5 x 3'],
    ['Contrafuerte', 'contrafuertes pata de gallo refuerzo de atras', 'La estructura baja que va detrás de la espalda para que no se vuelque: agranda la base, como cuando ponés un pie atrás para aguantar un empujón. La app pone el mínimo sola desde los 4 m y vos podés reforzarlo.', 'contrafuerte doble'],
    ['Cenefa', 'cenefas', 'La pantalla LED angosta que cruza arriba de todo. Va a todo el ancho o de la medida que digas.', 'cenefa de 5 x 1'],
    ['Pantalla', 'pantallas led', 'Gabinetes LED de 0,50 × 0,50 m que se suman hasta la medida que quieras. Según dónde va cambia el nombre: espalda, cenefa, banner o mesa. Es siempre la misma pantalla.', 'pantalla de fondo de 5 x 2'],
    ['Pantalla del DJ', 'pantalla para el dj frente dj', 'Es la mesa LED: la pantalla que tapa el frente donde toca el DJ.', 'mesa LED de 5 x 1'],
    ['Mesa', 'mesa dj cabina booth', 'La pantalla LED del frente del DJ, de cualquier medida. «Set de DJ» son los equipos, y «mesa de sonido» es la consola.', 'mesa de 3 x 1'],
    ['Montaje', 'colgada colgado apilada ratchet ratchets criquet desde la base', 'Cómo se sostiene una pantalla LED. Colgada: baja desde una barra arriba de la torre. Desde la base: se apila gabinete sobre gabinete y se sujeta a la torre con ratchets, que son cintas que se ajustan con palanca.', 'laterales armados desde la base'],
    ['Forma', 'formas gabinete por gabinete recorte', 'Una pantalla es una grilla de gabinetes de 0,50 m. Si sacás algunos queda un círculo, un arco o lo que quieras. Cuanto más grande, más lisa se ve la forma, porque cada escalón sigue midiendo 0,50 m.', 'pantalla redonda de 5 x 5'],
    ['Curva', 'curvo curvas recta recto', 'Una pantalla recta es plana. Una curva se arma girando un poco cada gabinete respecto del de al lado: cuantos más grados, más se cierra. En una mesa curva las puntas van hacia atrás y rodean al DJ.', 'mesa curva de 5 x 1'],
    ['Pantalla en pared', 'pared paredes alrededor boliche', 'Pantalla LED contra las paredes del lugar, separada del escenario. Se sostiene con marcos Layher de 0,73 a cada lado, en perchas con base, colgada con eslingas o fijada a la pared.', 'cenefas de 1 m en las paredes alrededor del boliche'],
    ['Truss', 'trus puente porteria riel', 'Viga de aluminio con forma de escalera cerrada. Puesta horizontal entre dos apoyos hace un puente para colgar pantallas. El grande con riel deja correr los carros de donde cuelga la pantalla.', 'puente de truss de 25 x 25 de 6 m con patas telescopicas y pantalla de 3 x 2'],
    ['Base de truss', 'cubo de truss marco esquinero', 'Marco cuadrado de truss apoyado en el piso, con un cubo de unión en cada esquina. Reparte el peso y evita que las columnas se abran. Con 4 columnas y un marco arriba es una estructura cerrada para colgar pantallas.', 'base de truss de 3 x 3 con columnas de 3 m'],
    ['Pata telescópica', 'torre elevadora patas telescopicas raptor', 'Torre que sube el truss con malacate. Las Truss Raptor vienen en 3.6, 5.2 y 6.2, que son los metros que alcanzan, y la 325, que llega a 5,2 m y aguanta más peso.', 'puente de truss de 6 m con patas telescopicas a la segunda altura'],
    ['Banner', 'baner lona lonas grafica cartel', 'Pantalla LED vertical, de cualquier medida. Va a los costados, en las torres, en la espalda o en el frente de la tarima. Si querés uno de lona, decí «banner impreso».', '2 banners a los costados de 1 x 3'],
    ['Faldón', 'pollera', 'La tela que tapa el hueco entre la tarima y el suelo, para que no se vean los caños.', 'faldón'],
    ['Telón', 'telones cortina aforo', 'Tela negra que tapa lo que el público no tiene que ver, o cierra el fondo.', 'telón negro'],
    ['Lengua', 'pasarela runway', 'El pasillo que sale del centro del escenario hacia el público.', 'lengua de 5,14 m'],
    ['Torres', 'torre pa', 'Dos torres, una a cada lado. Sostienen las pantallas laterales, los banners y el sonido que cuelgue el que lo ponga.', 'torres de 8 m'],
    ['Delay', 'delays retardo', 'Torre a mitad del público para que los de atrás escuchen a tiempo. Vos ponés la torre; el sonido lo cuelga otro.', '2 torres de delay'],
    ['Mangrullo', 'foh puesto de control', 'La plataforma frente al escenario donde trabajan sonido, luces y video. En inglés, FOH.', 'mangrullo'],
    ['Practicable', 'riser tarimita', 'Tarima chica, de 2 × 2 m, que va arriba del escenario para levantar la batería o los coros.', 'un practicable para la batería'],
    ['Techo', 'cubierta', 'Vigas celosía y lona sobre columnas. Tiene que quedar por lo menos 1,50 m más alto que la espalda.', 'techo a 8 m'],
    ['Valla', 'vallas antiavalancha vallado', 'La antiavalancha va pegada al escenario y aguanta el empuje de la gente. El vallado común solo ordena o separa sectores.', 'vallas antiavalancha'],
    ['Rampa', 'accesible', 'Entrada sin escalones, para sillas de ruedas y para subir equipos.', 'rampa accesible'],
    ['Lastre', 'peso muerto contrapeso', 'Peso que se pone en la base para que el viento no mueva la estructura. Cuánto va lo calcula el ingeniero.', 'lastre'],
    ['Rider', 'rider tecnico', 'La lista de lo que un artista necesita: medidas, sonido, luces y micrófonos. Podés pegarla acá para que la lea.', ''],
  ];
  const singular = x => x.replace(/es$|s$/, '');
  const concepto = t => { const s = ' ' + quitaTildes(String(t || '').toLowerCase()).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ', m = s.match(/ (?:que (?:es|son|significa|quiere decir|seria)|a que (?:le )?(?:dicen|llaman)|para que (?:es|sirven?|se usan?)|explica(?:me)?|define|defini)(?: que (?:es|son))? (?:(?:un|una|el|la|los|las|lo) )?(.{3,40}?) $/); if (!m) return null; const q = m[1], g = GLOS.map(x => [x, [quitaTildes(x[0].toLowerCase()), ...x[1].split(' ')]]); return (g.find(([, k]) => k[0] === q || singular(k[0]) === singular(q)) || g.find(([x]) => x[1] && (' ' + x[1] + ' ').includes(' ' + q + ' ')) || g.find(([, k]) => q.split(' ').some(w => singular(w) === singular(k[0]))) || [null])[0] };
  // Lo hablado viene con números en palabras y medidas partidas ("cinco catorce"): acá se vuelve texto con números, antes de leerlo
  const HU = { cero: 0, un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, dieciseis: 16, diecisiete: 17, dieciocho: 18, diecinueve: 19, veinte: 20, veintiun: 21, veintiuno: 21, veintidos: 22, veintitres: 23, veinticuatro: 24, veinticinco: 25, veintiseis: 26, veintisiete: 27, veintiocho: 28, veintinueve: 29 },
    HD = { treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90 },
    HC = { cien: 100, ciento: 100, doscientos: 200, doscientas: 200, trescientos: 300, trescientas: 300, cuatrocientos: 400, cuatrocientas: 400, quinientos: 500, quinientas: 500, seiscientos: 600, seiscientas: 600, setecientos: 700, setecientas: 700, ochocientos: 800, ochocientas: 800, novecientos: 900, novecientas: 900 },
    HLAY = [14, 28, 42, 57, 71, 73, 85, 99, 56, 50, 25, 75, 7, 9],
    HNO = /^(banner|baner|persona|invitad|gente|columna|caja|modulo|torre|pata|silla|escalera|dia|hora|puente|tramo|cano|gabinete|pantalla(?=s)|mesas|cubo|kilo|kg|anos|de$)/;
  const hablado = t0 => {
    const pl = w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let s = String(t0 || '')
      .replace(/(\d)\s?[:'´’]\s?(\d\d)(?!\d)/g, (m, a, b) => HLAY.includes(+b) ? a + ',' + b : m).replace(/(\d)\.(\d)/g, '$1,$2').replace(/(\d)\s*[x×*]\s*(?=\d)/gi, '$1 por ')
      .replace(/(^|[\s,.])(?:eh+|em+|este\.\.\.|mmm+|a ver|digamos|o sea)(?=[\s,.]|$)/gi, '$1')
      .replace(/\b(?:leyer|layer|leier|la hier|laier|leiher|layjer|lager)\b/gi, 'Layher').replace(/\b(?:v[aá]ner|b[aá]ner|vanner|bander|p[aá]ner)(e?s)?\b/gi, (m, p) => p ? 'banners' : 'banner').replace(/\b[sz]anefa(s?)\b/gi, 'cenefa$1')
      .replace(/\b(?:tras|trus|truz|trust|tros)\b(?= de \d| de (?:veint|trein|cuar))/gi, 'truss').replace(/\b(?:di ?y?ei|di ?ll?ei|de jota|di jey|diy[eé]i|dee?jay)\b/gi, 'DJ').replace(/\btarina\b/gi, 'tarima');
    const T = [];
    for (const m of s.matchAll(/\d+(?:,\d+)?|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+|[^\sA-Za-zÁÉÍÓÚÜÑáéíóúüñ\d]+/g)) T.push(/^\d/.test(m[0]) ? { n: +m[0].replace(',', '.'), e: !m[0].includes(',') } : { w: m[0], p: pl(m[0]) });
    const es = (o, r) => o && o.p && r.test(o.p), POR = /^(por|x|metros?|m|mts?)$/;
    // palabras a números
    let A = [];
    for (let i = 0; i < T.length;) {
      const o = T[i]; if (!o.p) { A.push(o); i++; continue }
      if (/^(un|una|uno)$/.test(o.p)) { const q = T[i + 1], a = A[A.length - 1]; if (es(q, POR) || (o.p === 'uno' && (es(a, /^(por|x|a)$/) || es(q, /^(y|coma|punto|con)$/)))) { A.push({ n: 1, e: true }); i++; continue } A.push(o); i++; continue }
      if (o.p === 'cero') { const q = T[i + 1]; if (q && (q.n != null || es(q, /^(coma|punto)$/) || HU[q.p] || HD[q.p])) { A.push({ n: 0, e: true }); i++; continue } A.push(o); i++; continue }
      let j = i, v = 0, hay = false, dec = false;
      if (es(T[j], /^mil$/) ) { v = 1000; j++; hay = true }
      if (T[j] && T[j].p in HC) { v += HC[T[j].p]; j++; hay = true }
      if (T[j] && T[j].p in HD) { v += HD[T[j].p]; j++; hay = true; if (es(T[j], /^y$/) && T[j + 1] && HU[T[j + 1].p] > 0 && HU[T[j + 1].p] < 10) { v += HU[T[j + 1].p]; j += 2 } }
      else if (T[j] && T[j].p in HU && HU[T[j].p] > 0 && !(hay && /^una?$/.test(T[j].p))) { v += HU[T[j].p]; j++; hay = true }
      if (hay) { A.push({ n: v, e: true }); i = j } else { A.push(o); i++ }
    }
    // medidas partidas: 5 14, 5 con 14, 5 coma 14, 5 metros 14, 4 y medio, medio metro, 50 centímetros
    const NOM = /^(personas?|invitad|gente|asistent|px|pixel|kg|kilos?|w|watts?|kw|kva|amper|pesos|dolar|usd|anos?|sillas?|vallas?|modulos?|gabinetes?|canos?|cuadras?|hs|horas?|mil|lumen|hz|bpm|unidades|cajas?|banners?|pantallas?|columnas?|torres?|metros?(?=x))/,
      ANT = /^(ruta|calle|avenida|av|numero|nro|tel|telefono|celular|cel|modelo|codigo|km|ano|para|unas?|unos|\$|las|usd|hasta)$/, MES = /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)$/;
    A.forEach((o, i) => {
      if (o.n >= 30 && o.n < 100 && o.e && ((es(A[i + 1], /^de$/) && es(A[i + 2], /^(alto|altura)$/)) || es(A[i - 1], /^(alto|altura)$/) || (es(A[i - 1], /^(a|de)$/) && es(A[i - 2], /^(alto|altura|tarima)$/) && !es(A[i + 1], /^(por|x)$/)))) { o.n /= 100; o.e = false; return }
      if (o.n == null || !o.e || o.n < 100 || o.n > 4000 || A.slice(Math.max(0, i - 3), i).some(q => es(q, /^(calle|avenida|av|ruta)$/))) return;
      const a = A[i - 1], b = A[i + 1], c = A[i - 2], med = es(b, /^(por|x)$/) || (es(b, /^de$/) && es(A[i + 2], /^(ancho|alto|altura|fondo|largo|frente|boca|profundidad)$/));
      if (es(b, NOM) || (a && a.w && /[$\/]$/.test(a.w)) || (b && b.w && /^[\/%°]/.test(b.w))) return;
      if (!med && (es(a, ANT) || (es(a, /^(de|del)$/) && es(c, MES)))) return;
      if (es(b, /^metros?$/) && o.n % 100 === 0 && !es(A[i + 2], /^(por|x)$/) && !es(a, /^(por|x)$/)) return;
      const v2 = es(b, /^(por|x)$/) ? A[i + 2] : es(a, /^(por|x)$/) ? c : null; if (o.n % 100 === 0 && v2 && v2.n != null && v2.e && v2.n >= 5 && v2.n < 100) return;
      o.n /= 100; o.e = false; o.cm = true;
    });
    for (let i = 0; i < A.length - 1; i++) if (A[i].cm) { if (A[i + 1].cm) A.splice(i + 1, 0, { w: 'por', p: 'por' }); else if (es(A[i + 1], /^(con|y|coma)$/) && A[i + 2] && A[i + 2].cm) A[i + 1] = { w: 'por', p: 'por' } }
    const R = [], fin = q => !q || es(q, /^(por|x|metros?|m|mts?)$/) || (q.w && /^[,.;]/.test(q.w));
    for (let i = 0; i < A.length; i++) {
      const o = A[i], a = A[i + 1], b = A[i + 2], c = A[i + 3], d = A[i + 4], une = (x, y) => +(x + '.' + (y < 10 ? '0' + y : y));
      if (es(o, /^medio$/) && es(a, /^(metro|m)$/)) { R.push({ n: .5 }, { w: 'm', p: 'm' }); i++; continue }
      if (es(o, /^metro$/) && es(a, /^y$/) && es(b, /^medio$/)) { R.push({ n: 1.5 }, { w: 'm', p: 'm' }); i += 2; continue }
      if (o.n == null) { R.push(o); continue }
      if (es(a, /^(cm|centimetros?|centimetro)$/)) { if (R.slice(-4).some(q => es(q, /^(tarima|alto|altura|entarimado)$/)) && !R.slice(-4).some(q => es(q, /^(corr\w*|mov\w*|sub\w*|baj\w*)$/))) R.push({ n: o.n / 100 }, { w: 'm', p: 'm' }); else R.push(o, { w: 'cm', p: 'cm' }); i++; continue }
      if (o.e && o.n <= 60) {
        if (es(a, /^y$/) && es(b, /^medi[oa]$/)) { R.push({ n: o.n + .5 }); i += 2; continue }
        if (es(a, /^metros?$/) && es(b, /^y$/) && es(c, /^medio$/)) { R.push({ n: o.n + .5 }, { w: 'm', p: 'm' }); i += 3; continue }
        if (es(a, /^(coma|punto)$/) && b && b.e && b.n < 100) { R.push({ n: b.n < 10 ? +(o.n + '.' + b.n) : une(o.n, b.n) }); i += 2; continue }
        const dos = q => q && q.e && q.n >= 10 && q.n < 100, sirve = (y, q) => dos(y) && !(q && q.p && HNO.test(q.p) && !(q.p === 'de' && HLAY.includes(y.n) )) && (HLAY.includes(y.n) || fin(q));
        if (sirve(a, b)) { R.push({ n: une(o.n, a.n) }); i++; continue }
        if (es(a, /^con$/) && sirve(b, c)) { R.push({ n: une(o.n, b.n) }); i += 2; continue }
        if (es(a, /^con$/) && b && b.e && b.n < 10 && es(c, POR)) { R.push({ n: +(o.n + '.' + b.n) }); i += 2; continue }
        if (es(a, /^metros?$/) && dos(b) && !(c && c.p && HNO.test(c.p) && c.p !== 'de')) { R.push({ n: une(o.n, b.n) }, { w: 'm', p: 'm' }); i += 2; if (es(A[i + 1], /^centimetros?$/)) i++; continue }
        if (es(a, /^metros?$/) && es(b, /^con$/) && sirve(c, d)) { R.push({ n: une(o.n, c.n) }, { w: 'm', p: 'm' }); i += 3; if (es(A[i + 1], /^centimetros?$/)) i++; continue }
      }
      R.push(o);
    }
    let z = '';
    R.forEach((o, i) => {
      const q = R[i - 1], n1 = R[i + 1], n2 = R[i + 2];
      if (es(o, /^(m|metros?|mts?)$/) && q && q.n != null && es(n1, /^(por|x)$/) && n2 && n2.n != null) return;
      if (es(o, /^por$/) && n1 && n1.n != null && q && (q.n != null || es(q, /^(m|metros?)$/))) { z += ' x'; return }
      const w = o.n != null ? String(Math.round(o.n * 1000) / 1000).replace('.', ',') : o.w;
      z += (z && !(o.w && /^[,.;:!?)\/%°]/.test(o.w)) && !(q && q.w && /[\/(¿¡$]$/.test(q.w)) ? ' ' : '') + w;
    });
    return medidas(z.trim());
  };
  // 2) "2 de alto por 1 de ancho" se escribe siempre ancho x alto, y nunca toca la tarima si se habla de una pantalla
  const medidas = z => {
    const N = '(\\d+(?:,\\d+)?)(?: ?(?:metros?|mts?|m)\\b)?', AL = '(?:de )?(?:alto|altura)\\b', AN = '(?:de )?(?:ancho|largo|frente)\\b', S = ',? ?(?:(?:por|x|y|con) )?(?:de )?',
      Q = '\\b(banners?|pantallas?|mesas?|cenefas?|espaldas?|columnas?|laterales)\\b((?:(?!tarima|escenario|banner|pantalla|mesa|cenefa|espalda)[^\\d.;])*?)',
      de = m => /\b(de|con)\s*$/i.test(m) ? m.replace(/\s*$/, ' ') : m.replace(/\s*$/, ' ') + 'de ', X = (h, f) => { z = z.replace(new RegExp(Q + h, 'gi'), f) }, v = n => +String(n).replace(',', '.'), t = n => String(Math.round(n * 100) / 100).replace('.', ',');
    X(AL + ' (?:de )?' + N + S + AN + ' (?:de )?' + N, (_, q, m, h, w) => q + de(m) + w + ' x ' + h);
    X(AN + ' (?:de )?' + N + S + AL + ' (?:de )?' + N, (_, q, m, w, h) => q + de(m) + w + ' x ' + h);
    X(N + ' ' + AL + S + N + '(?: ' + AN + ')?', (_, q, m, h, w) => q + de(m) + w + ' x ' + h);
    X(N + ' ' + AN + S + N + '(?: ' + AL + ')?', (_, q, m, w, h) => q + de(m) + w + ' x ' + h);
    X('(?:' + N + ' ' + AL + '|' + AL + ' (?:de )?' + N + ')', (_, q, m, a, b) => { const h = a || b; return q + de(m) + (/^ban|^col/i.test(q) ? '1 x ' + h : /^mes/i.test(q) ? '3 x ' + h : /^pan|^lat/i.test(q) ? t(Math.max(1, Math.round(v(h) * 3.2) / 2)) + ' x ' + h : h + ' m') });
    X('(?:' + N + ' ' + AN + '|' + AN + ' (?:de )?' + N + ')', (_, q, m, a, b) => { const w = a || b; return q + de(m) + w + ' x ' + (/^ban|^col/i.test(q) ? 3 : /^pan|^lat/i.test(q) ? t(Math.max(1, Math.round(v(w)) / 2)) : 1) });
    // 3) una sola medida de tarima es el ancho
    z = z.replace(/\b(tarima|escenario|hacel[ao]|hacerl[ao]|ponel[ao])( de)? (\d+(?:,\d+)?)( ?(?:metros?|m)\b)?(?=$|[.;]|,(?!\d)| (?:con|y|a)\b)/gi, (o, q, d, n) => v(n) > 2.2 ? q + ' de ' + n + ' m de ancho' : o)
      .replace(/(?<=\b(?:sub|baj|pon|llev|cambi|agrand|hac|estir|ampli|achic|dej)\S* (?:el |la |de |al? )?)(ancho|fondo)(?: de la tarima| del escenario)? (?:a|en|de) (\d+(?:,\d+)?)(?: ?(?:metros?|m)\b)?/gi, (o, q, n) => n + ' m de ' + q).replace(/ el (\d+(?:,\d+)? m de (?:ancho|fondo))/g, ' $1');
    return z;
  };

  const L = { GLOS, concepto, leer, leerTodo, normal, prepara, plano, hablado };
  if (typeof module !== 'undefined') module.exports = L; else raiz.Lector = L;
})(this);

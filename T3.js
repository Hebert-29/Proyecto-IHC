/* ===================== STATE ===================== */
const state = {
  user: null,
  view: 'catalog',
  category: 'comidas',
  cart: [],          // {id, qty}
  address: '',
  orders: [],         // {id, items, total, address, status, statusIdx, createdAt, eta, paid}
  pendingAction: null // 'order' -> what to do after login
};

const STEPS = ['Pedido recibido','En preparación','En camino','Entregado'];

const HERO_INFO = {
  comidas:   {badge:'Entrega en menos de 30 min', title:'FastPe Comidas',   subtitle:'Tu comida favorita, rápida y caliente 🚀', sectionTitle:'Lo más pedido hoy'},
  farmacia:  {badge:'Entrega en menos de 30 min', title:'FastPe Farmacia',  subtitle:'Tus medicinas y cuidado personal, a un clic 💊', sectionTitle:'Cuidado para ti y tu familia'},
  abarrotes: {badge:'Entrega el mismo día',       title:'FastPe Abarrotes', subtitle:'Tu despensa completa sin salir de casa 🛒', sectionTitle:'Lo esencial para tu cocina'},
  hogar:     {badge:'Entrega el mismo día',       title:'FastPe Hogar',     subtitle:'Todo para tu casa, entregado hoy 🏠', sectionTitle:'Limpieza y orden para tu hogar'}
};

/* ===================== PRODUCTS BY CATEGORY ===================== */
const PRODUCTS = {

  comidas: [
    {id:'c1',  name:'1/4 Pollo a la Brasa',        desc:'Pollo dorado a la leña con papas fritas y ensalada.', price:19.90, img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&q=80', available:true},
    {id:'c2',  name:'1/2 Pollo a la Brasa',         desc:'Para compartir, con papas, ensalada y cremas.', price:34.90, img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&q=80', available:true},
    {id:'c3',  name:'Pollo Entero a la Brasa',      desc:'Pollo entero a la leña, ideal para la familia.', price:62.90, img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&q=80', available:true},
    {id:'c4',  name:'Alitas BBQ a la Brasa',        desc:'8 unidades bañadas en salsa BBQ de la casa.', price:24.90, img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80', available:true},
    {id:'c5',  name:'Arroz Chaufa de Pollo',        desc:'Clásico chaufa wok con pollo, sillao y huevo.', price:18.50, img:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80', available:true},
    {id:'c6',  name:'Tallarín Saltado de Carne',    desc:'Tallarín salteado al wok con carne y verduras.', price:19.90, img:'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80', available:true},
    {id:'c7',  name:'Chi Jau Kay',                  desc:'Pollo apanado bañado en salsa especial chifera.', price:22.00, img:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80', available:false},
    {id:'c8',  name:'Wantán Frito (10 unid)',       desc:'Crujientes wantanes rellenos, salsa agridulce.', price:14.00, img:'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&q=80', available:true},
    {id:'c9',  name:'Aeropuerto',                   desc:'Combinado de chaufa con tallarín saltado.', price:23.50, img:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80', available:true},
    {id:'c10', name:'Anticuchos de Corazón',        desc:'4 palitos a la parrilla con papa y choclo.', price:18.00, img:'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&q=80', available:true},
    {id:'c11', name:'Anticuchos Mixtos',            desc:'Corazón, choncholí y pollo a la parrilla.', price:24.00, img:'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&q=80', available:true},
    {id:'c12', name:'Choncholí a la Parrilla',      desc:'Choncholí crocante con papas doradas.', price:16.00, img:'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&q=80', available:true},
    {id:'c13', name:'Mollejitas de Pollo',          desc:'Mollejitas a la parrilla con ají y limón.', price:15.00, img:'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&q=80', available:true},
    {id:'c14', name:'Ceviche Clásico',              desc:'Pescado fresco en leche de tigre, camote y choclo.', price:28.00, img:'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&q=80', available:true},
    {id:'c15', name:'Tiradito de Pescado',          desc:'Finas láminas de pescado en salsa de ají amarillo.', price:30.00, img:'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&q=80', available:true},
    {id:'c16', name:'Arroz con Mariscos',           desc:'Arroz al estilo norteño con mariscos frescos.', price:32.00, img:'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&q=80', available:true},
    {id:'c17', name:'Jalea Mixta',                  desc:'Pescado y mariscos crocantes, para compartir.', price:36.00, img:'https://images.unsplash.com/photo-1559847844-5315695dadae?w=500&q=80', available:true},
    {id:'c18', name:'Chicharrón de Pescado',        desc:'Trozos de pescado crocante con salsa criolla.', price:26.00, img:'https://images.unsplash.com/photo-1559847844-5315695dadae?w=500&q=80', available:false},
    {id:'c19', name:'Broaster 1 Presa',             desc:'Presa de pollo broaster con papas fritas.', price:16.50, img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&q=80', available:true},
    {id:'c20', name:'Broaster 2 Presas',            desc:'Dos presas crocantes con papas y ensalada.', price:24.90, img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&q=80', available:true},
    {id:'c21', name:'Alitas Broaster (10 unid)',    desc:'Alitas crocantes bañadas en salsa a elección.', price:22.00, img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80', available:true},
    {id:'c22', name:'Salchipapa Clásica',           desc:'Papas fritas con salchicha y salsas criollas.', price:14.00, img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80', available:true},
    {id:'c23', name:'Salchipapa Especial',          desc:'Con huevo frito, hot dog y queso fundido.', price:18.00, img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80', available:true},
    {id:'c24', name:'Papa Rellena',                 desc:'Papa rellena de guiso de carne, frita y crocante.', price:9.50,  img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80', available:true},
    {id:'c25', name:'Hamburguesa Doble',            desc:'Carne, queso cheddar acompañado de papas fritas.', price:25.00, img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', available:true},
    {id:'c26', name:'Pizza Familiar',                desc:'Pizza de pepperoni con extra queso mozzarella.', price:42.00, img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80', available:true},
    {id:'c27', name:'Filete a la Parrilla',          desc:'Carne premium acompañada de papas fritas y ensalada.', price:35.00, img:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80', available:true},
    {id:'c28', name:'Combo Sushi',                   desc:'12 piezas con salsa acevichada.', price:38.00, img:'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80', available:false},
    {id:'c29', name:'Tacos Mexicanos',               desc:'Tacos con carne, guacamole y nachos.', price:22.00, img:'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500&q=80', available:true},
    {id:'c30', name:'Ensalada Fresh',                desc:'Vegetales frescos y aderezo especial.', price:18.00, img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', available:true},
  ],

  farmacia: [
    {id:'f1',  name:'Paracetamol 500mg (x20)',      desc:'Caja de 20 tabletas para el dolor y la fiebre.', price:8.50,  img:'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80', available:true},
    {id:'f2',  name:'Ibuprofeno 400mg (x10)',       desc:'Antiinflamatorio y analgésico, caja x10.', price:7.90,  img:'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80', available:true},
    {id:'f3',  name:'Alcohol en Gel 250ml',         desc:'Gel antibacterial para manos.', price:6.50,  img:'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=500&q=80', available:true},
    {id:'f4',  name:'Mascarillas KN95 (x10)',       desc:'Caja de 10 mascarillas de alta protección.', price:15.00, img:'https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=500&q=80', available:true},
    {id:'f5',  name:'Vitamina C Efervescente',      desc:'Tubo de 10 tabletas, sabor naranja.', price:12.00, img:'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=500&q=80', available:true},
    {id:'f6',  name:'Suero Oral Hidratante',        desc:'Sobre rehidratante de sales minerales.', price:4.50,  img:'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80', available:true},
    {id:'f7',  name:'Curitas Surtidas (x40)',       desc:'Caja con curitas de varios tamaños.', price:6.00,  img:'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=500&q=80', available:true},
    {id:'f8',  name:'Termómetro Digital',           desc:'Medición rápida y precisa de temperatura.', price:18.00, img:'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=500&q=80', available:true},
    {id:'f9',  name:'Pastillas para la Garganta',   desc:'Sabor menta, alivio inmediato.', price:5.50,  img:'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80', available:true},
    {id:'f10', name:'Crema para Quemaduras 30g',    desc:'Alivio y cicatrización para quemaduras leves.', price:9.00,  img:'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80', available:false},
    {id:'f11', name:'Test de Embarazo',             desc:'Prueba rápida y confiable, resultado en minutos.', price:12.50, img:'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80', available:true},
    {id:'f12', name:'Jarabe para la Tos 120ml',     desc:'Fórmula expectorante para tos con flema.', price:13.50, img:'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80', available:true},
    {id:'f13', name:'Repelente de Mosquitos 100ml', desc:'Protección prolongada contra insectos.', price:11.00, img:'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=500&q=80', available:true},
    {id:'f14', name:'Alcohol Antiséptico 500ml',    desc:'Desinfectante de uso externo.', price:7.00,  img:'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=500&q=80', available:true},
  ],

  abarrotes: [
    {id:'a1',  name:'Arroz Extra 5kg',              desc:'Arroz extra grano selecto, bolsa de 5kg.', price:22.00, img:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80', available:true},
    {id:'a2',  name:'Aceite Vegetal 1L',            desc:'Aceite vegetal para cocinar, botella 1L.', price:9.50,  img:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80', available:true},
    {id:'a3',  name:'Azúcar Rubia 1kg',             desc:'Azúcar rubia doméstica, bolsa de 1kg.', price:4.80,  img:'https://images.unsplash.com/photo-1610450949065-1f2841536c88?w=500&q=80', available:true},
    {id:'a4',  name:'Leche Evaporada (pack x6)',    desc:'Pack de 6 latas de leche evaporada.', price:21.00, img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80', available:true},
    {id:'a5',  name:'Fideos Spaghetti 500g',        desc:'Fideos de sémola, paquete 500g.', price:3.50,  img:'https://images.unsplash.com/photo-1551462147-37885acc36f1?w=500&q=80', available:true},
    {id:'a6',  name:'Atún en Lata (pack x3)',       desc:'Atún en aceite vegetal, pack de 3 latas.', price:13.50, img:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80', available:true},
    {id:'a7',  name:'Café Instantáneo 200g',        desc:'Café soluble, frasco de 200g.', price:16.00, img:'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&q=80', available:true},
    {id:'a8',  name:'Huevos x30',                   desc:'Panel de 30 huevos frescos.', price:17.50, img:'https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500&q=80', available:true},
    {id:'a9',  name:'Pan de Molde Integral',        desc:'Pan de molde integral, bolsa familiar.', price:6.50,  img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80', available:false},
    {id:'a10', name:'Frejol Canario 500g',          desc:'Menestra seleccionada, paquete 500g.', price:5.00,  img:'https://images.unsplash.com/photo-1518972559570-7cc1309f3229?w=500&q=80', available:true},
    {id:'a11', name:'Lentejas 500g',                desc:'Lentejas secas seleccionadas, paquete 500g.', price:4.50,  img:'https://images.unsplash.com/photo-1518972559570-7cc1309f3229?w=500&q=80', available:true},
    {id:'a12', name:'Sal de Mesa 1kg',              desc:'Sal yodada de mesa, bolsa 1kg.', price:2.00,  img:'https://images.unsplash.com/photo-1518110925495-7e62459ac4a3?w=500&q=80', available:true},
    {id:'a13', name:'Gaseosa 1.5L',                 desc:'Bebida gasificada sabor cola, botella 1.5L.', price:6.00,  img:'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=500&q=80', available:true},
    {id:'a14', name:'Galletas Surtidas (pack x6)',  desc:'Pack surtido de galletas dulces.', price:9.00,  img:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80', available:true},
  ],

  hogar: [
    {id:'h1',  name:'Detergente en Polvo 1kg',      desc:'Detergente multiusos para toda la ropa.', price:14.00, img:'https://images.unsplash.com/photo-1610557892470-55d587b9c732?w=500&q=80', available:true},
    {id:'h2',  name:'Papel Higiénico (x8)',         desc:'Paquete de 8 rollos doble hoja.', price:15.50, img:'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=500&q=80', available:true},
    {id:'h3',  name:'Lejía 1L',                     desc:'Blanqueador y desinfectante multiusos.', price:4.00,  img:'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500&q=80', available:true},
    {id:'h4',  name:'Foco LED 9W',                  desc:'Foco ahorrador de luz blanca.', price:8.00,  img:'https://images.unsplash.com/photo-1565636192335-e224bdca7c8c?w=500&q=80', available:true},
    {id:'h5',  name:'Esponjas de Cocina (x3)',      desc:'Pack de 3 esponjas multiusos.', price:5.00,  img:'https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=500&q=80', available:true},
    {id:'h6',  name:'Bolsas de Basura (x20)',       desc:'Rollo de 20 bolsas resistentes.', price:7.50,  img:'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=500&q=80', available:true},
    {id:'h7',  name:'Limpiador Multiusos 1L',       desc:'Limpia y desinfecta todas las superficies.', price:9.00,  img:'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&q=80', available:true},
    {id:'h8',  name:'Pilas AA (pack x4)',           desc:'Pack de 4 pilas alcalinas de larga duración.', price:10.00, img:'https://images.unsplash.com/photo-1619722180595-31e9b9e7c2c8?w=500&q=80', available:true},
    {id:'h9',  name:'Toallas de Papel (x2)',        desc:'Pack de 2 rollos absorbentes.', price:8.50,  img:'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=500&q=80', available:false},
    {id:'h10', name:'Ambientador en Spray',         desc:'Fragancia de larga duración para el hogar.', price:11.00, img:'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=500&q=80', available:true},
    {id:'h11', name:'Guantes de Látex (par)',       desc:'Guantes resistentes para limpieza.', price:6.00,  img:'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=500&q=80', available:true},
    {id:'h12', name:'Escoba y Recogedor (set)',     desc:'Set práctico para la limpieza diaria.', price:24.00, img:'https://images.unsplash.com/photo-1584622781867-1c5a0c8c8b3d?w=500&q=80', available:true},
    {id:'h13', name:'Trapeador con Balde',          desc:'Sistema de trapeado con exprimidor.', price:39.90, img:'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&q=80', available:true},
    {id:'h14', name:'Organizador Multiuso',         desc:'Cajón organizador de plástico resistente.', price:19.90, img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80', available:true},
  ]
};

function allProducts(){
  return Object.values(PRODUCTS).flat();
}
function findProduct(id){
  return allProducts().find(p=>p.id===id);
}

/* ===================== HELPERS ===================== */
function fmt(n){ return 'S/ ' + n.toFixed(2); }
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(()=>t.classList.remove('show'), 2400);
}
function cartTotal(){
  return state.cart.reduce((sum,ci)=>{
    const p = findProduct(ci.id);
    return sum + p.price*ci.qty;
  },0);
}
function cartCount(){
  return state.cart.reduce((s,ci)=>s+ci.qty,0);
}

/* ===================== NAV ===================== */
document.querySelectorAll('nav.tabs button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    if(btn.dataset.cat) selectCategory(btn.dataset.cat);
    else switchView(btn.dataset.view);
  });
});
document.querySelectorAll('.cat-chip').forEach(chip=>{
  chip.addEventListener('click', ()=> selectCategory(chip.dataset.cat));
});

function selectCategory(cat){
  state.category = cat;
  switchView('catalog');
  renderHero();
  renderCatalog();
  document.querySelectorAll('.cat-chip').forEach(c=>c.classList.toggle('active', c.dataset.cat===cat));
}

function switchView(name){
  state.view = name;
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  document.querySelectorAll('nav.tabs button').forEach(b=>{
    const isActive = (b.dataset.cat && b.dataset.cat===state.category && name==='catalog') || (b.dataset.view===name);
    b.classList.toggle('active', isActive);
  });
  if(name==='payment') renderPayment();
  if(name==='orders') renderOrders();
}

function renderHero(){
  const info = HERO_INFO[state.category];
  document.getElementById('heroBadge').textContent = info.badge;
  document.getElementById('heroTitle').textContent = info.title;
  document.getElementById('heroSubtitle').textContent = info.subtitle;
  document.getElementById('sectionTitle').textContent = info.sectionTitle;
}

/* ===================== LOGIN (RN-01) ===================== */
function renderLoginArea(){
  const el = document.getElementById('loginArea');
  if(state.user){
    el.innerHTML = `<div class="userpill"><span class="avatar">${state.user.name.charAt(0).toUpperCase()}</span>${state.user.name.split(' ')[0]} <button onclick="logout()">Salir</button></div>`;
  } else {
    el.innerHTML = `<button class="loginbtn" onclick="openModal()">Iniciar sesión</button>`;
  }
}
function openModal(){ document.getElementById('loginModal').classList.add('show'); }
function closeModal(){ document.getElementById('loginModal').classList.remove('show'); state.pendingAction=null; }
function doLogin(){
  const name = document.getElementById('loginName').value.trim();
  const email = document.getElementById('loginEmail').value.trim();
  if(!name || !email.includes('@')){
    showToast('Ingresa un nombre y correo válidos');
    return;
  }
  state.user = {name, email};
  renderLoginArea();
  closeModal();
  showToast('¡Bienvenido, ' + name.split(' ')[0] + '!');
  if(state.pendingAction==='order'){ state.pendingAction=null; confirmOrder(); }
  if(state.view==='orders') renderOrders();
}
function logout(){
  state.user = null;
  renderLoginArea();
  showToast('Sesión cerrada');
  if(state.view==='orders') renderOrders();
}

/* ===================== CATALOG (Historia 1, RN-02) ===================== */
function renderCatalog(){
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  const list = PRODUCTS[state.category];
  let availableCount = 0;
  list.forEach(p=>{
    if(p.available) availableCount++;
    const card = document.createElement('div');
    card.className = 'card' + (p.available?'':' sold');
    card.innerHTML = `
      <div class="imgwrap">
        <img src="${p.img}" alt="${p.name}">
        ${p.available?'':'<span class="sold-tag">Agotado</span>'}
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price">${fmt(p.price)}</div>
        <button class="add-btn" ${p.available?'':'disabled'} onclick="addToCart('${p.id}')">
          ${p.available?'Agregar al carrito':'No disponible'}
        </button>
      </div>`;
    grid.appendChild(card);
  });
  document.getElementById('availCount').textContent = availableCount + ' productos disponibles';
}
function addToCart(id){
  const product = findProduct(id);
  if(!product || !product.available){ showToast('Producto no disponible'); return; } // RN-02
  const existing = state.cart.find(ci=>ci.id===id);
  if(existing) existing.qty++;
  else state.cart.push({id, qty:1});
  updateCartCount();
  renderDrawer();
  showToast(product.name + ' agregado al carrito');
}
function updateCartCount(){
  document.getElementById('cartCount').textContent = cartCount();
}

/* ===================== CART DRAWER ===================== */
function openCart(){
  renderDrawer();
  document.getElementById('overlay').classList.add('show');
  document.getElementById('drawer').classList.add('show');
}
function closeCart(){
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('drawer').classList.remove('show');
}
function renderDrawer(){
  const wrap = document.getElementById('drawerItems');
  document.getElementById('cartMsg').className = 'inline-msg';
  document.getElementById('cartMsg').textContent = '';
  if(state.cart.length===0){
    wrap.innerHTML = '<div class="empty-cart">Tu carrito está vacío.<br>Agrega productos del catálogo 🛍️</div>';
  } else {
    wrap.innerHTML = state.cart.map(ci=>{
      const p = findProduct(ci.id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="${p.name}">
        <div class="ci-info">
          <h4>${p.name}</h4>
          <div class="ci-price">${fmt(p.price*ci.qty)}</div>
          <div class="qty-ctrl">
            <button onclick="changeQty('${p.id}',-1)">−</button>
            <span>${ci.qty}</span>
            <button onclick="changeQty('${p.id}',1)">+</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }
  document.getElementById('cartTotal').textContent = fmt(cartTotal());
  document.getElementById('confirmOrderBtn').disabled = state.cart.length===0;
}
function changeQty(id, delta){
  const ci = state.cart.find(c=>c.id===id);
  if(!ci) return;
  ci.qty += delta;
  if(ci.qty<=0) state.cart = state.cart.filter(c=>c.id!==id);
  updateCartCount();
  renderDrawer();
}

/* ===================== CONFIRM ORDER (Historia 1 -> AC) ===================== */
function confirmOrder(){
  const msg = document.getElementById('cartMsg');
  msg.className = 'inline-msg';

  // RN-01: must be logged in
  if(!state.user){
    state.pendingAction = 'order';
    closeCart();
    openModal();
    return;
  }
  // AC: at least one product
  if(state.cart.length===0){
    msg.className = 'inline-msg err';
    msg.textContent = 'No existen productos disponibles.';
    return;
  }
  // AC: must have delivery address
  const addr = document.getElementById('addrInput').value.trim();
  if(!addr){
    msg.className = 'inline-msg err';
    msg.textContent = 'Ingresa una dirección de entrega.';
    return;
  }
  state.address = addr;
  state.draftOrder = {
    items: state.cart.map(ci=>({...ci})),
    total: cartTotal(),
    address: addr
  };
  msg.className = 'inline-msg ok';
  msg.textContent = '¡Pedido listo! Procede al pago →';
  setTimeout(()=>{
    closeCart();
    switchView('payment');
  }, 700);
}

/* ===================== PAYMENT VIEW (Historia 2, RN-03/04) ===================== */
function renderPayment(){
  const wrap = document.getElementById('payWrap');
  const draft = state.draftOrder;

  if(!draft || !draft.items || draft.items.length===0){
    wrap.innerHTML = `<div class="panel empty-state" style="grid-column:1/-1;">
      <h3>No hay ningún pedido para pagar</h3>
      <p>Agrega productos al carrito y confirma tu pedido desde el catálogo.</p>
      <button onclick="selectCategory('comidas')">Ir al catálogo</button>
    </div>`;
    return;
  }

  wrap.innerHTML = `
    <div class="panel">
      <h2>Resumen del pedido</h2>
      ${draft.items.map(ci=>{
        const p = findProduct(ci.id);
        return `<div class="order-line"><span>${p.name} × ${ci.qty}</span><span>${fmt(p.price*ci.qty)}</span></div>`;
      }).join('')}
      <div class="order-line"><span>Envío</span><span>${fmt(5)}</span></div>
      <div class="order-line total"><span>Total a pagar</span><span>${fmt(draft.total+5)}</span></div>
      <div style="margin-top:14px; font-size:12.5px; color:var(--ink-soft);">📍 Entrega en: <b style="color:var(--ink)">${draft.address}</b></div>
    </div>
    <div class="panel">
      <h2>Datos de pago</h2>
      <div class="field"><label>Número de tarjeta</label><input id="cardNumber" maxlength="19" placeholder="4111 1111 1111 1111"></div>
      <div class="field"><label>Nombre en la tarjeta</label><input id="cardName" style="font-family:'Inter'" placeholder="${state.user?state.user.name:''}"></div>
      <div class="row2">
        <div class="field"><label>Vencimiento</label><input id="cardExp" maxlength="5" placeholder="MM/AA"></div>
        <div class="field"><label>CVV</label><input id="cardCvv" maxlength="3" placeholder="123"></div>
      </div>
      <button class="pay-btn" id="payBtn" onclick="processPayment()">Pagar ${fmt(draft.total+5)}</button>
      <div class="alert-box" id="payAlert"></div>
      <p class="hint">Tip de prueba: una tarjeta cuyo último dígito sea PAR se aprueba; si es IMPAR, simula un pago rechazado.</p>
    </div>
  `;
}

function luhnLikeValid(num){
  const digits = num.replace(/\s/g,'');
  return /^\d{13,19}$/.test(digits);
}

function processPayment(){
  // RN-03: cart must have at least 1 product (already guaranteed by draft existing, double-checked)
  const draft = state.draftOrder;
  const alert = document.getElementById('payAlert');
  alert.className = 'alert-box';

  if(!draft || draft.items.length===0){
    alert.className = 'alert-box error show';
    alert.textContent = '⚠️ No existen productos disponibles.';
    return;
  }

  const num = document.getElementById('cardNumber').value.trim();
  const name = document.getElementById('cardName').value.trim();
  const exp = document.getElementById('cardExp').value.trim();
  const cvv = document.getElementById('cardCvv').value.trim();

  // AC: validate all card fields
  if(!luhnLikeValid(num) || !name || !/^\d{2}\/\d{2}$/.test(exp) || !/^\d{3}$/.test(cvv)){
    alert.className = 'alert-box error show';
    alert.textContent = '⚠️ Revisa los datos de tu tarjeta. Todos los campos son obligatorios y deben tener un formato válido.';
    return;
  }

  const digitsOnly = num.replace(/\s/g,'');
  const lastDigit = parseInt(digitsOnly.slice(-1));
  const approved = lastDigit % 2 === 0;

  if(!approved){
    alert.className = 'alert-box error show';
    alert.textContent = '❌ Pago rechazado. Intente nuevamente.';
    return;
  }

  // RN-04: order only confirmed when payment is approved
  alert.className = 'alert-box success show';
  alert.textContent = '✅ Pago aprobado. ¡Tu pedido ha sido confirmado!';

  const order = createOrder(draft);
  state.cart = [];
  state.draftOrder = null;
  updateCartCount();
  showToast('Pedido ' + order.id + ' confirmado 🎉');

  setTimeout(()=>{
    switchView('orders');
  }, 1100);
}

/* ===================== ORDERS (Historia 3, RN-05/06) ===================== */
let orderSeq = 1041;
function createOrder(draft){
  orderSeq++;
  const order = {
    id: 'FP-' + orderSeq,
    owner: state.user.email,
    items: draft.items,
    total: draft.total + 5,
    address: draft.address,
    statusIdx: 0,
    createdAt: Date.now(),
    eta: '35–45 min'
  };
  state.orders.push(order);
  simulateProgress(order);
  return order;
}
function simulateProgress(order){
  // RN-06: status updated by restaurant/courier (simulated automatically here)
  const interval = setInterval(()=>{
    if(order.statusIdx >= STEPS.length-1){ clearInterval(interval); return; }
    order.statusIdx++;
    if(state.view==='orders') renderOrders();
  }, 6000);
}

function renderOrders(){
  const content = document.getElementById('ordersContent');
  if(!state.user){
    content.innerHTML = `<div class="panel empty-state" style="box-shadow:var(--shadow); background:var(--paper); border-radius:var(--radius); border:1px solid var(--line);">
      <h3>Inicia sesión para ver tus pedidos</h3>
      <p>Solo puedes visualizar los pedidos asociados a tu cuenta.</p>
      <button onclick="openModal()">Iniciar sesión</button>
    </div>`;
    return;
  }
  // RN-05: only orders of the authenticated user
  const myOrders = state.orders.filter(o=>o.owner===state.user.email).sort((a,b)=>b.createdAt-a.createdAt);
  if(myOrders.length===0){
    content.innerHTML = `<div class="panel empty-state" style="box-shadow:var(--shadow); background:var(--paper); border-radius:var(--radius); border:1px solid var(--line);">
      <h3>Aún no tienes pedidos</h3>
      <p>Cuando confirmes y pagues un pedido, aparecerá aquí con su estado en tiempo real.</p>
      <button onclick="selectCategory('comidas')">Explorar catálogo</button>
    </div>`;
    return;
  }
  content.innerHTML = myOrders.map(o=>orderCardHTML(o)).join('<div style="height:18px"></div>');
}

function orderCardHTML(o){
  const pct = (o.statusIdx/(STEPS.length-1))*100;
  const delivered = o.statusIdx === STEPS.length-1;
  return `<div class="order-card">
    <div class="order-card-head">
      <div>
        <div class="order-id">#${o.id}</div>
        <h3 style="margin-top:4px; font-size:18px;">${STEPS[o.statusIdx]}</h3>
      </div>
      <span class="order-status-pill">${STEPS[o.statusIdx]}</span>
    </div>
    <div class="eta">⏱ Hora estimada de entrega: <b>${o.eta}</b> &nbsp;·&nbsp; 📍 ${o.address}</div>
    <div class="tracker">
      <div class="progress-fill" style="width:${pct}%"></div>
      ${STEPS.map((s,i)=>`
        <div class="t-step ${i<o.statusIdx?'done':''} ${i===o.statusIdx?'current':''}">
          <div class="t-dot">${i<o.statusIdx?'✓':(i===0?'🧾':i===1?'👨‍🍳':i===2?'🛵':'🏠')}</div>
          <span>${s}</span>
        </div>`).join('')}
    </div>
    <div class="delivered-banner ${delivered?'show':''}">🎉 Pedido entregado</div>
    <div class="order-items-mini">
      ${o.items.map(ci=>{
        const p = findProduct(ci.id);
        return `<div><span>${p.name} × ${ci.qty}</span><span>${fmt(p.price*ci.qty)}</span></div>`;
      }).join('')}
      <div style="border-top:1px solid var(--line); margin-top:6px; padding-top:8px; font-weight:700; color:var(--ink);"><span>Total</span><span>${fmt(o.total)}</span></div>
    </div>
  </div>`;
}

function searchOrder(){
  const code = document.getElementById('orderSearch').value.trim().toUpperCase();
  const content = document.getElementById('ordersContent');
  if(!code){ renderOrders(); return; }
  if(!state.user){
    content.innerHTML = `<div class="not-found">Inicia sesión para buscar tus pedidos.</div>`;
    return;
  }
  const order = state.orders.find(o=>o.id.toUpperCase()===code && o.owner===state.user.email);
  if(!order){
    content.innerHTML = `<div class="not-found">No se encontró el pedido.</div>`;
    return;
  }
  content.innerHTML = orderCardHTML(order);
}
document.getElementById('orderSearch').addEventListener('keydown', e=>{ if(e.key==='Enter') searchOrder(); });

/* ===================== INIT ===================== */
renderHero();
renderCatalog();
renderLoginArea();
updateCartCount();
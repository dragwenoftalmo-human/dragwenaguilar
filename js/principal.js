{
const WHATSAPP='523318917070'; // número que recibe los mensajes: 52 + 10 dígitos
const wa=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const $=s=>document.querySelector(s);
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));

// tipo: 'ya' = urgencia
const S=[
 {i:'ojo',n:'Veo borroso',c:'Agenda una revisión',t:'Puede ser cuestión de lentes, o algo más',p:'La miopía, el astigmatismo, la vista cansada y la catarata nublan la visión poco a poco. Una revisión permite saber cuál es la causa. Si la visión bajó de golpe, es una urgencia.'},
 {i:'gota',n:'Ardor o resequedad',c:'Agenda una revisión',t:'Podría ser ojo seco',p:'Pantallas, aire acondicionado, lentes de contacto y algunas medicinas lo empeoran. Mientras tanto, descansa de la pantalla y evita gotas para quitar lo rojo sin que un médico te las indique.'},
 {i:'lupa',n:'Lunar o mancha',c:'Agenda pronto',t:'Conviene revisarlo, sobre todo si cambió',p:'Muchos lunares del ojo son benignos. Hay que valorar los que son nuevos, crecen o cambian de color. Una foto de cómo se ve hoy ayuda a comparar.'},
 {i:'parpado',n:'Bolita en el párpado',c:'Agenda si no mejora',t:'Suele ser una perrilla o un chalazión',p:'Pon compresas tibias unos minutos, varias veces al día, y no la aprietes. Si dura más de unas semanas, crece, sangra o regresa en el mismo lugar, hay que revisarla.'},
 {i:'lente',n:'Ojo rojo con dolor',c:'Atención hoy mismo',ya:1,t:'Un ojo rojo que duele no debe esperar',p:'Si además ves borroso, te molesta la luz o usas lentes de contacto, quítatelos y busca atención el mismo día. Puede ser una infección o inflamación seria.'},
 {i:'lentes',n:'Destellos o manchas que flotan',c:'Atención hoy mismo',ya:1,t:'Si aparecieron de repente, es urgente',p:'Muchos destellos o puntos nuevos, o una sombra como cortina, pueden avisar de un desgarro o desprendimiento de retina. Necesitas una revisión con la pupila dilatada cuanto antes.'},
 {i:'reloj',n:'Perdí visión de golpe',c:'Ve a urgencias ahora',ya:1,t:'Cada minuto cuenta',p:'Ve al servicio de urgencias más cercano, aunque la visión regrese. Si también tienes debilidad, cara caída o dificultad para hablar, llama al 911.'},
 {i:'gota',n:'Golpe o químico en el ojo',c:'Ve a urgencias ahora',ya:1,t:'Si fue un químico, enjuaga primero',p:'Enjuaga con mucha agua limpia al menos 15 minutos y ve a urgencias. Si fue un golpe o algo se clavó, no talles, no presiones y no intentes sacarlo.'}
];
$('#ops').innerHTML=S.map((s,i)=>`<button type="button" data-i="${i}"><svg class="ic"><use href="#${s.i}"/></svg>${s.n}</button>`).join('');
const pinta=i=>{
 const s=S[i],r=$('#res');
 document.querySelectorAll('#ops button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 r.className='res'+(s.ya?' ya':'');
 const boton=s.c.startsWith('Ve a')?`<a class="btn" href="tel:911"><svg class="ic"><use href="#tel"/></svg>Llamar al 911</a>`
  :s.ya?`<a class="btn" href="tel:+523318917070"><svg class="ic"><use href="#tel"/></svg>Llamar al 33 1891 7070</a><small>Si no contestamos, ve a un servicio de urgencias.</small>`
  :`<a class="btn" href="${wa('Hola, quiero una valoración con la Dra. Gwen Aguilar. Mi molestia: '+s.n.toLowerCase()+'.')}"><svg class="ic"><use href="#wa"/></svg>Agendar por esta molestia</a>`;
 r.innerHTML=`<span class="cu">${s.c}</span><h3>${s.t}</h3><p>${s.p}</p>${boton}<small>Esta guía orienta, no es un diagnóstico.</small>`;
};
$('#ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;pinta(+b.dataset.i);
 if(innerWidth<=700)$('#res').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});};
pinta(0);

const menu=$('#menu'),nav=$('#nav');
const abre=v=>{nav.classList.toggle('on',v);menu.setAttribute('aria-expanded',v);menu.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú');};
menu.onclick=()=>abre(!nav.classList.contains('on'));
nav.onclick=e=>{if(e.target.closest('a'))abre(false);};
addEventListener('keydown',e=>{if(e.key==='Escape')abre(false);});

const arma=()=>{
 const v=i=>$('#'+i).value.trim();
 $('#enviar').href=wa(`Hola, ${v('nombre')?'soy '+v('nombre')+' y ':''}quiero agendar con la Dra. Gwen Aguilar.\nMotivo: ${v('motivo')}\nHorario: ${v('horario')}${v('nota')?'\nComentario: '+v('nota'):''}`);
};
const forma=$('#forma');
forma.addEventListener('input',arma);forma.addEventListener('change',arma);
forma.addEventListener('submit',e=>{e.preventDefault();$('#enviar').click();});
arma();
}

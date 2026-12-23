{
const $ = id => document.getElementById(id), N = VEICULOS.length;
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const nome = v => `${v.marca} ${v.modelo}`;
const insta = `https://www.instagram.com/${LOJA.instagram}`;
const icone = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* Canais: usa os dados oficiais quando existirem */
const wa = msg => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`;
const interesse = v => wa(`Olá, LN Motors! Tenho interesse no ${nome(v)}. Pode me passar ano, quilometragem e valor?`);
const numero = LOJA.whatsapp.replace(/^55(\d\d)(\d+)(\d{4})$/, '($1) $2-$3');
const textos = { 'telefone-num': LOJA.telefone, 'whatsapp-num': numero, endereco: LOJA.endereco, horario: LOJA.horario };
document.querySelectorAll('[data-texto]').forEach(e => { const t = textos[e.dataset.texto]; if (t) e.textContent = t; });
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); });
const redes = [['instagram', 'Instagram', insta, '@' + LOJA.instagram], ['facebook', 'Facebook', LOJA.facebook, ''], ['whatsapp', 'WhatsApp', wa('Olá, LN Motors! Vim pelo site.'), numero]];
$('redes').innerHTML = redes.map(([i, n, u, d]) => `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">` : '<span>'}${icone(i)}<b>${n}</b><small>${esc(d || (u ? 'Abrir' : 'A confirmar')).replace(/_/g, '_<wbr>')}</small>${u ? '</a>' : '</span>'}</li>`).join('');
$('mini').innerHTML = redes.filter(r => r[2]).map(([i, n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${icone(i)}</a>`).join('');
$('ano').textContent = new Date().getFullYear();

/* Velocímetro do hero */
const CX = 100, CY = 98, R = 82, PASSO = 150 / N, ANG = VEICULOS.map((_, i) => -75 + PASSO * (i + .5));
const pt = (r, g) => { const a = g * Math.PI / 180; return [CX + r * Math.sin(a), CY - r * Math.cos(a)].map(n => n.toFixed(1)); };
$('arcos').innerHTML = ANG.map(g => `<path d="M${pt(R, g - PASSO / 2 + 2)}A${R} ${R} 0 0 1 ${pt(R, g + PASSO / 2 - 2)}"/>`).join('');
$('escalas').innerHTML = VEICULOS.map((v, i) => { const [x, y] = pt(R - 4, ANG[i]); return `<button data-i="${i}" style="left:${x / 2}%;top:${y / 1.04}%" aria-label="${esc(nome(v))}" title="${esc(v.modelo)}"></button>`; }).join('');
$('carros').innerHTML = VEICULOS.map((v, i) => `<div class="carro" aria-hidden="true"><picture>${i ? '' : `<source media="(max-width:767px)" srcset="img/hero-${v.id}-m.webp">`}<img ${i ? 'data-' : ''}src="img/hero-${v.id}.webp" alt="${esc(nome(v))} ${esc(v.cor.toLowerCase())}" width="1500" height="980"></picture><span class="farol" style="left:${v.farol[0]}%;top:${v.farol[1]}%"></span></div>`).join('');
const carros = [...$('carros').children], escalas = [...$('escalas').children], marcas = [...$('arcos').children];
let atual = -1;
const carrega = i => { const im = carros[i].querySelector('img'); if (im.dataset.src) { im.src = innerWidth < 768 ? im.dataset.src.replace('.webp', '-m.webp') : im.dataset.src; delete im.dataset.src; } };
const aponta = g => { $('ponteiro').style.transform = `rotate(${g}deg)`; marcas.forEach((m, i) => m.classList.toggle('on', ANG[i] <= g + 1)); };
function escolhe(i) {
  i = (i + N) % N; if (i === atual) return;
  carrega(i);
  carros.forEach((c, j) => { c.classList.toggle('saiu', j === atual); c.classList.toggle('on', j === i); c.setAttribute('aria-hidden', j !== i); });
  escalas.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  atual = i; aponta(ANG[i]); $('atual').textContent = nome(VEICULOS[i]); $('ver-atual').href = interesse(VEICULOS[i]);
}
escolhe(0);
/* Partida: o ponteiro varre a escala uma vez, como um painel ao ligar */
if (!calmo) { aponta(-75); setTimeout(() => aponta(75), 150); setTimeout(() => aponta(ANG[atual]), 950); }
addEventListener('load', () => VEICULOS.forEach((_, i) => carrega(i)));
$('escalas').onclick = e => { const b = e.target.closest('button'); if (b) escolhe(+b.dataset.i); };
$('ant').onclick = () => escolhe(atual - 1);
$('prox').onclick = () => escolhe(atual + 1);
$('escalas').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); escolhe(atual + d); escalas[atual].focus(); } };
let x0 = null;
$('palco').addEventListener('pointerdown', e => { x0 = e.clientX; });
addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) escolhe(atual + (e.clientX < x0 ? 1 : -1)); x0 = null; });
addEventListener('pointercancel', () => { x0 = null; });
$('palco').addEventListener('dragstart', e => e.preventDefault());

/* Vitrine */
const resumo = v => [v.ano, v.km, v.motor].filter(Boolean).join(' | ') || 'Ano, km e motor sob consulta';
$('trilho').innerHTML = VEICULOS.map(v => `<article class="card"><div class="foto"><img src="img/vitrine-${v.id}.webp" alt="${esc(nome(v))} ${esc(v.cor.toLowerCase())}" loading="lazy" width="1080" height="720"></div><div class="card-info"><h3>${esc(nome(v))}</h3><p>${esc(resumo(v))}</p><p class="preco">${esc(v.preco || 'Consulte o valor')}</p><a href="${esc(interesse(v))}" target="_blank" rel="noopener" aria-label="Consultar o ${esc(nome(v))} no WhatsApp">Consultar no WhatsApp${icone('seta')}</a></div></article>`).join('');
const tr = $('trilho'), passo = d => tr.scrollBy({ left: d * tr.firstElementChild.offsetWidth, behavior: calmo ? 'auto' : 'smooth' });
const limites = () => { $('v-ant').disabled = tr.scrollLeft < 4; $('v-prox').disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4; };
tr.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); passo(d); } };
$('v-ant').onclick = () => passo(-1); $('v-prox').onclick = () => passo(1);
tr.addEventListener('scroll', limites, { passive: true }); addEventListener('resize', limites); limites();

$('ver-todos').onclick = () => { const s = tr.classList.toggle('todos'); $('ver-todos').setAttribute('aria-expanded', s); $('ver-todos').firstElementChild.textContent = s ? 'Ver em carrossel' : 'Ver todo o estoque'; $('estoque').classList.toggle('aberta', s); limites(); };

/* Marcas */
$('montadoras').innerHTML = MARCAS.map(m => `<li><svg role="img" aria-label="${esc(m)}"><use href="#i-${esc(m.toLowerCase())}"/></svg></li>`).join('');

/* Contato */
$('veiculo').insertAdjacentHTML('beforeend', VEICULOS.map(v => `<option>${esc(nome(v))}</option>`).join(''));
const regras = {
  nome: v => v.trim().length > 1 ? '' : 'Escreva seu nome.',
  celular: v => /^\d{10,11}$/.test(v.replace(/\D/g, '')) ? '' : 'Digite o celular com DDD, com 10 ou 11 números.'
};
const valida = id => { const e = $(id), m = regras[id](e.value); $('e-' + id).textContent = m; e.setAttribute('aria-invalid', !!m); e.classList.toggle('ok', !m); return !m; };
Object.keys(regras).forEach(id => { $(id).addEventListener('blur', () => { if ($(id).value) valida(id); }); $(id).addEventListener('input', () => { if ($(id).getAttribute('aria-invalid') === 'true') valida(id); }); });
/* Abre a conversa e deixa o link na tela, caso o navegador bloqueie a nova aba */
function abreWa(msg, saida) {
  const a = document.createElement('a');
  a.href = wa(msg); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Abrir a conversa no WhatsApp';
  saida.replaceChildren('Mensagem pronta. ', a); a.click();
}
$('form').addEventListener('input', () => { $('estado').textContent = ''; });
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const ruins = Object.keys(regras).filter(id => !valida(id));
  if (ruins.length) { $(ruins[0]).focus(); return; }
  const v = $('veiculo').value, r = $('recado').value.trim();
  const msg = `Olá, LN Motors! Meu nome é ${$('nome').value.trim()}.\n${v ? `Veículo: ${v}\n` : ''}Assunto: ${$('assunto').value}\nCelular: ${$('celular').value.trim()}${r ? `\n${r}` : ''}`;
  abreWa(msg, $('estado'));
});

/* Novidades: o pedido segue pelo WhatsApp da loja */
$('form-novas').addEventListener('submit', e => {
  e.preventDefault();
  const c = $('email'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.value.trim()), out = $('e-email');
  c.setAttribute('aria-invalid', !ok); c.classList.toggle('ok', ok);
  if (!ok) { out.textContent = 'Digite um e-mail válido, como nome@exemplo.com.'; c.focus(); return; }
  abreWa(`Olá, LN Motors! Quero receber as novidades do estoque no e-mail ${c.value.trim()}.`, out);
});
$('email').addEventListener('input', () => { $('e-email').textContent = ''; $('email').removeAttribute('aria-invalid'); $('email').classList.remove('ok'); });

/* Menu no celular */
const mb = $('abre-menu'), menu = $('menu'), abreMenu = s => { menu.classList.toggle('aberto', s); mb.setAttribute('aria-expanded', s); mb.setAttribute('aria-label', s ? 'Fechar menu' : 'Abrir menu'); };
mb.onclick = () => abreMenu(!menu.classList.contains('aberto'));
menu.onclick = e => { if (e.target.closest('a')) abreMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { abreMenu(false); mb.focus(); } });
}

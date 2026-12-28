document.documentElement.classList.add('js');

const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
function abrirMenu(aberto) {
  menu.classList.toggle('is-open', aberto);
  botaoMenu.setAttribute('aria-expanded', aberto);
}
botaoMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });

const filtros = document.querySelectorAll('[data-filtro]');
filtros.forEach(botao => botao.addEventListener('click', () => {
  filtros.forEach(b => b.setAttribute('aria-pressed', b === botao));
  document.querySelectorAll('#lista-estoque .car-card').forEach(card => {
    card.hidden = botao.dataset.filtro !== 'todos' && card.dataset.condicao !== botao.dataset.filtro;
  });
}));

document.querySelector('#form-contato').addEventListener('submit', e => {
  e.preventDefault();
  const valor = id => document.getElementById(id).value.trim();
  const texto = `Olá! Meu nome é ${valor('nome')} (${valor('telefone')}). ${valor('mensagem')}`;
  window.open('https://wa.me/5500000000000?text=' + encodeURIComponent(texto), '_blank', 'noopener');
});

// Fotos ilustrativas da Wikipédia. Para usar fotos próprias, troque o src no HTML e remova o modelo daqui.
const fotos = {
  corolla: 'Toyota_Corolla_(E210)',
  compass: 'Jeep_Compass',
  civic: 'Honda_Civic_(eleventh_generation)',
  tcross: 'Volkswagen_T-Cross',
  onix: 'Chevrolet_Onix',
  toro: 'Fiat_Toro',
  bmw: 'BMW_3_Series_(G20)',
  sw4: 'Toyota_Fortuner',
  hero: 'BMW_3_Series_(G20)'
};
Object.entries(fotos).forEach(async ([nome, artigo]) => {
  const img = document.querySelector(`img[src="img/${nome}.svg"]`);
  if (!img) return;
  try {
    const resposta = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(artigo));
    const dados = await resposta.json();
    if (!dados.originalimage) return;
    const reserva = img.src;
    img.onerror = () => { img.onerror = null; img.src = reserva; };
    img.src = dados.originalimage.source;
    const arquivo = decodeURIComponent(dados.originalimage.source.split('/').pop());
    const credito = document.createElement('a');
    credito.className = 'credito';
    credito.href = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(arquivo);
    credito.target = '_blank';
    credito.rel = 'noopener';
    credito.textContent = 'Crédito da foto';
    (img.closest('.car-card')?.querySelector('.car-info') || img.parentElement.querySelector('.hero-content')).append(credito);
  } catch (erro) {
    console.warn('Foto não carregada:', nome, erro);
  }
});

// Fotos dos diferenciais: copiam as dos cards quando carregam
document.querySelectorAll('[data-foto]').forEach(img => {
  const origem = document.querySelector(`.car-card img[src="img/${img.dataset.foto}.svg"]`);
  if (!origem) return;
  new MutationObserver(() => { img.src = origem.src; })
    .observe(origem, { attributeFilter: ['src'] });
});

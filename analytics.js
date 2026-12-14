// Estatísticas de audiência com Google Analytics 4, carregadas somente após consentimento.
(() => {
  'use strict';

  // Único lugar a editar. Enquanto algo aqui estiver incompleto, nada é exibido nem coletado.
  const CONFIG = {
    measurementId: 'G-J2DZNCNBGB',     // propriedade "Bruna Barros — Site"
    medicaoOtimizadaDesligada: false,  // true somente depois de desligar "Medição otimizada" e "dados fornecidos pelo usuário"
    hosts: ['psicobrunabarros.github.io', 'psicologabrunabarros.com.br', 'www.psicologabrunabarros.com.br'],
    versao: 1,                         // aumente se o texto ou as finalidades mudarem: a pergunta volta
    dias: 180                          // validade da escolha e dos cookies analíticos
  };
  const POSICOES = ['topo', 'meio_1', 'meio_2', 'meio_3', 'final_botao', 'final_numero'];
  const CHAVE = 'bb-cookies-analiticos';

  const ativo = /^G-[A-Z0-9]{6,14}$/.test(CONFIG.measurementId)
    && CONFIG.medicaoOtimizadaDesligada
    && CONFIG.hosts.includes(location.hostname);
  if (!ativo) return;

  const medirEstaPagina = document.body.dataset.medicao !== 'nao';
  let carregado = false;
  let memoria = null;
  let painel;
  let origemDoFoco;

  function escolha() {
    let salva = memoria;
    try { salva = JSON.parse(localStorage.getItem(CHAVE)) || memoria; } catch {}
    if (!salva || salva.versao !== CONFIG.versao) return null;
    if (!(Date.now() - salva.quando < CONFIG.dias * 864e5)) return null;
    return salva.resposta;
  }

  function guardar(resposta) {
    memoria = { resposta, versao: CONFIG.versao, quando: Date.now() };
    try { localStorage.setItem(CHAVE, JSON.stringify(memoria)); } catch {}
  }

  // Endereço sem fragmento e sem parâmetros, exceto os de campanha em formato genérico.
  function enderecoLimpo() {
    const entrada = new URLSearchParams(location.search);
    const saida = new URLSearchParams();
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach((nome) => {
      const valor = entrada.get(nome);
      if (valor && /^[a-z0-9_-]{1,40}$/i.test(valor) && !/\d{6,}/.test(valor)) saida.set(nome, valor);
    });
    const consulta = saida.toString();
    return location.origin + location.pathname + (consulta ? `?${consulta}` : '');
  }

  // Do site de origem, somente o domínio.
  function origemLimpa() {
    try {
      const url = new URL(document.referrer);
      return /^https?:$/.test(url.protocol) ? `${url.origin}/` : '';
    } catch { return ''; }
  }

  function carregar() {
    if (carregado || !medirEstaPagina) return;
    carregado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('set', {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: enderecoLimpo(),
      page_referrer: origemLimpa(),
      page_title: 'Início'
    });
    window.gtag('config', CONFIG.measurementId, {
      send_page_view: false, cookie_expires: CONFIG.dias * 86400, cookie_update: false
    });
    window.gtag('event', 'page_view');

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.measurementId}`;
    document.head.append(script);
  }

  function apagarCookies() {
    const partes = location.hostname.split('.');
    const dominios = ['', location.hostname];
    for (let i = 0; i < partes.length - 1; i += 1) dominios.push(`.${partes.slice(i).join('.')}`);
    document.cookie.split(';').map((item) => item.split('=')[0].trim())
      .filter((nome) => nome === '_ga' || nome.startsWith('_ga_'))
      .forEach((nome) => dominios.forEach((dominio) => {
        document.cookie = `${nome}=; Max-Age=0; path=/${dominio ? `; domain=${dominio}` : ''}`;
      }));
  }

  // Bloqueia novos envios, apaga os cookies e recarrega a página sem a tag.
  function interromper() {
    window[`ga-disable-${CONFIG.measurementId}`] = true;
    apagarCookies();
    if (carregado) location.reload();
  }

  function responder(resposta) {
    guardar(resposta);
    fechar();
    if (resposta === 'aceito') carregar();
    else interromper();
  }

  function fechar() {
    painel.hidden = true;
    document.body.style.paddingBottom = '';
    document.documentElement.style.scrollPaddingBottom = '';
    origemDoFoco?.focus();
    origemDoFoco = null;
  }

  function abrir(origem) {
    const atual = escolha();
    const situacao = painel.querySelector('.consent-status');
    situacao.hidden = !atual;
    situacao.textContent = atual === 'aceito' ? 'Sua escolha atual: aceitos.' : 'Sua escolha atual: recusados.';
    painel.hidden = false;
    // Reserva espaço para o aviso não encobrir o fim da página nem o item em foco.
    document.body.style.paddingBottom = `${painel.offsetHeight}px`;
    document.documentElement.style.scrollPaddingBottom = `${painel.offsetHeight}px`;
    if (origem) {
      origemDoFoco = origem;
      painel.focus();
    }
  }

  painel = document.createElement('div');
  painel.className = 'consent';
  painel.hidden = true;
  painel.tabIndex = -1;
  painel.setAttribute('role', 'region');
  painel.setAttribute('aria-labelledby', 'consent-titulo');
  painel.innerHTML = `<div class="wrap">
    <div class="consent-text">
      <p><strong id="consent-titulo">Cookies de estatística.</strong> Autoriza o Google Analytics a contar visitas e cliques no WhatsApp? <a href="privacidade.html">Saiba mais</a></p>
      <p class="consent-status" hidden></p>
    </div>
    <div class="consent-actions">
      <button type="button" data-resposta="recusado">Recusar</button>
      <button type="button" data-resposta="aceito">Aceitar</button>
    </div>
  </div>`;
  painel.addEventListener('click', (event) => {
    const botao = event.target.closest('[data-resposta]');
    if (botao) responder(botao.dataset.resposta);
  });
  painel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && escolha()) fechar();
  });
  (document.querySelector('.skip') || document.body.firstElementChild).after(painel);

  const rodape = document.querySelector('.foot');
  if (rodape) {
    const links = document.createElement('div');
    links.className = 'foot-privacy';
    links.innerHTML = '<a href="privacidade.html">Privacidade</a><button type="button">Preferências de cookies</button>';
    links.querySelector('button').addEventListener('click', (event) => abrir(event.currentTarget));
    rodape.append(links);
  }

  // Intenção de contato: um evento por clique, sem número, mensagem ou texto do link.
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[data-wa]');
    if (!link || !carregado || escolha() !== 'aceito' || !POSICOES.includes(link.dataset.wa)) return;
    try { window.gtag('event', 'click_whatsapp', { posicao: link.dataset.wa }); } catch {}
  });

  // Recusa feita em outra aba vale também para esta.
  window.addEventListener('storage', (event) => {
    if (event.key === CHAVE && carregado && escolha() !== 'aceito') interromper();
  });

  const atual = escolha();
  if (atual === 'aceito') carregar();
  else apagarCookies();
  if (!atual) abrir();
})();

/* ═══════════════════════════════════════════════════════════════
   RECRUTYJET GESTÃO — Torre de Controle
   Dados fictícios (seed determinístico) · gráficos SVG artesanais
   Paleta categórica validada p/ superfície #0B2540:
   C1 #79A32B · C2 #4E92D8 · C3 #BC8A12 · C4 #DE6470 · C5 #8E7BF0
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const C = { g: '#79A32B', b: '#4E92D8', a: '#BC8A12', r: '#DE6470', v: '#8E7BF0' };
  const INK2 = '#9FB4C8';

  /* ───────────────────────── DADOS DEMO ───────────────────────── */
  // PRNG determinístico (mulberry32) — mesma demo em toda apresentação
  const rng = (seed => () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  })(20260716);

  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const pickW = (pairs) => { // [[valor, peso], …]
    const total = pairs.reduce((s, p) => s + p[1], 0);
    let roll = rng() * total;
    for (const [v, w] of pairs) { roll -= w; if (roll <= 0) return v; }
    return pairs[0][0];
  };

  const EMPRESAS = [
    'Contábil Prime', 'Nexo Contadores', 'Alfa Assessoria', 'Vetor Contábil',
    'Somar+ Contabilidade', 'Horizonte Contábil', 'Fênix Assessoria', 'Delta Contadores',
    'Apex Contabilidade', 'Rumo Certo Contábil', 'Sigma Contadores', 'Praxis Contábil',
    'Athos Assessoria', 'Lumen Contabilidade', 'Farol Contábil', 'Base Forte Contadores',
    'Integra Contábil', 'Pilar Assessoria', 'Norte Contadores', 'Vértice Contábil'
  ];
  const CARGOS = [
    ['Analista Contábil', 30], ['Analista Fiscal', 26], ['Analista de DP', 22],
    ['Assistente Contábil', 14], ['Auxiliar Fiscal', 10], ['Contador(a)', 9],
    ['Coordenador(a) Contábil', 6], ['Analista Societário', 5], ['Auxiliar de DP', 8],
    ['Gerente Contábil', 3]
  ];
  const SENIORIDADE = [['JR', 34], ['PL', 42], ['SR', 24]];
  const RAMOS = [
    ['Escritório de Contabilidade', 58], ['Serviço', 14], ['Indústria', 9],
    ['Informática', 7], ['E-commerce', 6], ['Construção Civil', 4], ['Terceiro setor', 2]
  ];
  const COLAB = [['0 a 10', 22], ['10 a 20', 30], ['20 a 30', 22], ['30 a 50', 16], ['+50', 10]];
  const FORMAS = [['100% Presencial', 46], ['Híbrido', 38], ['100% Remoto', 16]];
  const VINCULOS = [['CLT', 82], ['PJ', 18]];
  const SISTEMAS = [
    ['Domínio Sistemas', 34], ['Alterdata', 20], ['Questor', 16], ['Contmatic', 13],
    ['Fortes', 11], ['Protheus', 8], ['SCI Único', 7], ['Folhamatic', 6],
    ['Cordilheira', 5], ['Mastermaq', 4], ['WK Radar', 4], ['Sênior (Sage)', 3]
  ];
  const STATUS = [
    ['Fechada', 38], ['Em entrevistas', 14], ['Em triagem', 16],
    ['Em alinhamento', 12], ['Nova', 8], ['Cancelada', 12]
  ];
  // ordem fixa de exibição + cor por entidade (nunca por posição)
  const STATUS_META = {
    'Nova':            { cor: C.b, ordem: 0 },
    'Em alinhamento':  { cor: C.v, ordem: 1 },
    'Em triagem':      { cor: C.a, ordem: 2 },
    'Em entrevistas':  { cor: '#D8A93C', ordem: 3 },
    'Fechada':         { cor: C.g, ordem: 4 },
    'Cancelada':       { cor: C.r, ordem: 5 }
  };
  const SAL_BASE = { JR: [2200, 3400], PL: [3400, 5200], SR: [5200, 8500] };

  const HOJE = new Date(2026, 6, 16); // data de referência da demo
  const DIA = 864e5;

  const FICHAS = [];
  const TOTAL_FICHAS = 148;
  for (let i = 0; i < TOTAL_FICHAS; i++) {
    // distribui ao longo de 12 meses com leve tendência de crescimento
    const mesesAtras = Math.floor(Math.pow(rng(), 1.35) * 12);
    const data = new Date(HOJE.getTime() - (mesesAtras * 30 + Math.floor(rng() * 30)) * DIA);
    const senior = pickW(SENIORIDADE);
    const [lo, hi] = SAL_BASE[senior];
    const salMin = Math.round((lo + rng() * (hi - lo) * 0.5) / 50) * 50;
    const salMax = Math.round((salMin * (1.12 + rng() * 0.22)) / 50) * 50;
    const recente = data > new Date(HOJE.getTime() - 45 * DIA);
    // fichas recentes ainda não fecharam
    const status = recente
      ? pickW([['Nova', 20], ['Em alinhamento', 26], ['Em triagem', 28], ['Em entrevistas', 18], ['Cancelada', 4], ['Fechada', 4]])
      : pickW(STATUS);
    const nSis = 1 + Math.floor(rng() * 2.4);
    const sistemas = [...new Set(Array.from({ length: nSis }, () => pickW(SISTEMAS)))];
    const salMedio = (salMin + salMax) / 2;
    FICHAS.push({
      id: 'RJ-' + String(2600 + i),
      data,
      empresa: pick(EMPRESAS),
      ramo: pickW(RAMOS),
      colaboradores: pickW(COLAB),
      cargo: pickW(CARGOS) + ' — ' + senior,
      cargoBase: null, senior,
      salMin, salMax, salMedio,
      forma: pickW(FORMAS),
      vinculo: pickW(VINCULOS),
      sistemas,
      status,
      diasFechar: status === 'Fechada' ? 8 + Math.floor(rng() * 20) : null,
      honorario: status === 'Fechada' ? Math.round(salMedio) : Math.round(salMedio)
    });
  }
  FICHAS.forEach(f => { f.cargoBase = f.cargo.split(' — ')[0]; });
  FICHAS.sort((a, b) => b.data - a.data);

  /* ───────────────────────── ESTADO / FILTROS ───────────────────────── */
  const state = { periodo: 365, ramo: '', status: '', forma: '', busca: '', sortKey: 'data', sortDir: -1, tableLimit: 10 };

  const filtrar = (ignorarPeriodo = false) => {
    const corte = new Date(HOJE.getTime() - state.periodo * DIA);
    return FICHAS.filter(f =>
      (ignorarPeriodo || f.data >= corte) &&
      (!state.ramo || f.ramo === state.ramo) &&
      (!state.status || f.status === state.status) &&
      (!state.forma || f.forma === state.forma) &&
      (!state.busca || (f.cargo + ' ' + f.empresa).toLowerCase().includes(state.busca))
    );
  };
  // janela anterior de igual duração (p/ deltas dos KPIs)
  const filtrarAnterior = () => {
    const fim = new Date(HOJE.getTime() - state.periodo * DIA);
    const inicio = new Date(HOJE.getTime() - 2 * state.periodo * DIA);
    return FICHAS.filter(f =>
      f.data >= inicio && f.data < fim &&
      (!state.ramo || f.ramo === state.ramo) &&
      (!state.status || f.status === state.status) &&
      (!state.forma || f.forma === state.forma) &&
      (!state.busca || (f.cargo + ' ' + f.empresa).toLowerCase().includes(state.busca))
    );
  };

  /* ───────────────────────── FORMATAÇÃO ───────────────────────── */
  const fmtInt = (n) => n.toLocaleString('pt-BR');
  const fmtBRL = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const fmtBRLk = (n) => n >= 1000 ? 'R$ ' + (n / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil' : fmtBRL(n);
  const fmtData = (d) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: '2-digit' });
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  /* ───────────────────────── TOOLTIP ───────────────────────── */
  const tip = document.getElementById('tooltip');
  const tipShow = (html, x, y) => {
    tip.innerHTML = html;
    tip.classList.add('is-on');
    const r = tip.getBoundingClientRect();
    let left = x + 14, top = y - r.height - 12;
    if (left + r.width > innerWidth - 10) left = x - r.width - 14;
    if (top < 10) top = y + 16;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  };
  const tipHide = () => tip.classList.remove('is-on');

  /* ───────────────────────── HELPERS SVG ───────────────────────── */
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (parent) parent.appendChild(node);
    return node;
  };
  const svgRoot = (container, h) => {
    container.innerHTML = '';
    const w = container.clientWidth || 400;
    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h });
    container.appendChild(svg);
    return { svg, w };
  };

  /* ───────────────────────── KPIs ───────────────────────── */
  const sparkline = (valores, cor) => {
    const w = 92, h = 40, max = Math.max(...valores, 1);
    const pts = valores.map((v, i) => [(i / (valores.length - 1)) * (w - 4) + 2, h - 4 - (v / max) * (h - 12)]);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    return `<svg class="kpi__spark" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <path d="${line} L ${w - 2} ${h} L 2 ${h} Z" fill="${cor}" opacity=".13"/>
      <path d="${line}" fill="none" stroke="${cor}" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  };

  const renderKPIs = (dados, anteriores) => {
    const fechadas = dados.filter(f => f.status === 'Fechada');
    const emProcesso = dados.filter(f => ['Nova', 'Em alinhamento', 'Em triagem', 'Em entrevistas'].includes(f.status));
    const fechadasAnt = anteriores.filter(f => f.status === 'Fechada');
    const taxa = dados.length ? Math.round((fechadas.length / dados.length) * 100) : 0;
    const tempoMedio = fechadas.length ? Math.round(fechadas.reduce((s, f) => s + f.diasFechar, 0) / fechadas.length) : 0;
    const receita = fechadas.reduce((s, f) => s + f.honorario, 0);
    const salarioMedio = dados.length ? dados.reduce((s, f) => s + f.salMedio, 0) / dados.length : 0;

    // série mensal p/ sparklines (últimos 6 buckets do período)
    const buckets = mensal(dados, 6);
    const spark = (fn) => buckets.map(b => fn(b.itens));

    const delta = (atual, ant) => {
      if (!ant) return { cls: 'neutral', txt: '—' };
      const pct = Math.round(((atual - ant) / ant) * 100);
      if (pct > 0) return { cls: 'up', txt: '▲ +' + pct + '%' };
      if (pct < 0) return { cls: 'down', txt: '▼ ' + pct + '%' };
      return { cls: 'neutral', txt: '= estável' };
    };
    const dFichas = delta(dados.length, anteriores.length);
    const dFech = delta(fechadas.length, fechadasAnt.length);

    const tiles = [
      { label: 'Fichas recebidas', valor: fmtInt(dados.length), delta: dFichas, spark: spark(x => x.length), cor: C.b },
      { label: 'Vagas em processo', valor: fmtInt(emProcesso.length), delta: { cls: 'neutral', txt: 'pipeline ativo' }, spark: spark(x => x.filter(f => f.status !== 'Fechada' && f.status !== 'Cancelada').length), cor: C.v },
      { label: 'Vagas fechadas', valor: fmtInt(fechadas.length), delta: dFech, spark: spark(x => x.filter(f => f.status === 'Fechada').length), cor: C.g },
      { label: 'Taxa de fechamento', valor: taxa + '<small>%</small>', delta: { cls: taxa >= 35 ? 'up' : 'neutral', txt: taxa >= 35 ? 'acima da meta (35%)' : 'meta: 35%' }, spark: spark(x => x.length ? x.filter(f => f.status === 'Fechada').length / x.length * 100 : 0), cor: C.g },
      { label: 'Tempo médio p/ fechar', valor: tempoMedio + '<small> dias</small>', delta: { cls: tempoMedio <= 18 ? 'up' : 'down', txt: tempoMedio <= 18 ? 'dentro do prazo' : 'atenção ao SLA' }, spark: spark(x => { const f = x.filter(i => i.status === 'Fechada'); return f.length ? f.reduce((s, i) => s + i.diasFechar, 0) / f.length : 0; }), cor: C.a },
      { label: 'Receita realizada', valor: fmtBRLk(receita), delta: { cls: 'neutral', txt: 'ticket médio ' + fmtBRLk(salarioMedio) }, spark: spark(x => x.filter(f => f.status === 'Fechada').reduce((s, f) => s + f.honorario, 0)), cor: C.g }
    ];

    document.getElementById('kpis').innerHTML = tiles.map(t => `
      <div class="kpi">
        <span class="kpi__label">${t.label}</span>
        <div class="kpi__value">${t.valor}</div>
        <span class="kpi__delta ${t.delta.cls}">${t.delta.txt}</span>
        ${sparkline(t.spark, t.cor)}
      </div>`).join('');
  };

  /* ───────────────────────── AGREGAÇÕES ───────────────────────── */
  const mensal = (dados, nMeses) => {
    const out = [];
    for (let i = nMeses - 1; i >= 0; i--) {
      const ref = new Date(HOJE.getFullYear(), HOJE.getMonth() - i, 1);
      const fim = new Date(HOJE.getFullYear(), HOJE.getMonth() - i + 1, 1);
      const itens = dados.filter(f => f.data >= ref && f.data < fim);
      out.push({ label: MES[ref.getMonth()] + (ref.getMonth() === 0 ? '/' + String(ref.getFullYear()).slice(2) : ''), itens });
    }
    return out;
  };
  const contar = (dados, chave) => {
    const m = new Map();
    dados.forEach(f => {
      const vals = Array.isArray(f[chave]) ? f[chave] : [f[chave]];
      vals.forEach(v => m.set(v, (m.get(v) || 0) + 1));
    });
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };

  /* ───────────────────────── GRÁFICO: LINHA (fluxo) ───────────────────────── */
  const renderFluxo = (dados) => {
    const box = document.getElementById('chartFluxo');
    const H = 240, PAD = { t: 16, r: 76, b: 28, l: 34 };
    const { svg, w } = svgRoot(box, H);
    const nM = state.periodo <= 90 ? 3 : state.periodo <= 180 ? 6 : 12;
    const buckets = mensal(dados, nM);
    const serieRec = buckets.map(b => b.itens.length);
    const serieFec = buckets.map(b => b.itens.filter(f => f.status === 'Fechada').length);
    const max = Math.max(...serieRec, 4);
    const yMax = Math.ceil(max / 4) * 4;
    const iw = w - PAD.l - PAD.r, ih = H - PAD.t - PAD.b;
    const X = (i) => PAD.l + (buckets.length === 1 ? iw / 2 : (i / (buckets.length - 1)) * iw);
    const Y = (v) => PAD.t + ih - (v / yMax) * ih;

    // grid + eixo y
    for (let g = 0; g <= 4; g++) {
      const v = (yMax / 4) * g;
      el('line', { x1: PAD.l, x2: w - PAD.r, y1: Y(v), y2: Y(v), class: 'grid-line' }, svg);
      el('text', { x: PAD.l - 8, y: Y(v) + 4, 'text-anchor': 'end', class: 'axis-label' }, svg).textContent = v;
    }
    // eixo x
    buckets.forEach((b, i) => {
      if (buckets.length > 8 && i % 2 !== buckets.length % 2) return;
      el('text', { x: X(i), y: H - 8, 'text-anchor': 'middle', class: 'axis-label' }, svg).textContent = b.label;
    });

    const path = (serie) => serie.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
    // área sob "recebidas"
    const grad = el('linearGradient', { id: 'gradRec', x1: 0, y1: 0, x2: 0, y2: 1 }, el('defs', {}, svg));
    el('stop', { offset: '0', 'stop-color': C.b, 'stop-opacity': '.28' }, grad);
    el('stop', { offset: '1', 'stop-color': C.b, 'stop-opacity': '0' }, grad);
    el('path', { d: path(serieRec) + ` L ${X(buckets.length - 1)} ${Y(0)} L ${X(0)} ${Y(0)} Z`, fill: 'url(#gradRec)' }, svg);
    // linhas (2px) + pontos
    el('path', { d: path(serieRec), fill: 'none', stroke: C.b, 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
    el('path', { d: path(serieFec), fill: 'none', stroke: C.g, 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-dasharray': '1 0' }, svg);
    serieRec.forEach((v, i) => el('circle', { cx: X(i), cy: Y(v), r: 3.5, fill: C.b, stroke: '#0B2540', 'stroke-width': 2 }, svg));
    serieFec.forEach((v, i) => el('circle', { cx: X(i), cy: Y(v), r: 3.5, fill: C.g, stroke: '#0B2540', 'stroke-width': 2 }, svg));
    // rótulos diretos no fim das linhas
    const lx = X(buckets.length - 1) + 10;
    const t1 = el('text', { x: lx, y: Y(serieRec.at(-1)) + 4, class: 'direct-label' }, svg); t1.textContent = 'Recebidas'; t1.style.fill = C.b;
    const t2 = el('text', { x: lx, y: Y(serieFec.at(-1)) + 4, class: 'direct-label' }, svg); t2.textContent = 'Fechadas'; t2.style.fill = C.g;

    // camada de hover: crosshair + tooltip
    const cross = el('line', { y1: PAD.t, y2: PAD.t + ih, stroke: 'rgba(255,255,255,.25)', 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0 }, svg);
    const hover = el('rect', { x: PAD.l, y: PAD.t, width: iw, height: ih, fill: 'transparent' }, svg);
    hover.addEventListener('mousemove', (e) => {
      const rect = svg.getBoundingClientRect();
      const rel = ((e.clientX - rect.left) - PAD.l) / iw;
      const i = Math.max(0, Math.min(buckets.length - 1, Math.round(rel * (buckets.length - 1))));
      cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i)); cross.setAttribute('opacity', 1);
      tipShow(`<strong>${buckets[i].label}</strong>
        <div class="tt-row"><i style="background:${C.b}"></i>Recebidas <b>${serieRec[i]}</b></div>
        <div class="tt-row"><i style="background:${C.g}"></i>Fechadas <b>${serieFec[i]}</b></div>`,
        e.clientX, e.clientY);
    });
    hover.addEventListener('mouseleave', () => { cross.setAttribute('opacity', 0); tipHide(); });

    // legenda HTML (2 séries → legenda sempre presente)
    document.getElementById('legendFluxo').innerHTML =
      `<span class="legend__item"><i class="legend__swatch" style="background:${C.b}"></i>Fichas recebidas</span>
       <span class="legend__item"><i class="legend__swatch" style="background:${C.g}"></i>Vagas fechadas</span>`;
  };

  /* ───────────────────────── GRÁFICO: FUNIL ───────────────────────── */
  const renderFunil = (dados) => {
    const box = document.getElementById('chartFunil');
    const ETAPAS = ['Recebida', 'Alinhamento', 'Triagem & testes', 'Entrevistas', 'Fechada'];
    const IDX = { 'Nova': 0, 'Em alinhamento': 1, 'Em triagem': 2, 'Em entrevistas': 3, 'Fechada': 4, 'Cancelada': 1.5 };
    const counts = ETAPAS.map((_, i) => dados.filter(f => IDX[f.status] >= i).length);
    // sequencial: um matiz (azul) claro→escuro; etapa final = status de sucesso
    const CORES = ['#82B4E6', '#5E9CDC', '#3F84CB', '#2A6DB3', C.g];
    const H = ETAPAS.length * 44 + 8;
    const { svg, w } = svgRoot(box, H);
    const max = counts[0] || 1;
    const LAB = 118, VAL = 64;
    const bw = w - LAB - VAL;

    ETAPAS.forEach((etapa, i) => {
      const y = i * 44 + 6;
      const larg = Math.max((counts[i] / max) * bw, 3);
      el('text', { x: LAB - 10, y: y + 20, 'text-anchor': 'end', class: 'direct-label' }, svg).textContent = etapa;
      const bar = el('rect', { x: LAB, y, width: larg, height: 28, rx: 4, fill: CORES[i], class: 'mark' }, svg);
      const pct = i === 0 ? 100 : Math.round((counts[i] / max) * 100);
      const vt = el('text', { x: LAB + larg + 10, y: y + 20, class: 'direct-label--strong' }, svg);
      vt.textContent = counts[i] + ' · ' + pct + '%';
      bar.addEventListener('mousemove', (e) => tipShow(
        `<strong>${etapa}</strong>${counts[i]} vagas chegaram a esta etapa<br>` +
        (i > 0 ? `Conversão da etapa anterior: <b>${counts[i - 1] ? Math.round(counts[i] / counts[i - 1] * 100) : 0}%</b>` : 'Total de fichas do período'),
        e.clientX, e.clientY));
      bar.addEventListener('mouseleave', tipHide);
    });
  };

  /* ───────────────────────── GRÁFICO: DONUT ───────────────────────── */
  const renderDonut = (boxId, pares, cores, centroLabel) => {
    const box = document.getElementById(boxId);
    box.innerHTML = '';
    const total = pares.reduce((s, p) => s + p[1], 0) || 1;
    const R = 74, TH = 22, CX = 90, CY = 90;
    const svg = el('svg', { viewBox: '0 0 180 180', width: 180, height: 180 });
    box.appendChild(svg);
    let ang = -Math.PI / 2;
    pares.forEach(([nome, val]) => {
      const frac = val / total;
      const a2 = ang + frac * Math.PI * 2;
      // gap de 2px entre segmentos: encurta o arco
      const gap = 2 / R;
      const s = ang + gap / 2, e2 = Math.max(a2 - gap / 2, s + 0.01);
      const large = (e2 - s) > Math.PI ? 1 : 0;
      const p1 = [CX + R * Math.cos(s), CY + R * Math.sin(s)];
      const p2 = [CX + R * Math.cos(e2), CY + R * Math.sin(e2)];
      const arc = el('path', {
        d: `M ${p1[0]} ${p1[1]} A ${R} ${R} 0 ${large} 1 ${p2[0]} ${p2[1]}`,
        fill: 'none', stroke: cores[nome], 'stroke-width': TH, class: 'mark'
      }, svg);
      arc.addEventListener('mousemove', (ev) => tipShow(
        `<strong>${nome}</strong>${val} vagas · <b>${Math.round(frac * 100)}%</b>`, ev.clientX, ev.clientY));
      arc.addEventListener('mouseleave', tipHide);
      ang = a2;
    });
    el('text', { x: CX, y: CY - 2, 'text-anchor': 'middle', class: 'donut-center-value' }, svg).textContent = fmtInt(total);
    el('text', { x: CX, y: CY + 16, 'text-anchor': 'middle', class: 'donut-center-label' }, svg).textContent = centroLabel;

    // lista lateral = legenda + valores (identidade nunca só pela cor)
    const side = document.createElement('div');
    side.className = 'donut-side';
    side.innerHTML = pares.map(([nome, val]) =>
      `<div class="donut-side__row">
        <i class="legend__swatch" style="background:${cores[nome]}"></i>${nome}
        <strong>${val}</strong><small>(${Math.round(val / total * 100)}%)</small>
      </div>`).join('');
    box.appendChild(side);
  };

  /* ───────────────────────── GRÁFICO: BARRAS HORIZONTAIS ───────────────────────── */
  const renderHBar = (boxId, pares, cor, sufixoTip) => {
    const box = document.getElementById(boxId);
    const n = pares.length;
    const ROW = 34, H = n * ROW + 4;
    const { svg, w } = svgRoot(box, H);
    const max = Math.max(...pares.map(p => p[1]), 1);
    const LAB = Math.min(170, w * 0.4), VAL = 40;
    const bw = w - LAB - VAL;
    pares.forEach(([nome, val], i) => {
      const y = i * ROW + 4;
      const larg = Math.max((val / max) * bw, 3);
      const lt = el('text', { x: LAB - 10, y: y + 16, 'text-anchor': 'end', class: 'direct-label' }, svg);
      lt.textContent = nome.length > 24 ? nome.slice(0, 23) + '…' : nome;
      const bar = el('rect', { x: LAB, y, width: larg, height: 20, rx: 4, fill: cor, class: 'mark' }, svg);
      el('text', { x: LAB + larg + 8, y: y + 15, class: 'direct-label--strong' }, svg).textContent = val;
      bar.addEventListener('mousemove', (e) => tipShow(`<strong>${nome}</strong>${val} ${sufixoTip}`, e.clientX, e.clientY));
      bar.addEventListener('mouseleave', tipHide);
    });
  };

  /* ───────────────────────── GRÁFICO: HISTOGRAMA SALARIAL ───────────────────────── */
  const renderSalario = (dados) => {
    const box = document.getElementById('chartSalario');
    const FAIXAS = [[2000, 3000], [3000, 4000], [4000, 5000], [5000, 6500], [6500, 9000]];
    const labels = ['2–3 mil', '3–4 mil', '4–5 mil', '5–6,5 mil', '6,5–9 mil'];
    const counts = FAIXAS.map(([lo, hi]) => dados.filter(f => f.salMedio >= lo && f.salMedio < hi).length);
    const H = 210, PAD = { t: 14, r: 8, b: 26, l: 8 };
    const { svg, w } = svgRoot(box, H);
    const max = Math.max(...counts, 1);
    const iw = w - PAD.l - PAD.r, ih = H - PAD.t - PAD.b;
    const bw = iw / counts.length;
    counts.forEach((v, i) => {
      const bh = Math.max((v / max) * ih, 3);
      const x = PAD.l + i * bw + bw * 0.16;
      const bar = el('rect', { x, y: PAD.t + ih - bh, width: bw * 0.68, height: bh, rx: 4, fill: C.a, class: 'mark' }, svg);
      el('text', { x: PAD.l + i * bw + bw / 2, y: PAD.t + ih - bh - 7, 'text-anchor': 'middle', class: 'direct-label--strong' }, svg).textContent = v || '';
      el('text', { x: PAD.l + i * bw + bw / 2, y: H - 8, 'text-anchor': 'middle', class: 'axis-label' }, svg).textContent = labels[i];
      bar.addEventListener('mousemove', (e) => tipShow(
        `<strong>R$ ${labels[i]}</strong>${v} vagas nesta faixa · ${Math.round(v / (dados.length || 1) * 100)}% do total`, e.clientX, e.clientY));
      bar.addEventListener('mouseleave', tipHide);
    });
  };

  /* ───────────────────────── TABELA ───────────────────────── */
  const renderTabela = (dados) => {
    const tbody = document.querySelector('#tabelaFichas tbody');
    const key = state.sortKey, dir = state.sortDir;
    const val = (f) => key === 'data' ? f.data.getTime() : key === 'salario' ? f.salMedio : key === 'honorario' ? (f.status === 'Fechada' ? f.honorario : 0) : (f[key] || '');
    const ordenados = [...dados].sort((a, b) => {
      const va = val(a), vb = val(b);
      return (typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb), 'pt-BR')) * dir;
    });
    const vis = ordenados.slice(0, state.tableLimit);
    tbody.innerHTML = vis.map(f => {
      const m = STATUS_META[f.status];
      return `<tr>
        <td>${fmtData(f.data)}</td>
        <td><strong>${f.empresa}</strong></td>
        <td>${f.cargo}</td>
        <td>${f.ramo}</td>
        <td class="num">${fmtBRL(f.salMin)}–${fmtBRL(f.salMax).replace('R$ ', '')}</td>
        <td>${f.forma}</td>
        <td><span class="status-chip" style="color:${m.cor};border-color:${m.cor}55;background:${m.cor}14">${f.status}</span></td>
        <td class="num">${f.status === 'Fechada' ? '<strong>' + fmtBRL(f.honorario) + '</strong>' : '<span style="opacity:.4">—</span>'}</td>
      </tr>`;
    }).join('') || '<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--ink-3)">Nenhuma ficha encontrada com os filtros atuais.</td></tr>';
    document.getElementById('tableMeta').textContent = `exibindo ${Math.min(state.tableLimit, ordenados.length)} de ${ordenados.length} fichas`;
    document.getElementById('btnMore').hidden = ordenados.length <= state.tableLimit;
  };

  // ordenação por cabeçalho
  document.querySelectorAll('#tabelaFichas th').forEach(th => {
    th.addEventListener('click', () => {
      const k = th.dataset.sort;
      if (state.sortKey === k) state.sortDir *= -1;
      else { state.sortKey = k; state.sortDir = k === 'data' || k === 'salario' || k === 'honorario' ? -1 : 1; }
      document.querySelectorAll('#tabelaFichas th').forEach(t => t.classList.remove('is-sorted-asc', 'is-sorted-desc'));
      th.classList.add(state.sortDir === 1 ? 'is-sorted-asc' : 'is-sorted-desc');
      renderTabela(filtrar());
    });
  });
  document.getElementById('btnMore').addEventListener('click', () => {
    state.tableLimit += 15;
    renderTabela(filtrar());
  });

  /* ───────────────────────── RENDER GERAL ───────────────────────── */
  const renderTudo = () => {
    const dados = filtrar();
    const anteriores = filtrarAnterior();
    document.getElementById('fCount').innerHTML = `<strong>${fmtInt(dados.length)}</strong> fichas no período`;

    renderKPIs(dados, anteriores);
    renderFluxo(dados);
    renderFunil(dados);

    const statusPares = contar(dados, 'status').sort((a, b) => STATUS_META[a[0]].ordem - STATUS_META[b[0]].ordem);
    renderDonut('chartStatus', statusPares, Object.fromEntries(Object.entries(STATUS_META).map(([k, v]) => [k, v.cor])), 'VAGAS');

    renderHBar('chartRamo', contar(dados, 'ramo'), C.b, 'solicitações');
    renderHBar('chartCargos', contar(dados, 'cargoBase').slice(0, 7), C.g, 'vagas abertas');
    renderHBar('chartSistemas', contar(dados, 'sistemas').slice(0, 8), C.v, 'fichas exigem');
    renderSalario(dados);

    renderDonut('chartForma', contar(dados, 'forma'),
      { '100% Presencial': C.b, 'Híbrido': C.g, '100% Remoto': C.a }, 'VAGAS');
    renderDonut('chartVinculo', contar(dados, 'vinculo'),
      { 'CLT': C.b, 'PJ': C.a }, 'VAGAS');

    renderTabela(dados);
  };

  /* ───────────────────────── DROPDOWN PREMIUM ───────────────────────── */
  const ddAbertos = new Set();
  const fecharDropdowns = (exceto) => {
    ddAbertos.forEach(dd => {
      if (dd.root !== exceto) {
        dd.root.classList.remove('is-open');
        dd.trigger.setAttribute('aria-expanded', 'false');
        ddAbertos.delete(dd);
      }
    });
  };
  document.addEventListener('click', (e) => { if (!e.target.closest('.dd')) fecharDropdowns(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharDropdowns(); });

  const CHECK_SVG = '<svg class="dd__check" viewBox="0 0 14 14" aria-hidden="true"><path d="m2.5 7.5 3 3 6-7"/></svg>';
  const CHEV_SVG = '<svg class="dd__chev" viewBox="0 0 10 6" aria-hidden="true"><path d="m1 1 4 4 4-4"/></svg>';

  const criarDropdown = (elId, rotulo, todosLabel, opcoes, aoMudar) => {
    // opcoes: [{v: valor, dot: cor opcional}]
    const root = document.getElementById(elId);
    root.innerHTML = `
      <span class="dd__label" id="${elId}-label">${rotulo}</span>
      <button type="button" class="dd__trigger" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${elId}-label">
        <span class="dd__value is-placeholder">${todosLabel}</span>${CHEV_SVG}
      </button>
      <ul class="dd__panel" role="listbox" aria-labelledby="${elId}-label"></ul>`;
    const trigger = root.querySelector('.dd__trigger');
    const valueEl = root.querySelector('.dd__value');
    const panel = root.querySelector('.dd__panel');
    const itens = [{ v: '', dot: null }, ...opcoes];
    let atual = '';
    const api = { root, trigger };

    const renderOpcoes = () => {
      panel.innerHTML = itens.map((o, i) =>
        (i === 1 ? '<li class="dd__divider" role="presentation"></li>' : '') +
        `<li class="dd__option${o.v === atual ? ' is-selected' : ''}" role="option"
             aria-selected="${o.v === atual}" data-v="${o.v}" data-i="${i}">
          ${CHECK_SVG}${o.dot ? `<i class="dd__dot" style="background:${o.dot}"></i>` : ''}${o.v || todosLabel}
        </li>`).join('');
    };

    const abrir = () => {
      fecharDropdowns(root);
      root.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      ddAbertos.add(api);
    };
    const fechar = () => {
      root.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      ddAbertos.delete(api);
    };

    const selecionar = (v) => {
      atual = v;
      valueEl.textContent = v || todosLabel;
      valueEl.classList.toggle('is-placeholder', !v);
      renderOpcoes();
      fechar();
      aoMudar(v);
    };

    trigger.addEventListener('click', () => root.classList.contains('is-open') ? fechar() : abrir());
    panel.addEventListener('click', (e) => {
      const opt = e.target.closest('.dd__option');
      if (opt) selecionar(opt.dataset.v);
    });
    // navegação por teclado
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!root.classList.contains('is-open')) abrir();
        const opts = [...panel.querySelectorAll('.dd__option')];
        let idx = opts.findIndex(o => o.classList.contains('is-focus'));
        if (idx === -1) idx = opts.findIndex(o => o.classList.contains('is-selected'));
        idx = Math.max(0, Math.min(opts.length - 1, idx + (e.key === 'ArrowDown' ? 1 : -1)));
        opts.forEach(o => o.classList.remove('is-focus'));
        opts[idx].classList.add('is-focus');
        opts[idx].scrollIntoView({ block: 'nearest' });
      }
      if (e.key === 'Enter' || e.key === ' ') {
        const foco = panel.querySelector('.dd__option.is-focus');
        if (foco && root.classList.contains('is-open')) { e.preventDefault(); selecionar(foco.dataset.v); }
      }
    });

    renderOpcoes();
    api.set = (v) => { atual = v; valueEl.textContent = v || todosLabel; valueEl.classList.toggle('is-placeholder', !v); renderOpcoes(); };
    return api;
  };

  const ddRamo = criarDropdown('ddRamo', 'Ramo', 'Todos',
    RAMOS.map(r => ({ v: r[0] })),
    (v) => { state.ramo = v; state.tableLimit = 10; renderTudo(); });
  const ddStatus = criarDropdown('ddStatus', 'Status', 'Todos',
    Object.entries(STATUS_META).map(([k, m]) => ({ v: k, dot: m.cor })),
    (v) => { state.status = v; state.tableLimit = 10; renderTudo(); });
  const ddForma = criarDropdown('ddForma', 'Forma de trabalho', 'Todas',
    FORMAS.map(f => ({ v: f[0] })),
    (v) => { state.forma = v; state.tableLimit = 10; renderTudo(); });

  /* ───────────────────────── FILTROS: WIRING ───────────────────────── */
  document.querySelectorAll('.chip[data-period]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.periodo = +chip.dataset.period;
      state.tableLimit = 10;
      renderTudo();
    });
  });
  document.getElementById('fBusca').addEventListener('input', (e) => { state.busca = e.target.value.trim().toLowerCase(); state.tableLimit = 10; renderTudo(); });
  document.getElementById('fReset').addEventListener('click', () => {
    Object.assign(state, { periodo: 365, ramo: '', status: '', forma: '', busca: '', tableLimit: 10 });
    ddRamo.set(''); ddStatus.set(''); ddForma.set('');
    document.getElementById('fBusca').value = '';
    document.querySelectorAll('.chip').forEach(c => c.classList.toggle('is-active', c.dataset.period === '365'));
    renderTudo();
  });

  // re-render nos resizes (gráficos são desenhados na largura atual)
  let rz;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(renderTudo, 180); });

  renderTudo();
})();

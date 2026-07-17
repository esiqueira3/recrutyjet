/* ═══════════════════════════════════════════════
   RECRUTYJET — Formulário "Abra sua vaga"
   Wizard 4 etapas · validação · envio WhatsApp/e-mail
   ═══════════════════════════════════════════════ */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5511964937605';
  const EMAIL_TO = 'recrutamento@recrutyjet.com.br';

  const form = document.getElementById('vagaForm');
  const steps = [...form.querySelectorAll('.step[data-step]')].filter((s) => s.dataset.step !== '5');
  const successStep = form.querySelector('[data-step="5"]');
  const progressDone = document.getElementById('progressDone');
  const progressJet = document.getElementById('progressJet');
  const progressItems = [...document.querySelectorAll('.flight-progress__steps li')];
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnSubmit = document.getElementById('btnSubmit');
  const formNav = document.getElementById('formNav');

  let current = 0; // índice da etapa atual (0-based)

  /* ── Progresso visual ── */
  const renderProgress = () => {
    const pct = (current / (steps.length - 1)) * 100;
    progressDone.style.width = pct + '%';
    progressJet.style.left = pct + '%';
    progressItems.forEach((li, i) => {
      li.classList.toggle('is-active', i === current);
      li.classList.toggle('is-done', i < current);
    });
  };

  const showStep = (index) => {
    steps.forEach((s, i) => s.classList.toggle('is-active', i === index));
    successStep.classList.remove('is-active');
    current = index;
    btnPrev.hidden = index === 0;
    btnNext.hidden = index === steps.length - 1;
    btnSubmit.hidden = index !== steps.length - 1;
    renderProgress();
    window.scrollTo({ top: document.querySelector('.flight-progress').offsetTop - 90, behavior: 'smooth' });
  };

  /* ── Validação ── */
  const setError = (field, hasError) => field.classList.toggle('has-error', hasError);

  const validateStep = (stepEl) => {
    let firstError = null;

    // Inputs de texto / e-mail / textarea
    stepEl.querySelectorAll('.field > input[required], .field > textarea[required]').forEach((input) => {
      const field = input.closest('.field');
      const valid = input.type === 'email' ? input.checkValidity() && input.value.trim() !== '' : input.value.trim() !== '';
      setError(field, !valid);
      if (!valid && !firstError) firstError = field;
    });

    // Grupos de radio/checkbox
    stepEl.querySelectorAll('.field[data-required][data-group]').forEach((field) => {
      const checked = field.querySelectorAll('input[type="radio"]:checked, input[type="checkbox"]:checked');
      let valid = checked.length > 0;
      // se marcou "Outro", o texto precisa estar preenchido
      checked.forEach((c) => {
        if (c.value === '__outro__') {
          const otherInput = c.closest('.choice').querySelector('.choice__other-input');
          if (!otherInput.value.trim()) valid = false;
        }
      });
      setError(field, !valid);
      if (!valid && !firstError) firstError = field;
    });

    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = firstError.querySelector('input, textarea');
      if (focusable) focusable.focus({ preventScroll: true });
    }
    return !firstError;
  };

  // Limpa o erro assim que o usuário corrige
  form.addEventListener('input', (e) => {
    const field = e.target.closest('.field');
    if (field && field.classList.contains('has-error')) field.classList.remove('has-error');
  });
  form.addEventListener('change', (e) => {
    const field = e.target.closest('.field');
    if (field && field.classList.contains('has-error')) field.classList.remove('has-error');
    // foca o texto do "Outro" ao selecioná-lo
    if (e.target.value === '__outro__' && e.target.checked) {
      const other = e.target.closest('.choice').querySelector('.choice__other-input');
      if (other) other.focus();
    }
  });
  // Selecionar o "Outro" automaticamente ao digitar no campo de texto
  form.querySelectorAll('.choice__other-input').forEach((input) => {
    input.addEventListener('input', () => {
      const toggle = input.closest('.choice').querySelector('input[type="radio"], input[type="checkbox"]');
      if (toggle && input.value.trim()) toggle.checked = true;
    });
  });

  /* ── Navegação ── */
  btnNext.addEventListener('click', () => {
    if (validateStep(steps[current])) showStep(current + 1);
  });
  btnPrev.addEventListener('click', () => showStep(current - 1));

  /* ── Coleta de respostas ── */
  const getValue = (name) => {
    const el = form.elements[name];
    if (!el) return '';
    return (el.value || '').trim();
  };
  const getChoice = (name) => {
    const checked = form.querySelector(`input[name="${name}"]:checked`);
    if (!checked) return '';
    if (checked.value === '__outro__') {
      const other = checked.closest('.choice').querySelector('.choice__other-input');
      return 'Outro: ' + (other ? other.value.trim() : '');
    }
    return checked.value;
  };
  const getChecks = (name) => {
    return [...form.querySelectorAll(`input[name="${name}"]:checked`)]
      .map((c) => {
        if (c.value === '__outro__') {
          const other = c.closest('.choice').querySelector('.choice__other-input');
          return 'Outro: ' + (other ? other.value.trim() : '');
        }
        return c.value;
      })
      .join(', ');
  };

  const buildBriefing = () => {
    const L = [];
    L.push('✈ NOVA VAGA — RECRUTYJET');
    L.push('Formulário: Prestação de Serviço — Recrutamento & Seleção');
    L.push('');
    L.push('■ 1. EMPRESA');
    L.push('E-mail: ' + getValue('E-mail'));
    L.push('Razão Social e CNPJ: ' + getValue('Razão Social e CNPJ'));
    L.push('Solicitante: ' + getValue('Solicitante'));
    L.push('Responsável pelos processos: ' + getValue('Responsável pelos processos'));
    L.push('Ramo de atividade: ' + getChoice('ramo'));
    L.push('Colaboradores: ' + getChoice('colaboradores'));
    L.push('');
    L.push('■ 2. A VAGA');
    L.push('Cargo: ' + getValue('Cargo'));
    L.push('Salário: ' + getValue('Salário'));
    L.push('Remuneração variável: ' + getValue('Remuneração variável'));
    L.push('Horário de trabalho: ' + getValue('Horário de trabalho'));
    L.push('Forma de trabalho: ' + getChoice('formaTrabalho'));
    L.push('Benefícios: ' + getValue('Benefícios'));
    L.push('');
    L.push('■ 3. PERFIL DO CANDIDATO');
    L.push('Vínculo: ' + getChoice('vinculo'));
    L.push('Idade média: ' + getValue('Idade média'));
    L.push('Sexo/Gênero: ' + getChoice('genero'));
    L.push('Escolaridade/Formação: ' + getValue('Escolaridade e formação'));
    L.push('Sistemas do escritório: ' + getChecks('sistemas'));
    L.push('');
    L.push('■ 4. TERMOS E CIÊNCIA');
    L.push('Forma de pagamento (NF/PIX): ' + getChoice('pagamento'));
    L.push('Política pós-contratação (cláusula 4.1): ' + getChoice('reposicao'));
    L.push('Prazo médio de 10 dias: ' + getChoice('prazo'));
    L.push('Associado Sindcont-SP: ' + getChoice('sindcont'));
    L.push('Taxa de cancelamento (R$ 300): ' + getChoice('taxaCancelamento'));
    L.push('Autoriza contato para alinhamento: ' + getChoice('autorizaContato'));
    L.push('Contrato: ' + getChoice('contrato'));
    return L.join('\n');
  };

  /* ── Envio ── */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(steps[current])) return;

    const briefing = buildBriefing();
    const encoded = encodeURIComponent(briefing);

    document.getElementById('sendWhatsApp').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encoded;
    document.getElementById('sendEmail').href =
      'mailto:' + EMAIL_TO +
      '?subject=' + encodeURIComponent('✈ Nova vaga — ' + (getValue('Cargo') || 'Recrutamento & Seleção') + ' — ' + getValue('Solicitante')) +
      '&body=' + encoded;

    const copyBtn = document.getElementById('copyBriefing');
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(briefing);
        copyBtn.textContent = 'Copiado! ✓';
        copyBtn.classList.add('is-copied');
        setTimeout(() => {
          copyBtn.textContent = 'Copiar briefing';
          copyBtn.classList.remove('is-copied');
        }, 2600);
      } catch {
        // fallback: seleção manual
        const ta = document.createElement('textarea');
        ta.value = briefing;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        copyBtn.textContent = 'Copiado! ✓';
      }
    };

    // mostra tela de sucesso
    steps.forEach((s) => s.classList.remove('is-active'));
    successStep.classList.add('is-active');
    formNav.hidden = true;
    progressDone.style.width = '100%';
    progressJet.style.left = '100%';
    progressItems.forEach((li) => { li.classList.add('is-done'); li.classList.remove('is-active'); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Ano do rodapé ── */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  renderProgress();
})();

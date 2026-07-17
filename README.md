# RecrutyJet — Novo Site Institucional

Site premium, 100% estático (HTML + CSS + JS puro), sem dependências de build.
Basta hospedar a pasta em qualquer servidor (Hostinger, Vercel, Netlify, GitHub Pages…).

## Estrutura

```
index.html         → home: todo o conteúdo e as seções
abra-sua-vaga.html → formulário "Abra sua vaga" (substitui o Google Forms) — wizard em 4 etapas
css/styles.css     → design system completo (cores, tipografia, animações, responsivo)
css/form.css       → estilos exclusivos do formulário
js/main.js         → menu mobile, header dinâmico, reveal ao rolar, contadores animados
js/form.js         → wizard do formulário: validação, progresso e envio
dashboard.html     → DEMO "Torre de Controle": central de gestão das fichas (apartada do site)
css/dashboard.css  → tema escuro premium da central
js/dashboard.js    → dados fictícios (seed fixo), filtros, gráficos SVG e tabela
```

## Torre de Controle (dashboard.html) — demonstração comercial

Página **apartada** (sem nenhum link no site) para apresentar o sistema de gestão:

- **148 fichas fictícias** geradas com seed determinístico — a demo é sempre igual.
- 6 KPIs com tendência (sparkline) e comparação com o período anterior.
- 9 gráficos interativos com tooltip: fluxo mensal, funil de conversão, status,
  ramos, cargos, sistemas contábeis, faixas salariais, forma de trabalho e vínculo.
- Filtros combinaveis: período (90d/6m/12m), ramo, status, forma e busca livre.
- Tabela com ordenação por qualquer coluna e paginação.
- Paleta dos gráficos validada para acessibilidade (daltonismo + contraste)
  sobre o navy da marca; rotulagem direta em todas as séries.
- Marca d'água "Demonstração — dados fictícios" no topo (remover quando plugar
  dados reais; basta trocar o gerador em `js/dashboard.js` por um fetch da API).

## Formulário "Abra sua vaga"

Réplica fiel dos 22 campos do Google Forms original, em 4 etapas
(Empresa → Vaga → Perfil do candidato → Termos). Acessível pelo botão
**"Abra sua vaga"** no card final da home (abre em guia nova).

Como o site é estático (sem servidor), o envio funciona assim: ao concluir,
o briefing completo é montado e o cliente escolhe **enviar via WhatsApp**
(mensagem pré-preenchida para o (11) 96493-7605), **por e-mail** (mailto) ou
**copiar o texto**. Se no futuro quiserem receber direto num banco/planilha,
basta plugar um serviço como Formspree/Getform no `js/form.js` (função de submit).

O link do contrato aponta para o mesmo PDF do Drive usado no Google Forms.

## Identidade visual (mantida do site atual)

| Token | Cor | Uso |
|---|---|---|
| `--green` | `#A7CF48` | Verde Jet — CTAs, destaques, ícones |
| `--blue` | `#00529A` | Azul Recruty — institucional, cards |
| `--navy` | `#061A2E` | Fundos escuros premium |

Todas as cores são variáveis CSS no topo de `css/styles.css`.

## ⚠️ Itens para revisar antes de publicar

1. **Números do hero** (`+500 profissionais`, `98% assertividade`, `15 dias`):
   são ilustrativos — ajuste em `index.html` nos atributos `data-count` para os
   números reais da RecrutyJet.
2. **Depoimentos**: os 3 depoimentos e a citação de candidata são exemplos
   redigidos como placeholder — substitua por depoimentos reais de clientes.
3. **Logos da faixa de confiança**: nomes fictícios (exceto SITCON, visto no site
   atual) — troque pelos logos reais dos clientes.
4. **Links de Instagram/LinkedIn** no rodapé: confirme as URLs dos perfis.
5. **WhatsApp**: já aponta para (11) 96493-7605 com mensagem pré-preenchida.
6. **E-mail**: já aponta para recrutamento@recrutyjet.com.br.

## Rodar localmente

```
python -m http.server 8000
# abrir http://localhost:8000
```

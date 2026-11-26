"use strict";

/* ============================================================
   ISRAEL × PALESTINA — Estratégia, Perguntas e Paz
   Simulação ficcional e educativa: o objetivo é proteger civis,
   reduzir a tensão e chegar a um cessar-fogo negociado.
   ============================================================ */

const LADOS = {
  israel: {
    nome: "Israel", bandeira: "🇮🇱",
    descricao: "Você coordena a defesa do país, a proteção da população e a busca por uma saída negociada.",
    centro: "Tel Aviv",
    regioes: [
      { id: "telaviv", nome: "Tel Aviv", tipo: "Centro governamental", icone: "🏙️", defesa: 30 },
      { id: "jerusalem", nome: "Jerusalém", tipo: "Cidade disputada", icone: "🕊️", defesa: 26 },
      { id: "haifa", nome: "Haifa", tipo: "Porto", icone: "⚓", defesa: 24 },
      { id: "galileia", nome: "Galileia", tipo: "Fronteira norte", icone: "⛰️", defesa: 22 },
      { id: "negev", nome: "Negev", tipo: "Interior", icone: "🏜️", defesa: 22 }
    ]
  },
  palestina: {
    nome: "Palestina", bandeira: "🇵🇸",
    descricao: "Você coordena a defesa das comunidades palestinas, o apoio à população e a busca por uma saída negociada.",
    centro: "Ramala",
    regioes: [
      { id: "ramala", nome: "Ramala", tipo: "Centro administrativo", icone: "🏛️", defesa: 28 },
      { id: "jerusalem", nome: "Jerusalém Oriental", tipo: "Capital reivindicada", icone: "🕊️", defesa: 24 },
      { id: "gaza", nome: "Faixa de Gaza", tipo: "Costa", icone: "🌊", defesa: 24 },
      { id: "jenin", nome: "Jenin", tipo: "Fronteira norte", icone: "⛰️", defesa: 22 },
      { id: "belem", nome: "Belém", tipo: "Cidade cultural", icone: "⛪", defesa: 22 }
    ]
  }
};

const DIFICULDADES = {
  facil: {
    nome: "Mediador", desc: "Mais recursos e tempo para negociar.",
    recursos: 142, apoio: 74, seguranca: 62, estabilidade: 72, diplomacia: 54,
    informacao: 40, protecao: 74, tensao: 24, pressao: 76, ataque: 0.84, turnos: 12
  },
  normal: {
    nome: "Negociador", desc: "O equilíbrio entre firmeza e diálogo.",
    recursos: 116, apoio: 63, seguranca: 53, estabilidade: 63, diplomacia: 45,
    informacao: 32, protecao: 63, tensao: 35, pressao: 90, ataque: 1, turnos: 14
  },
  dificil: {
    nome: "Borda da escalada", desc: "Pouco tempo e um cenário muito tenso.",
    recursos: 96, apoio: 53, seguranca: 45, estabilidade: 53, diplomacia: 35,
    informacao: 24, protecao: 53, tensao: 46, pressao: 100, ataque: 1.15, turnos: 16
  }
};

/* ------------------------------------------------------------
   Banco de perguntas — fatos, geografia, história e cultura.
   Enunciados neutros e com atribuição quando o tema é disputado.
   ------------------------------------------------------------ */
const PERGUNTAS = {
  israel: [
    {
      q: "Em que ano o Estado de Israel foi proclamado?",
      o: ["1917", "1948", "1967", "1988"], c: 1,
      e: "O Estado de Israel foi proclamado em 14 de maio de 1948, ao fim do mandato britânico na Palestina."
    },
    {
      q: "Qual é o nome do parlamento de Israel?",
      o: ["Duma", "Knesset", "Senado", "Assembleia Nacional"], c: 1,
      e: "O parlamento israelense é a Knesset, composta por 120 parlamentares eleitos a cada quatro anos."
    },
    {
      q: "Qual idioma é o principal idioma oficial de Israel?",
      o: ["Hebraico", "Persa", "Árabe", "Turco"], c: 0,
      e: "O hebraico é o idioma oficial principal. O árabe possui reconhecimento especial desde 2018 e é amplamente usado no país."
    },
    {
      q: "Qual cidade é declarada capital de Israel, com status internacional contestado?",
      o: ["Haifa", "Tel Aviv", "Jerusalém", "Eilat"], c: 2,
      e: "Israel declara Jerusalém como sua capital. A maior parte da comunidade internacional não reconhece a soberania israelense sobre Jerusalém Oriental."
    },
    {
      q: "Qual local em Jerusalém é sagrado para o judaísmo?",
      o: ["Muro das Lamentações", "Kaaba", "Templo de Luxor", "Cúpula da Rocha"], c: 0,
      e: "O Muro das Lamentações é um trecho remanescente do muro do Templo de Herodes e é local de oração sagrado para o judaísmo."
    },
    {
      q: "Qual é a moeda oficial de Israel?",
      o: ["Dinar israelense", "Novo shekel", "Libra israelense", "Rial"], c: 1,
      e: "A moeda é o novo shekel israelense (ILS), adotado em 1985 para conter a inflação."
    },
    {
      q: "Qual cidade israelense é chamada de Cidade Branca e é patrimônio da UNESCO?",
      o: ["Tel Aviv", "Nazarete", "Tiberíades", "Beersheba"], c: 0,
      e: "Tel Aviv é conhecida por seu conjunto de arquitetura modernista, o Estilo Internacional, inscrito na lista de patrimônio da UNESCO."
    },
    {
      q: "Qual destes países tem fronteira terrestre com Israel?",
      o: ["Irã", "Egito", "Iraque", "Arábia Saudita"], c: 1,
      e: "Israel faz fronteira terrestre com Egito, Jordânia, Síria e Líbano. Outros limites são marítimos ou objeto de disputa."
    },
    {
      q: "Como se chama o dia semanal de descanso em Israel?",
      o: ["Shabat", "Ramadã", "Sukot", "Purim"], c: 0,
      e: "O Shabat vai do pôr do sol de sexta-feira ao anoitecer de sábado e é o dia semanal de descanso no judaísmo."
    },
    {
      q: "Qual lago de água doce é uma importante fonte hídrica de Israel?",
      o: ["Mar Morto", "Mar Vermelho", "Mar da Galileia", "Mar Mediterrâneo"], c: 2,
      e: "O Mar da Galileia, também chamado Lago de Tiberíades, é o maior lago de água doce do país e uma reserva hídrica estratégica."
    },
    {
      q: "Qual companhia aérea é a transportadora nacional de Israel?",
      o: ["El Al", "Emirates", "Royal Jordanian", "Turkish Airlines"], c: 0,
      e: "A El Al é a companhia aérea nacional de Israel, fundada em 1948."
    },
    {
      q: "No debate israelense, o que são assentamentos?",
      o: ["Campos de refugiados", "Comunidades israelenses em territórios ocupados", "Bases de manutenção de paz", "Reservas naturais no Negev"], c: 1,
      e: "Assentamentos são comunidades israelenses estabelecidas em territórios ocupados desde 1967. A maioria da comunidade internacional os considera incompatíveis com o direito internacional."
    }
  ],
  palestina: [
    {
      q: "Quais são os dois principais territórios palestinos?",
      o: ["Golã e Sinai", "Jerusalém e Haifa", "Faixa de Gaza e Cisjordânia", "Negev e Galileia"], c: 2,
      e: "Os territórios palestinos são a Faixa de Gaza, na costa mediterrânea, e a Cisjordânia, a oeste do rio Jordão."
    },
    {
      q: "Qual cidade é reivindicada como capital pelo Estado da Palestina?",
      o: ["Ramala", "Jerusalém Oriental", "Gaza", "Nablus"], c: 1,
      e: "A Declaração de Independência palestina de 1988 reivindica Jerusalém como capital. Ramala funciona, na prática, como centro administrativo da Autoridade Palestina."
    },
    {
      q: "Qual idioma é oficial nos territórios palestinos?",
      o: ["Árabe", "Hebraico", "Inglês", "Turco"], c: 0,
      e: "O árabe é o idioma oficial nos territórios palestinos; o hebraico é aprendido por muitos palestinos por causa do contato cotidiano e do trabalho."
    },
    {
      q: "Em que ano foi proclamada a Declaração de Independência da Palestina?",
      o: ["1948", "1967", "1993", "1988"], c: 3,
      e: "A Declaração de Independência palestina foi proclamada em Argel, em 15 de novembro de 1988."
    },
    {
      q: "O que significa a palavra Intifada?",
      o: ["Levante ou revolta", "Negociação", "Corredor humanitário", "Colheita"], c: 0,
      e: "Intifada significa levante ou revolta em árabe. O termo é usado para as revoltas palestinas de 1987–1993 e de 2000–2005."
    },
    {
      q: "Qual organização é reconhecida pela ONU como representante do povo palestino?",
      o: ["A OLP", "O Hamas", "A Liga Árabe", "O Fatah isoladamente"], c: 0,
      e: "A Organização para a Libertação da Palestina (OLP) é reconhecida pelas Nações Unidas como representante do povo palestino."
    },
    {
      q: "O que foram os Acordos de Oslo?",
      o: ["Uma conferência de 1947", "Acordos de paz de 1993–1995 entre OLP e Israel", "Um tratado de água de 1967", "Um cessar-fogo de 2008"], c: 1,
      e: "Os Acordos de Oslo (1993–1995) criaram a Autoridade Palestina e definiram uma agenda de negociações sobre os temas de status final."
    },
    {
      q: "Qual cidade palestina é associada ao nascimento de Jesus e tem patrimônio da UNESCO?",
      o: ["Belém", "Jericó", "Gaza", "Nablus"], c: 0,
      e: "Belém, na Cisjordânia, é associada ao nascimento de Jesus. A Igreja da Natividade integra a lista de patrimônio mundial da UNESCO."
    },
    {
      q: "Qual rio dá nome à Cisjordânia?",
      o: ["Nilo", "Eufrates", "Jordão", "Tigre"], c: 2,
      e: "A Cisjordânia é o território localizado a oeste do rio Jordão."
    },
    {
      q: "Qual grupo administra a Faixa de Gaza desde 2007?",
      o: ["Hamas", "Fatah", "OLP", "Jihad Islâmica"], c: 0,
      e: "Desde 2007, o Hamas administra a Faixa de Gaza, enquanto a Autoridade Palestina atua principalmente na Cisjordânia."
    },
    {
      q: "Como se chama o órgão legislativo da Autoridade Palestina?",
      o: ["Knesset", "Conselho Legislativo Palestino", "Majlis al-Shura", "Senado"], c: 1,
      e: "O Conselho Legislativo Palestino é o órgão legislativo da Autoridade Palestina."
    },
    {
      q: "Quais são as cores da bandeira palestina?",
      o: ["Azul, branco e vermelho", "Verde, branco e amarelo", "Vermelho e preto", "Preto, branco, verde e triângulo vermelho"], c: 3,
      e: "A bandeira palestina reúne as cores pan-árabes — preto, branco e verde — com um triângulo vermelho no lado da haste."
    }
  ]
};

const NOMES = {
  recursos: "Recursos", apoio: "Apoio popular", seguranca: "Segurança",
  estabilidade: "Estabilidade", diplomacia: "Diplomacia", informacao: "Informação",
  protecao: "Proteção de civis", tensao: "Tensão regional"
};

const CORES = {
  recursos: "#fbbf24", apoio: "#4bd6e8", seguranca: "#93c5fd",
  estabilidade: "#4ade80", diplomacia: "#a78bfa", informacao: "#f0abfc",
  protecao: "#2dd4bf", tensao: "#ef4444"
};

/* Ações comuns: não exigem pergunta. */
const ACOES = [
  {
    id: "recursos", icone: "🧾", nome: "Arrecadação emergencial",
    desc: "Imposto temporário para sustentar defesa, abastecimento e serviços básicos.",
    efeitos: { recursos: 24, apoio: -6, estabilidade: -3 },
    texto: "A arrecadação emergencial foi aprovada. Os serviços essenciais continuam funcionando, mas o clima nas ruas piorou."
  },
  {
    id: "defesacivil", icone: "🛡️", nome: "Defesa civil",
    desc: "Abrigos, rotas de evacuação e estoques médicos nas regiões urbanas.",
    efeitos: { recursos: -8, seguranca: 9, protecao: 5 },
    texto: "Abrigos foram sinalizados e equipes médicas receberam novos estoques."
  },
  {
    id: "reforcar", icone: "🧱", nome: "Reforçar região",
    desc: "Melhorar as defesas da região selecionada no mapa.",
    req: () => { const r = regiaoSel(); return !!r && !r.perdida; },
    reqTxt: "Selecione uma região que ainda esteja sob seu controle",
    efeitos: { recursos: -10, defesa: 16, seguranca: 2 },
    texto: "Barreiras, observatórios e equipes de resposta foram reforçados na região escolhida."
  },
  {
    id: "dialogo", icone: "🎤", nome: "Diálogo com a população",
    desc: "Reuniões abertas e canais de escuta com moradores e lideranças locais.",
    efeitos: { apoio: 10, estabilidade: 4 },
    texto: "As reuniões públicas ajudaram a reduzir rumores e a restaurar alguma confiança."
  },
  {
    id: "reconstruir", icone: "🏚️", nome: "Reconstrução emergencial",
    desc: "Reparar moradias e infraestrutura danificada.",
    efeitos: { recursos: -12, estabilidade: 9, protecao: 7 },
    texto: "Equipes de reconstrução voltaram a trabalhar em três bairros."
  },
  {
    id: "mediação", icone: "☎️", nome: "Contato diplomático",
    desc: "Abrir um canal com mediadores internacionais.",
    efeitos: { diplomacia: 8, tensao: -5 },
    texto: "Um canal direto com mediadores foi aberto. A conversa ainda é difícil, mas existe."
  }
];

/* Poderes: cada ativação exige acertar uma pergunta sobre o lado escolhido. */
const PODERES = [
  {
    id: "escudo", icone: "🛡️", nome: "Escudo de Proteção Civil", custo: 10,
    desc: "Protege civis e reforça a região selecionada.",
    efeitos: { protecao: 14, estabilidade: 6, defesa: 8 },
    texto: "O escudo de proteção civil foi ativado: abrigos, escoltas e pontos de atendimento entraram em operação."
  },
  {
    id: "reconhecimento", icone: "🕵️", nome: "Reconhecimento de Campo", custo: 8,
    desc: "Revela melhor a direção da pressão adversária.",
    efeitos: { informacao: 18, seguranca: 6 },
    texto: "Observadores e sensores confirmaram a direção dos movimentos adversários."
  },
  {
    id: "mediacao", icone: "🤝", nome: "Mediação Internacional", custo: 12,
    desc: "Traz mediadores para perto da linha de frente.",
    efeitos: { diplomacia: 16, tensao: -12, pressao: -8 },
    texto: "Mediadores internacionais chegaram à região e passaram a acompanhar a linha de frente.",
    special: s => { s.mediador = true; return {}; }
  },
  {
    id: "corredor", icone: "🚑", nome: "Corredor Humanitário", custo: 14,
    desc: "Garante passagem segura para ajuda e feridos.",
    efeitos: { protecao: 18, estabilidade: 8, tensao: -8 },
    texto: "O corredor humanitário começou a operar sob monitoramento internacional."
  },
  {
    id: "contraintel", icone: "📡", nome: "Contrainteligência", custo: 9,
    desc: "Bloqueia vazamentos e desinformação.",
    efeitos: { informacao: 10, estabilidade: 7, seguranca: 4 },
    texto: "A rede de desinformação foi desarticulada e os canais oficiais voltaram a ser a fonte principal."
  },
  {
    id: "reconstrucao", icone: "🏗️", nome: "Reconstrução Cooperativa", custo: 13,
    desc: "Obra pública com participação de ambos os lados.",
    efeitos: { estabilidade: 12, apoio: 8, protecao: 6 },
    texto: "Um projeto de reconstrução conjunta começou a mudar a rotina de duas comunidades."
  },
  {
    id: "direito", icone: "⚖️", nome: "Apelo ao Direito Internacional", custo: 10,
    desc: "Leva o caso a instâncias multilaterais.",
    efeitos: { diplomacia: 10, pressao: -10, tensao: -5 },
    texto: "O apelo foi ouvido em organismos internacionais e reduziu a margem de ação da pressão adversária."
  },
  {
    id: "cessar", icone: "🕊️", nome: "Cessar-fogo Humanitário", custo: 16,
    desc: "Propõe a parada das hostilidades com garantias e monitoramento.",
    req: s => s.diplomacia >= 55 && s.protecao >= 45,
    reqTxt: "Exige Diplomacia 55+ e Proteção de civis 45+",
    efeitos: { tensao: -6, pressao: -5 },
    texto: "A proposta de cessar-fogo foi apresentada com garantias de monitoramento.",
    special: s => {
      const chance = Math.max(15, Math.min(92,
        25 + (s.diplomacia - 55) * 1.2 + (s.protecao - 45) * 0.7 + (100 - s.pressao) * 0.25
      ));
      if (Math.random() * 100 < chance) {
        return {
          vitoria: {
            tipo: "vitoria", titulo: "Cessar-fogo humanitário",
            texto: "Depois de semanas de mediação, as partes aceitaram suspender as hostilidades com monitoramento internacional, troca de feridos e corredores permanentes de ajuda.\n\nNão é uma solução definitiva, nem apaga a dor acumulada. Mas o silêncio das armas deu espaço para que famílias voltassem a se encontrar e para que a reconstrução começasse."
          },
          texto: "O cessar-fogo foi aceito! O monitoramento internacional entra em vigor nas próximas horas."
        };
      }
      return { texto: "A proposta ainda não reuniu garantias suficientes. A mediação continua." };
    }
  }
];

const EVENTOS = [
  {
    id: "rumores", quando: s => s.tensao >= 55,
    titulo: "Rumores na fronteira",
    texto: "Vídeos antigos voltaram a circular como se fossem novos. A confiança cai mais rápido que as notícias.",
    efeitos: { tensao: 5, estabilidade: -4 }
  },
  {
    id: "confianca", quando: s => s.apoio < 35,
    titulo: "Desconfiança crescente",
    texto: "Lideranças locais questionam a condução da crise e pedem transparência sobre as decisões.",
    efeitos: { apoio: -4, estabilidade: -4 }
  },
  {
    id: "escassez", quando: s => s.recursos < 30,
    titulo: "Escassez de suprimentos",
    texto: "Faltam medicamentos e peças para os veículos de emergência. O orçamento apertou.",
    efeitos: { recursos: -6, protecao: -4 }
  },
  {
    id: "mediadores", quando: s => s.diplomacia >= 62,
    titulo: "Bons ofícios",
    texto: "Dois países ofereceram mediação e enviaram observadores para acompanhar a situação.",
    efeitos: { tensao: -7, pressao: -5 }
  },
  {
    id: "dados", quando: s => s.informacao >= 62,
    titulo: "Informação cruzada",
    texto: "Dados de diferentes fontes coincidiram. A pressão adversária perdeu margem de manobra.",
    efeitos: { pressao: -5, seguranca: 3 }
  },
  {
    id: "cidade", quando: () => S.regioes.some(r => r.perdida),
    titulo: "Comunidade isolada",
    texto: "Uma das regiões sob pressão ficou sem acesso garantido a água e medicamentos.",
    efeitos: { protecao: -6, estabilidade: -5 }
  },
  {
    id: "cultura", quando: () => Math.random() < 0.5,
    titulo: "Iniciativa cultural",
    texto: "Escolas de ambos os lados trocaram mensagens de paz. O gesto ganhou manchetes locais.",
    efeitos: { apoio: 4, diplomacia: 3 }
  },
  {
    id: "padrao", quando: () => true,
    titulo: "Dia de contagem",
    texto: "Nenhum incidente grave foi registrado nas últimas 24 horas. As equipes seguem em prontidão.",
    efeitos: { estabilidade: 2 }
  }
];

/* ------------------------------------------------------------
   Estado e utilidades
   ------------------------------------------------------------ */
let S = null;
let etapa = "intro"; // intro | jogo | quiz | relatorio | final
let abaAtual = "acoes";
let ladoEscolhido = "israel";
let difEscolhida = "normal";
let nomeDigitado = "";
let quiz = null;
let relatorio = null;
let intento = null;

const el = id => document.getElementById(id);
const clamp = n => Math.max(0, Math.min(100, Math.round(n)));
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const regiaoPorId = id => S.regioes.find(r => r.id === id);
const regiaoSel = () => regiaoPorId(S.selecionada);

function mudar(chave, valor) {
  if (!valor) return;
  if (chave === "recursos") { S.recursos = Math.max(-60, Math.min(400, S.recursos + valor)); return; }
  if (chave === "pressao") { S.pressao = clamp(S.pressao + valor); return; }
  if (chave in S && typeof S[chave] === "number") S[chave] = clamp(S[chave] + valor);
}

function aplicarEfeitos(efeitos, fator = 1) {
  for (const [chave, valorBruto] of Object.entries(efeitos || {})) {
    const valor = Math.round(valorBruto * fator);
    if (chave === "defesa") {
      const r = regiaoSel();
      if (r && !r.perdida) r.defesa = Math.max(0, Math.min(90, r.defesa + valor));
    } else if (chave === "defesaTodos") {
      S.regioes.forEach(r => { if (!r.perdida) r.defesa = Math.max(0, Math.min(90, r.defesa + valor)); });
    } else {
      mudar(chave, valor);
    }
  }
}

function custoDe(item) { return item.custo || 0; }

function snapshot() {
  const o = { pressao: S.pressao };
  for (const chave of Object.keys(NOMES)) o[chave] = S[chave];
  S.regioes.forEach(r => { o["def_" + r.id] = r.defesa; });
  return o;
}

function diferenca(antes) {
  const out = [];
  for (const [chave, nome] of Object.entries(NOMES)) {
    const d = S[chave] - antes[chave];
    if (d) out.push({ nome, delta: Math.round(d) });
  }
  const dp = S.pressao - antes.pressao;
  if (dp) out.push({ nome: "Pressão adversária", delta: Math.round(dp) });
  S.regioes.forEach(r => {
    const d = r.defesa - antes["def_" + r.id];
    if (d) out.push({ nome: "Defesa: " + r.nome, delta: Math.round(d) });
  });
  return out;
}

function toast(mensagem, deltas, ruim) {
  const caixa = el("toasts");
  if (!caixa) return;
  const chips = deltas?.length
    ? `<div class="toast-deltas">${deltas.map(d =>
        `<span class="delta ${d.delta > 0 ? "pos" : "neg"}">${esc(d.nome)} ${d.delta > 0 ? "+" : ""}${d.delta}</span>`
      ).join("")}</div>`
    : "";
  const div = document.createElement("div");
  div.className = "toast" + (ruim ? " ruim" : "");
  div.innerHTML = mensagem + chips;
  caixa.appendChild(div);
  setTimeout(() => div.remove(), 4200);
}

function registrar(texto) {
  S.log.unshift({ dia: S.turno, texto });
  if (S.log.length > 60) S.log.pop();
}

/* ------------------------------------------------------------
   Fluxo
   ------------------------------------------------------------ */
function novoJogo(lado) {
  const d = DIFICULDADES[difEscolhida];
  S = {
    nome: (nomeDigitado || "Presidente").slice(0, 28), lado, dificuldade: difEscolhida,
    maxTurnos: d.turnos, turno: 1, pontos: 2,
    recursos: d.recursos, apoio: d.apoio, seguranca: d.seguranca, estabilidade: d.estabilidade,
    diplomacia: d.diplomacia, informacao: d.informacao, protecao: d.protecao,
    tensao: d.tensao, pressao: d.pressao, mediador: false,
    selecionada: LADOS[lado].regioes[0].id,
    regioes: LADOS[lado].regioes.map(r => ({ ...r, perdida: false })),
    perguntasUsadas: [], log: [], final: null, ultimoEvento: null
  };
  registrar(`Você assumiu a coordenação em ${LADOS[lado].nome}. ${S.maxTurnos} dias para proteger a população e buscar um cessar-fogo.`);
  iniciarTurno();
}

function proximaPergunta() {
  const banco = PERGUNTAS[S.lado];
  if (S.perguntasUsadas.length >= banco.length) S.perguntasUsadas = [];
  const livres = banco.map((_, i) => i).filter(i => !S.perguntasUsadas.includes(i));
  const idx = livres[Math.floor(Math.random() * livres.length)];
  S.perguntasUsadas.push(idx);
  return banco[idx];
}

function escolherPeso(itens, pesos) {
  const total = pesos.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < itens.length; i++) {
    r -= pesos[i];
    if (r <= 0) return itens[i];
  }
  return itens[itens.length - 1];
}

function gerarIntento() {
  const ativos = S.regioes.filter(r => !r.perdida);
  const pesos = ativos.map(r =>
    (r.id === S.selecionada ? 0.6 : 1) + (r.defesa < 25 ? 1.5 : 0) + (r.id === "jerusalem" ? 1 : 0)
  );
  const alvo = escolherPeso(ativos, pesos);
  const d = DIFICULDADES[S.dificuldade];
  const forca = Math.round(
    (14 + S.turno * 1.5 + rnd(0, 6)) *
    d.ataque *
    (0.7 + S.pressao / 250) *
    (S.mediador ? 0.86 : 1)
  );
  return { alvo: alvo.id, forca };
}

function iniciarTurno() {
  S.pontos = 2;
  aplicarEfeitos({ defesaTodos: 2 });
  intento = gerarIntento();
  relatorio = null;
  quiz = null;
  etapa = "jogo";
  render();
}

function descricaoIntento() {
  const regiao = regiaoPorId(intento.alvo);
  if (S.informacao >= 65) {
    return `<strong>Movimento identificado</strong><p>A pressão adversária deve se concentrar em <b>${esc(regiao.nome)}</b>, com força estimada em <b>${intento.forca}</b>. A defesa local soma <b>${regiao.defesa}</b>.</p><span class="janela mono">FONTE CONFIÁVEL</span>`;
  }
  if (S.informacao >= 35) {
    return `<strong>Setor provável</strong><p>Os sinais apontam para <b>${esc(regiao.nome)}</b>, com força aproximada entre ${Math.max(0, intento.forca - 6)} e ${intento.forca + 6}.</p><span class="janela mono">CONFIANÇA MÉDIA</span>`;
  }
  return `<strong>Sinais na fronteira</strong><p>Há movimentação, mas o alvo ainda é incerto. Reforce as posições e amplie a informação.</p><span class="janela mono">DADOS INSUFICIENTES</span>`;
}

function executarAcao(id) {
  if (etapa !== "jogo") return;
  const a = ACOES.find(x => x.id === id);
  if (!a) return;
  if (S.pontos <= 0) { toast("<b>Sem ações disponíveis.</b> Encerre o dia.", null, true); return; }
  if (a.req && !a.req(S)) { toast(`<b>${esc(a.nome)}:</b> ${esc(a.reqTxt || "Requisito não atendido")}`, null, true); return; }
  if (custoDe(a) > S.recursos) { toast("<b>Recursos insuficientes.</b> Escolha outra ação.", null, true); return; }

  const antes = snapshot();
  aplicarEfeitos(a.efeitos);
  S.pontos--;
  registrar(`${a.nome} — ${a.texto}`);
  const deltas = diferenca(antes);
  render();
  toast(`<b>${esc(a.nome)}</b><br>${esc(a.texto)}`, deltas);
}

function abrirQuiz(id) {
  if (etapa !== "jogo") return;
  const p = PODERES.find(x => x.id === id);
  if (!p) return;
  if (S.pontos <= 0) { toast("<b>Sem ações disponíveis.</b> Encerre o dia.", null, true); return; }
  if (p.req && !p.req(S)) { toast(`<b>${esc(p.nome)}:</b> ${esc(p.reqTxt || "Requisito não atendido")}`, null, true); return; }
  if (custoDe(p) > S.recursos) { toast("<b>Recursos insuficientes.</b>", null, true); return; }
  quiz = { poder: p, pergunta: proximaPergunta(), escolha: -1, acertou: null };
  etapa = "quiz";
  render();
}

function responderQuiz(i) {
  if (etapa !== "quiz" || !quiz || quiz.escolha !== -1) return;
  quiz.escolha = i;
  quiz.acertou = i === quiz.pergunta.c;
  render();
}

function confirmarQuiz() {
  if (etapa !== "quiz" || !quiz || quiz.escolha === -1) return;
  const p = quiz.poder;
  const acertou = quiz.acertou;
  const antes = snapshot();

  aplicarEfeitos(p.efeitos, acertou ? 1 : 0.5);
  if (!acertou) mudar("tensao", 2);
  let vitoria = null;
  let texto = p.texto;
  if (p.special) {
    const r = p.special(S) || {};
    if (r.texto) texto = r.texto;
    vitoria = r.vitoria || null;
  }
  S.pontos--;
  registrar(`${p.nome} — pergunta ${acertou ? "correta" : "incorreta"}: ${texto}`);
  const deltas = diferenca(antes);
  quiz = null;
  etapa = "jogo";
  render();
  toast(`<b>${esc(p.nome)}</b><br>${esc(texto)}`, deltas);
  if (vitoria) finalizar(vitoria);
}

function checarDerrota() {
  const centro = LADOS[S.lado].regioes[0].id;
  if (regiaoPorId(centro).perdida || S.regioes.every(r => r.perdida)) {
    return {
      tipo: "derrota", titulo: "Centro governamental isolado",
      texto: "A ligação com o centro administrativo foi perdida e a coordenação da resposta se desintegrou.\n\nSem comunicação entre as regiões, cada comunidade passou a agir por conta própria e a proteção de civis deixou de ser garantida de forma organizada."
    };
  }
  if (S.tensao >= 100) {
    return {
      tipo: "derrota", titulo: "Escalada fora de controle",
      texto: "A tensão regional atingiu o limite e a lógica da retaliação tomou o lugar da negociação.\n\nO cessar-fogo ficou fora de alcance, e a população civil pagou o preço de uma crise que ninguém mais conseguiu conter."
    };
  }
  if (S.apoio <= 0) {
    return {
      tipo: "derrota", titulo: "Mandato esgotado",
      texto: "A população deixou de confiar na condução da crise. Sem legitimidade, novas medidas de proteção deixaram de ser aceitas.\n\nVocê não foi removido por um voto, mas pela ausência de autoridade para agir."
    };
  }
  if (S.estabilidade <= 0) {
    return {
      tipo: "derrota", titulo: "Colapso institucional",
      texto: "A estrutura administrativa se fragmentou antes que a mediação avançasse. Serviços pararam, canais fecharam e a desinformação ocupou o espaço deixado pelo Estado."
    };
  }
  if (S.recursos < -50) {
    return {
      tipo: "derrota", titulo: "Sem recursos para proteger",
      texto: "Os cofres secaram. Não havia mais como manter abrigos, transporte, água e atendimento médico.\n\nA crise terminou por falta de capacidade material antes de terminar nas armas."
    };
  }
  return null;
}

function resolverTurno() {
  if (etapa !== "jogo") return;
  const antes = snapshot();
  const partes = [];

  let alvo = regiaoPorId(intento.alvo);
  if (!alvo || alvo.perdida) {
    intento.alvo = S.regioes.find(r => !r.perdida)?.id;
    alvo = regiaoPorId(intento.alvo);
  }

  if (alvo && !alvo.perdida) {
    if (alvo.defesa >= intento.forca) {
      alvo.defesa = Math.max(0, alvo.defesa - Math.round(intento.forca * 0.45));
      mudar("seguranca", -3); mudar("pressao", -3); mudar("tensao", 3);
      partes.push(`A pressão sobre ${alvo.nome} foi contida. As equipes locais resistiram, mas o desgaste apareceu.`);
    } else {
      alvo.perdida = true; alvo.defesa = 0;
      mudar("protecao", -12); mudar("estabilidade", -10);
      mudar("apoio", -6); mudar("tensao", 12); mudar("seguranca", -8);
      partes.push(`${alvo.nome} ficou isolada! O acesso humanitário foi interrompido e o impacto político foi imediato.`);
    }
  }

  const candidatos = EVENTOS.filter(e => e.id !== S.ultimoEvento && e.quando(S));
  const ev = candidatos.length
    ? candidatos[Math.floor(Math.random() * candidatos.length)]
    : EVENTOS[EVENTOS.length - 1];
  aplicarEfeitos(ev.efeitos);
  S.ultimoEvento = ev.id;
  partes.push(`${ev.titulo}. ${ev.texto}`);

  mudar("tensao", S.mediador ? 1 : 3);
  mudar("recursos", -2);
  mudar("pressao", -1);
  registrar(`Dia ${S.turno}: ${partes.join(" ")}`);
  S.turno++;

  const derrota = checarDerrota();
  if (derrota) { finalizar(derrota); return; }

  if (S.turno > S.maxTurnos) {
    const ativas = S.regioes.filter(r => !r.perdida).length;
    if (ativas >= 3 && S.protecao >= 40 && S.tensao < 70) {
      let titulo = "Cessar-fogo negociado";
      let texto = "O prazo terminou sem uma nova escalada. Mediações persistentes, corredores humanitários e pressão internacional permitiram suspender as hostilidades.\n\nA paz ainda é frágil, mas as ruas voltaram a ter rotina e as famílias voltaram a se encontrar.";
      if (S.diplomacia >= 60) {
        titulo = "Ponte entre dois povos";
        texto = "Sua aposta em alianças internacionais e canais diretos transformou o impasse em negociação. Observadores passaram a acompanhar a fronteira e o discurso público mudou de tom.\n\nVocê não apagou a dor acumulada. Mas construiu a primeira ponte que resistiu ao tempo.";
      } else if (S.protecao >= 70) {
        titulo = "Escudo da população";
        texto = "Mesmo sem grandes avanços diplomáticos, a proteção de civis se manteve como prioridade. Abrigos, hospitais e corredores funcionaram até o fim.\n\nQuando a poeira baixou, a população reconheceu quem ficou ao seu lado.";
      }
      finalizar({ tipo: "vitoria", titulo, texto });
    } else {
      finalizar({
        tipo: "derrota", titulo: "Impasse sem acordo",
        texto: "O prazo da crise terminou e não havia base para um cessar-fogo. Territórios isolados, tensão alta e proteção insuficiente desenharam um balanço amargo.\n\nNinguém venceu. A população civil, mais uma vez, ficou com a conta."
      });
    }
    return;
  }

  relatorio = {
    titulo: `Fim do dia ${S.turno - 1}`,
    texto: partes.join("\n\n"),
    deltas: diferenca(antes),
    proximo: S.turno
  };
  etapa = "relatorio";
  render();
}

function continuar() {
  if (etapa !== "relatorio") return;
  iniciarTurno();
}

function finalizar(f) {
  S.final = f;
  etapa = "final";
  render();
}

/* ------------------------------------------------------------
   Renderização
   ------------------------------------------------------------ */
function render() {
  const app = el("app");
  if (!app) return;
  if (etapa === "intro") { app.innerHTML = htmlIntro(); return; }
  if (etapa === "quiz") { app.innerHTML = htmlQuiz(); return; }
  if (etapa === "final") { app.innerHTML = htmlFinal(); return; }
  const partes = [htmlTopo(), htmlStats(), htmlIntencao()];
  partes.push(etapa === "relatorio" ? htmlRelatorio() : htmlJogo());
  partes.push(htmlDiario());
  app.innerHTML = partes.join("");
}

function htmlIntro() {
  const lados = Object.entries(LADOS).map(([ch, l]) =>
    `<button class="lado ${ch === ladoEscolhido ? "ativo" : ""}" data-act="lado" data-val="${ch}">
       <div class="bandeira">${l.bandeira}</div><strong>${l.nome}</strong><small>${l.descricao}</small>
     </button>`
  ).join("");
  const difs = Object.entries(DIFICULDADES).map(([ch, d]) =>
    `<button class="dif ${ch === difEscolhida ? "ativo" : ""}" data-act="dif" data-val="${ch}">
       <strong>${d.nome}</strong><small>${d.desc}</small>
     </button>`
  ).join("");

  return `<div class="tela-cheia"><div class="cartao-intro">
    <span class="selo"><i class="ponto"></i> Simulação educativa · objetivo: proteger civis</span>
    <h1>ISRAEL × <em>PALESTINA</em></h1>
    <p class="subtitulo">Escolha um lado, aprenda sobre ele respondendo perguntas e use esse conhecimento para ativar poderes de proteção, mediação e defesa. A vitória é um cessar-fogo com a população a salvo.</p>
    <div class="aviso-neutral"><b>Nota:</b> jogo ficcional e neutro. Não representa uma posição política, não retrata baixas reais e não substitui o estudo histórico. Fatos disputados são apresentados com a devida atribuição.</div>
    <div class="campo"><label for="nome">Seu nome (opcional)</label>
      <input type="text" id="nome" maxlength="28" placeholder="Ex.: Ana Ribeiro" autocomplete="off" value="${esc(nomeDigitado)}"></div>
    <div class="lados">${lados}</div>
    <div class="campo"><label>Dificuldade</label><div class="difs">${difs}</div></div>
    <ul class="regras">
      <li><b>2 ações</b> por dia. Clique nas regiões do mapa.</li>
      <li><b>Poderes</b> exigem responder uma pergunta.</li>
      <li>Acerto = efeito cheio; erro = metade do efeito.</li>
      <li>Teclas <b>1–9</b> agem; <b>Enter</b> encerra o dia.</li>
    </ul>
    <button class="btn btn-primary btn-full" data-act="start">Assumir a coordenação →</button>
    <span class="dica-final">HTML + CSS + JavaScript · sem dependências</span>
  </div></div>`;
}

function htmlTopo() {
  const d = DIFICULDADES[S.dificuldade];
  const l = LADOS[S.lado];
  const pips = [0, 1].map(i => `<i class="pip ${i < S.pontos ? "cheio" : ""}"></i>`).join("");
  return `<div class="topbar">
    <div class="marca">
      <div class="brasao">${l.bandeira}</div>
      <div><h2>${l.nome} · Sala de situação</h2><small>Coordenação: ${esc(S.nome)} ${S.mediador ? "· mediação ativa" : ""}</small></div>
    </div>
    <div class="top-info">
      <span class="info-pill">DIA <b>${S.turno}</b> / ${S.maxTurnos}</span>
      <span class="info-pill">${esc(d.nome)}</span>
      <span class="info-pill">Perguntas respondidas: <b>${S.perguntasUsadas.length}</b></span>
      <div class="pontos"><span>Ações</span>${pips}</div>
    </div>
  </div>`;
}

function htmlStats() {
  const cards = Object.entries(NOMES).map(([chave, nome]) => {
    const valor = S[chave];
    const max = chave === "recursos" ? 200 : 100;
    const perigo = chave === "tensao" ? valor >= 70 :
      (chave === "recursos" ? valor <= 15 : valor <= 20);
    return `<div class="stat ${perigo ? "perigo" : ""}">
      <div class="rotulo">${chave === "tensao" ? "Tensão ↓" : nome}</div>
      <div class="valor">${valor}${chave === "recursos" ? "<small> uni</small>" : ""}</div>
      <div class="barra"><i style="width:${Math.max(0, Math.min(100, valor / max * 100))}%;background:${CORES[chave]}"></i></div>
    </div>`;
  }).join("");
  return `<div class="stats">${cards}</div>`;
}

function htmlIntencao() {
  return `<div class="intencao"><span class="ico">🛰️</span><div>${descricaoIntento()}</div></div>`;
}

function htmlMapa() {
  const regioes = S.regioes.map(r => {
    const pct = Math.min(100, r.defesa / 60 * 100);
    const cor = r.perdida ? "#ef4444" : r.defesa < 20 ? "#fb923c" : "#4bd6e8";
    return `<button class="regiao ${r.perdida ? "perdida" : ""} ${S.selecionada === r.id ? "selecionada" : ""}"
      data-act="regiao" data-val="${r.id}">
      <div><div class="nome"><span>${r.icone}</span> ${esc(r.nome)}</div>
        <div class="tipo">${r.perdida ? "Acesso interrompido" : esc(r.tipo)}</div></div>
      <div><div class="num mono">${r.perdida ? "✕" : "DEF " + r.defesa}</div>
        <div class="barra"><i style="width:${pct}%;background:${cor}"></i></div></div>
    </button>`;
  }).join("");

  return `<div class="cartao">
    <div class="cartao-topo"><h3>Mapa de operações</h3><small>Clique para selecionar a região</small></div>
    <div class="mapa">${regioes}
      <div class="pressao">
        <div class="rot">⚠ Pressão prevista</div>
        <div class="forca">${intento.forca}</div>
        <div class="det">força aproximada · pressão geral ${S.pressao}%</div>
      </div>
    </div>
  </div>`;
}

function htmlPainel() {
  const abas = `<button class="aba ${abaAtual === "acoes" ? "ativo" : ""}" data-act="aba" data-val="acoes">Ações</button>
                <button class="aba ${abaAtual === "poderes" ? "ativo" : ""}" data-act="aba" data-val="poderes">⭐ Poderes (pergunta)</button>`;
  const itens = abaAtual === "acoes" ? ACOES : PODERES;
  const lista = itens.map((a, i) => {
    const custo = custoDe(a) ? `<span class="acao-custo">−${custoDe(a)} uni</span>` : "";
    const bloqueio = a.req && !a.req(S) ? (a.reqTxt || "Requisito não atendido")
      : custo > S.recursos ? "Recursos insuficientes"
      : S.pontos <= 0 ? "Sem ações neste dia" : null;
    const efeitos = Object.entries(a.efeitos || {}).filter(([k]) => k !== "recursos").map(([k, v]) => {
      const nome = k === "defesa" ? "DEF " + (regiaoSel()?.nome || "região") : (NOMES[k] || "Pressão adversária");
      return `<span class="efeito ${v < 0 ? "ruim" : ""}">${esc(nome)} ${v > 0 ? "+" : ""}${v}</span>`;
    }).join("");
    const selo = abaAtual === "poderes" ? `<span class="selo-pergunta">pergunta</span>` : "";
    const act = abaAtual === "poderes" ? "poder" : "acao";
    return `<button class="acao ${abaAtual === "poderes" ? "poder" : ""}" data-act="${act}" data-val="${a.id}" ${bloqueio ? "disabled" : ""}>
      <span class="acao-topo"><span class="acao-ico">${a.icone}</span>
        <span class="acao-nome">${esc(a.nome)}<span class="acao-tecla">${i + 1}</span>${selo}</span>${custo}</span>
      <span class="acao-desc">${esc(a.desc)}</span>
      ${efeitos ? `<span class="acao-efeitos">${efeitos}</span>` : ""}
      ${bloqueio ? `<span class="acao-bloqueio">${esc(bloqueio)}</span>` : ""}
    </button>`;
  }).join("");

  return `<div class="cartao">
    <div class="cartao-topo"><h3>Sala de decisão</h3><small>${S.pontos} de 2 ações restantes</small></div>
    <div class="abat">${abas}</div>
    <div class="lista-acoes">${lista}</div>
    <div class="rodape-acoes">
      <p class="aviso-pontos">Acerte a pergunta para receber o poder com efeito completo.</p>
      <button class="btn ${S.pontos === 0 ? "btn-perigo pulsar" : "btn-ghost"} btn-full" data-act="encerrar">
        Encerrar dia ${S.pontos > 0 ? `(restam ${S.pontos})` : "→"}
      </button>
    </div>
  </div>`;
}

function htmlRelatorio() {
  const deltas = relatorio.deltas.map(d =>
    `<span class="delta ${d.delta > 0 ? "pos" : "neg"}">${esc(d.nome)} ${d.delta > 0 ? "+" : ""}${d.delta}</span>`
  ).join("");
  return `<div class="cartao relatorio">
    <div class="cartao-topo"><h3>📁 Relatório reservado</h3><small>Dia ${relatorio.proximo - 1}</small></div>
    <div class="cartao-corpo">
      <h2 class="rel-titulo">${esc(relatorio.titulo)}</h2>
      <p class="rel-texto">${esc(relatorio.texto)}</p>
      <div class="rel-deltas">${deltas || '<span class="delta pos">Nenhuma mudança relevante</span>'}</div>
      <button class="btn btn-primary" data-act="continuar">Ir para o dia ${relatorio.proximo} →</button>
    </div>
  </div>`;
}

function htmlDiario() {
  const entradas = S.log.slice(0, 30).map(e =>
    `<div class="dia"><span class="marcador">D${String(e.dia).padStart(2, "0")}</span><span>${esc(e.texto)}</span></div>`
  ).join("");
  return `<div class="cartao diario">
    <div class="cartao-topo"><h3>Diário de bordo</h3><small>${S.log.length} registros</small></div>
    <div class="diario-lista">${entradas}</div>
  </div>`;
}

function htmlJogo() { return `<div class="layout">${htmlMapa()}${htmlPainel()}</div>`; }

function htmlQuiz() {
  const p = quiz.poder, q = quiz.pergunta;
  const respondida = quiz.escolha !== -1;
  const opcoes = q.o.map((txt, i) => {
    let cls = "opcao";
    if (respondida) {
      if (i === q.c) cls += " certa";
      else if (i === quiz.escolha) cls += " errada";
    }
    return `<button class="${cls}" data-act="opcao" data-val="${i}" ${respondida ? "disabled" : ""}>
      <span class="letra">${"ABCD"[i]}</span><span>${esc(txt)}</span></button>`;
  }).join("");

  return `<div class="quiz-fundo"><div class="quiz-card">
    <div class="quiz-topo">
      <div><span class="quiz-tag">Poder bloqueado · conhecimento necessário</span><h2>${esc(p.nome)}</h2></div>
      <span class="info-pill">${LADOS[S.lado].bandeira} ${esc(LADOS[S.lado].nome)}</span>
    </div>
    ${respondida ? `<div class="quiz-resultado ${quiz.acertou ? "acerto" : "erro"}">${quiz.acertou
      ? "✓ Resposta correta — poder liberado com efeito total!"
      : "✗ Resposta incorreta — você recebe metade do efeito."}</div>` : ""}
    <p class="quiz-pergunta">${esc(q.q)}</p>
    <div class="opcoes">${opcoes}</div>
    ${respondida ? `<div class="explicacao"><b>Por quê?</b> ${esc(q.e)}</div>
      <div class="quiz-rodape"><small>Aprender também é uma forma de proteger.</small>
        <button class="btn btn-primary" data-act="confirmar-quiz">${quiz.acertou ? "Ativar poder" : "Receber metade do efeito"} →</button></div>`
      : `<div class="quiz-rodape"><small>Escolha uma alternativa (teclas 1–4).</small><span class="info-pill">1 pergunta</span></div>`}
  </div></div>`;
}

function htmlFinal() {
  const f = S.final;
  const vitoria = f.tipo === "vitoria";
  const ativas = S.regioes.filter(r => !r.perdida).length;
  const chips = [
    ["Dias de crise", Math.min(S.turno, S.maxTurnos)],
    ["Regiões protegidas", `${ativas}/5`],
    ["Proteção de civis", S.protecao],
    ["Diplomacia", S.diplomacia],
    ["Tensão final", S.tensao]
  ].map(([nome, valor]) => `<div class="final-chip"><b>${valor}</b>${nome}</div>`).join("");

  return `<div class="tela-cheia ${vitoria ? "vitoria" : "derrota"}"><div class="cartao-final">
    <span class="selo"><i class="ponto"></i> ${LADOS[S.lado].bandeira} ${esc(LADOS[S.lado].nome)} · desfecho</span>
    <h1 class="final-titulo">${esc(f.titulo)}</h1>
    <p class="final-texto">${esc(f.texto)}</p>
    <div class="final-linha">${chips}</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn btn-primary" data-act="novo">Nova partida</button>
      <button class="btn btn-ghost" data-act="diario">Ler diário completo</button>
    </div>
  </div></div>`;
}

/* ------------------------------------------------------------
   Eventos de interface
   ------------------------------------------------------------ */
document.addEventListener("input", e => {
  if (e.target && e.target.id === "nome") nomeDigitado = e.target.value;
});

document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act;
  const val = b.dataset.val;

  if (act === "lado") { ladoEscolhido = val; render(); return; }
  if (act === "dif") { difEscolhida = val; render(); return; }
  if (act === "start") { novoJogo(ladoEscolhido); return; }
  if (act === "novo") { etapa = "intro"; render(); return; }
  if (act === "opcao") { responderQuiz(parseInt(val, 10)); return; }
  if (act === "confirmar-quiz") { confirmarQuiz(); return; }
  if (etapa === "intro" || etapa === "quiz" || etapa === "final") return;

  if (act === "regiao") { S.selecionada = val; render(); return; }
  if (act === "aba") { abaAtual = val; render(); return; }
  if (act === "acao") { executarAcao(val); return; }
  if (act === "poder") { abrirQuiz(val); return; }
  if (act === "encerrar") { resolverTurno(); return; }
  if (act === "continuar") { continuar(); return; }
  if (act === "diario") {
    alert("DIÁRIO DE BORDO — " + S.nome + "\n\n" +
      S.log.slice().reverse().map(x => `[Dia ${x.dia}] ${x.texto}`).join("\n\n"));
  }
});

document.addEventListener("keydown", e => {
  if (etapa === "intro" && e.key === "Enter") { novoJogo(ladoEscolhido); return; }
  if (etapa === "relatorio" && e.key === "Enter") { continuar(); return; }
  if (etapa === "quiz") {
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4) { responderQuiz(n - 1); return; }
    if (e.key === "Enter") { confirmarQuiz(); return; }
    return;
  }
  if (etapa !== "jogo") return;
  if (e.key === "Enter") { resolverTurno(); return; }
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= 9) {
    const itens = abaAtual === "acoes" ? ACOES : PODERES;
    const item = itens[n - 1];
    if (item) {
      if (abaAtual === "poderes") abrirQuiz(item.id);
      else executarAcao(item.id);
    }
  }
});

render();

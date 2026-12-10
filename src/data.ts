import { calculateChannelShare } from './utils/metrics';

export const openingData = {
  eyebrow: "01 · Capa & Identificação do Projeto",
  titlePrefix: "Retrospectiva 2026 & Planejamento 1º Semestre",
  titleHighlight: "2027",
  client: "Village Pet",
  tagline: "O pet shop do bairro que resolve em 5 minutos: do clique ao balcão",
  clientDescription:
    "Rede de 5 pet shops na Grande SP · Matriz Taboão da Serra (BR-116), Vila Sônia, Parque Pinheiros, Campo Limpo e José Maciel",
  metadata: [
    {
      label: "Período da Retrospectiva",
      value: "Set–Dez/2026 (grupo criado em 26/08, kickoff em 11/09, 1ª campanha em 07/10; dados até 04/12)"
    },
    {
      label: "Horizonte de Planejamento",
      value: "Jan–Jun/2027 · Verbas, metas e desdobramentos propostos pela V4 para validar com Felipe e Rafael"
    },
    {
      label: "Decisores",
      value: "Felipe Lopes (diretor comercial e sócio) · Rafael Marques (sócio e rosto dos vídeos)"
    },
    {
      label: "Squad V4",
      value: "Andreas, Emanuelle (Manu – tráfego), Felipe Stefanato, Giovanna Mariotto (design) e Antonio Derick (atendimento)"
    }
  ]
};

export interface PerformanceBarMetric {
  label: string;
  metaValue: string;
  googleValue: string;
  metaShare: number;
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
}

export interface MonthlyEvolutionRow {
  period: string;
  investment: string;
  whatsapp: string;
  vipGroup: string;
  mapsActions: string;
}

export interface FunnelAuditStage {
  label: string;
  count: number;
  note: string;
  highlight?: boolean;
}

export const performance2026Data = {
  eyebrow: "02 · Resultados de Mídia & Faturamento Consolidado",
  title: "Mídia & Provas de Venda 2026",
  subtitle:
    "Consolidado de 26/08 a 04/12/2026 · Meta Ads, Google Ads (Maps / local), auditoria de funil e provas de venda no balcão.",
  featuredInvestment: {
    eyebrow: "Investimento Total em Mídia · 26/08–04/12/2026",
    numericValue: 6338.99,
    decimals: 2,
    prefix: "R$ ",
    suffix: "",
    unitNote:
      "584.693 impressões · 34.719 cliques · ~6.200 interações totais · Custo por conversa no WhatsApp caiu de R$ 13,74 para R$ 5,37 (-61%).",
    attributionStatus:
      "Faturamento atribuído: ainda sem consolidação no PDV (planilha de leads parou em 23/10 e 09/11; ERP Pet Master sem integração)."
  },
  salesProofs: [
    {
      title: "Pá de inox para gatos",
      metric: "1–3 → 30 un em 8 dias",
      detail: "Salto imediato de giro com uso de cupom específico."
    },
    {
      title: "Repescagem Black Friday (27–28/11)",
      metric: "10 respostas \"Quero!\"",
      detail: "Base reativada automaticamente; conferência das vendas pendente."
    },
    {
      title: "Base do negócio (Matriz)",
      metric: "R$ 200–230 mil/mês",
      detail: "Ticket médio de R$ 75–80 · Cliente compra ~12 vezes por ano."
    }
  ],
  channelComparison: {
    title: "Meta Ads × Google Ads (26/08–04/12/2026)",
    subtitle: "Total investido: R$ 6.338,99 · 584.693 impressões · ~6.200 interações",
    insight:
      "O Meta constrói audiência local barata (429 entradas no Grupo VIP a R$ 1,69 + 521 conversas a R$ 8,96); o Google Maps captura quem está perto e precisa passar na loja (5.271 rotas e ligações a ~R$ 0,18).",
    rows: [
      {
        label: "Investimento",
        metaValue: "R$ 5.393,60 (85%)",
        googleValue: "R$ 945,39 (15%)",
        metaShare: calculateChannelShare(5393.6, 945.39)
      },
      {
        label: "Impressões",
        metaValue: "377.542 (alcance 106.880)",
        googleValue: "207.151",
        metaShare: calculateChannelShare(377542, 207151)
      },
      {
        label: "Cliques / CTR",
        metaValue: "3.038 (0,80%)",
        googleValue: "31.681 (15,29%)",
        metaShare: calculateChannelShare(3038, 31681)
      },
      {
        label: "Conversões",
        metaValue: "429 VIP (R$ 1,69) + 521 WhatsApp (R$ 8,96)",
        googleValue: "5.271 ações locais (~R$ 0,18)",
        metaShare: calculateChannelShare(950, 5271)
      }
    ] as PerformanceBarMetric[]
  },
  monthlyTable: {
    title: "Evolução Mês a Mês (Out–Dez/2026)",
    rows: [
      {
        period: "Out/26",
        investment: "~R$ 2.190",
        whatsapp: "264 a R$ 7,48",
        vipGroup: "(ainda não existia)",
        mapsActions: "313–331 a R$ 0,47–0,66"
      },
      {
        period: "01–18/11",
        investment: "R$ 2.423",
        whatsapp: "153 a R$ 11,84",
        vipGroup: "213 a R$ 1,11",
        mapsActions: "1.998 a R$ 0,19"
      },
      {
        period: "23–27/11 (Black Friday)",
        investment: "R$ 420",
        whatsapp: "22 a R$ 8,32",
        vipGroup: "63",
        mapsActions: "777 a R$ 0,13 (recorde)"
      },
      {
        period: "30/11–04/12",
        investment: "R$ 450",
        whatsapp: "40 a R$ 5,37 (menor custo)",
        vipGroup: "55 a R$ 2,45",
        mapsActions: "626 a R$ 0,16"
      }
    ] as MonthlyEvolutionRow[]
  },
  funnelAudit: {
    title: "Funil Comercial Auditado (171 leads em 09/11)",
    subtitle: "Diagnóstico de atendimento que definiu a regra de resposta em até 5 minutos para 2027.",
    total: 171,
    stages: [
      { label: "Qualificados", count: 16, note: "Prontos para compra na loja" },
      { label: "Em negociação", count: 30, note: "Em atendimento no WhatsApp" },
      { label: "Desqualificados", count: 30, note: "Distância (>5 km) ou frete" },
      { label: "Sem retorno da loja", count: 94, note: "55% do funil sem resposta", highlight: true }
    ] as FunnelAuditStage[]
  },
  cards: [
    {
      label: "Investimento Mídia",
      value: "R$ 6,3 mil",
      detail: "Meta 85% · Google 15%",
      fillPercent: 85,
      subLabel: "R$ 5.393,60 vs R$ 945,39"
    },
    {
      label: "Impressões",
      value: "584 mil",
      detail: "377,5 mil Meta · 207,1 mil Maps",
      fillPercent: 88
    },
    {
      label: "Alcance Meta",
      value: "107 mil",
      detail: "Pessoas alcançadas na região",
      fillPercent: 74
    },
    {
      label: "Ações no Maps",
      value: "5.271",
      detail: "Rotas e ligações para as lojas",
      fillPercent: 92,
      subLabel: "Custo médio ~R$ 0,18"
    },
    {
      label: "WhatsApp + VIP",
      value: "521 + 429",
      detail: "521 conversas · 429 entradas VIP",
      fillPercent: 81,
      subLabel: "R$ 8,96/conv. · R$ 1,69/VIP"
    },
    {
      label: "Custo por Conversa",
      value: "-61%",
      detail: "De R$ 13,74 → R$ 5,37",
      fillPercent: 95,
      subLabel: "Menor custo da história (dez)"
    }
  ] as PerformanceCardMetric[],
  pendingVerification:
    "Falta levantar/confirmar: faturamento mensal por loja em 2026 (base para medir o crescimento de 10–20%); vendas no caixa com cupom ou origem; resultado da repescagem da Black Friday; vendas geradas pelo Grupo VIP."
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc?: string;
  imageAlt?: string;
  fallbackTag?: string;
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "03 · Criativos Campeões & Estratégias Visuais",
  title: "Criativos Campeões & Estratégias",
  subtitle:
    "Criativos reais do Meta Ads com maior volume de leads e conversas no WhatsApp, acompanhados dos dados oficiais do Gerenciador.",
  creatives: [
    {
      id: "win-ads1-video2",
      badge: "Criativo #01 · Meta (Formulário)",
      title: "ADS 1 | 10.11 | VÍDEO 2",
      offerTested: "Convite em vídeo na porta da Village Pet com chamada direta para cadastro.",
      visualStat: "398 leads · R$ 1,78",
      visualPercent: 95,
      imageSrc: "/assets/aistudio/image_48c09ae9.png",
      imageAlt: "Anúncio ADS 1 | 10.11 | VÍDEO 2 com Rafael na fachada da Village Pet",
      fallbackTag: "ADS 1 · Vídeo Convite",
      metrics: [
        { label: "Resultados", value: "398 leads (formulário)" },
        { label: "Custo por resultado", value: "R$ 1,78" },
        { label: "CTR (taxa de cliques)", value: "2,16%" }
      ]
    },
    {
      id: "win-golden-cachorros",
      badge: "Criativo #02 · Meta → WhatsApp",
      title: "ADS | GOLDEN SPECIAL CACHORROS",
      offerTested: "Ração Golden Special Cães Adultos 15 kg (de R$ 169,90 por R$ 139,90) para conversa no WhatsApp.",
      visualStat: "30 conversas · R$ 3,40",
      visualPercent: 88,
      imageSrc: "/assets/aistudio/image_96b12861.png",
      imageAlt: "Anúncio Golden Special Cães Adultos 15 kg por R$ 139,90 no Instagram Village Pet",
      fallbackTag: "Golden Special Cachorros",
      metrics: [
        { label: "Resultados", value: "30 conversas por mensagem" },
        { label: "Custo por resultado", value: "R$ 3,40" },
        { label: "CTR (taxa de cliques)", value: "1,05%" }
      ]
    },
    {
      id: "win-golden-gatos",
      badge: "Criativo #03 · Meta → WhatsApp",
      title: "ADS | GOLDEN SPECIAL GATOS",
      offerTested: "Ração Golden Special Gatos Adultos 10,1 kg (de R$ 164,90 por R$ 129,90) para conversa no WhatsApp.",
      visualStat: "138 conversas · R$ 8,47",
      visualPercent: 82,
      imageSrc: "/assets/aistudio/image_83b69ab6.png",
      imageAlt: "Anúncio Golden Special Gatos Adultos 10,1 kg por R$ 129,90 no Instagram Village Pet",
      fallbackTag: "Golden Special Gatos",
      metrics: [
        { label: "Resultados", value: "138 conversas por mensagem" },
        { label: "Custo por resultado", value: "R$ 8,47" },
        { label: "CTR (taxa de cliques)", value: "0,65%" }
      ]
    }
  ] as CreativeWin[],
  managerScreenshot: {
    badge: "Meta Ads Manager · Dados Oficiais",
    title: "Consolidado dos Criativos no Gerenciador de Anúncios",
    imageSrc: "/assets/aistudio/image_bb0a26a9.png",
    imageAlt: "Tabela do Gerenciador de Anúncios com resultados, custo por resultado e CTR de ADS 1 | 10.11 | VÍDEO 2, Golden Special Cachorros e Golden Special Gatos"
  },
  googleHighlight: {
    badge: "Destaque Google Ads · Maps / Rotas Locais",
    title: "\"Estou perto, vou passar na loja\" — Campanhas Locais",
    stat: "325 ações no Maps",
    detail: "Pessoas interessadas da região que entraram em contato por ligação direta ou traçaram a rota para o local, com CTR consolidado de 15,24%."
  },
  businessContext: {
    eyebrow: "Validações Visuais & Próximos Passos",
    title: "O Que Funcionou, Prioridade 2027 & Pontos a Levantar",
    highlights: [
      {
        label: "O Que Funcionou",
        value:
          "O sócio aparecendo no balcão (gente de verdade, loja de verdade); produto com preço claro na arte; itens de higiene como porta de entrada para a primeira visita."
      },
      {
        label: "Prioridade em 2027",
        value:
          "Lote 2 de vídeos Curva A (captado em 03/12); vídeos \"Pergunta do tutor\" com o Rafael; ÉSSEPÊ (marca própria) como bandeira de preço; vídeos com a equipe de cada loja na entrada das unidades 3 a 5."
      },
      {
        label: "Falta Levantar / Confirmar",
        value:
          "Prints e links dos vídeos do Rafael, do estático Pipicat e do anúncio do Maps; métricas por criativo em nov–dez; bairros e idades com menor custo; quais lojas recebem mais rotas."
      }
    ]
  }
};

export interface LearningFailureItem {
  tag: string;
  title: string;
  worked: string;
  avoid: string;
  newRule: string;
}

export const learningsSectionData = {
  eyebrow: "04 · Aprendizados",
  title: "O Que Funcionou × O Que Evitar · Regras 2027",
  subtitle: "Regras operacionais consolidadas após a auditoria de leads e os testes de mídia de 2026.",
  items: [
    {
      tag: "Geografia / Segmentação",
      title: "Raio de 5 km por loja × Raio aberto",
      worked: "Raio de até 5 km da Matriz e da Vila Sônia; Google Maps segmentado por unidade.",
      avoid: "Raio aberto gerando leads em Cotia, Embu e Franco da Rocha, a mais de 30 km da loja.",
      newRule: "Raio máximo de 5 km por loja; negativar cidades fora da área de retirada."
    },
    {
      tag: "Criativos / Produção",
      title: "Vídeos do Rafael na loja × Estáticos",
      worked: "Vídeos do Rafael mostrando o local e a loja tiveram taxa de cliques e atratividade melhores do que os estáticos.",
      avoid: "Ração seca como isca principal (CPC maior) e criativos fracos dividindo verba no mesmo conjunto.",
      newRule: "Priorizar vídeos reais na loja com o Rafael; isolar e pausar criativos fracos toda semana."
    },
    {
      tag: "Atribuição / Dados",
      title: "Implementação do Tintim × Tempo de integração",
      worked: "O traqueamento e o uso da ferramenta para acompanhar os contatos gerados.",
      avoid: "Tempo de implementação com o número no WhatsApp Business e a integração das campanhas.",
      newRule: "Estruturar a contratação e implantação completa do Tintim para o ano de 2027."
    }
  ] as LearningFailureItem[]
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export interface MeetingItem {
  date: string;
  topic: string;
}

export interface TechDeliveryItem {
  date: string;
  item: string;
}

export const projectTimeline2026Data = {
  eyebrow: "05 · Volume de Entregas do Projeto",
  title: "Volume de Entregas 2026",
  subtitle: "Entregas realizadas, criativos produzidos e base tecnológica implantada entre agosto e dezembro de 2026.",
  phases: [
    {
      label: "Reuniões Online",
      value: "7 encontros",
      detail: "De 31/08 a 25/11 entre alinhamento, kickoff, check-ins e reunião comercial (sem visita presencial)."
    },
    {
      label: "Artes",
      value: "5 artes",
      detail: "Pipicat 4kg, Tapete Super Secão, Magnus, Golden Cães e Golden Gatos."
    },
    {
      label: "Roteiros de Vídeo",
      value: "9 roteiros",
      detail: "Roteiros gerais (13/10), Grupo VIP (16/10) e itens Curva A (18/11) gravados com o Rafael."
    },
    {
      label: "VIP & Rastreio",
      value: "429 no Grupo VIP",
      detail: "Grupo VIP no ar nas campanhas desde 10/11 + novo número comercial exclusivo preparado para 2027."
    }
  ] as TimelinePhaseItem[],
  meetings: [
    { date: "31/08", topic: "Growth Class (alinhamento inicial)" },
    { date: "11/09", topic: "Kickoff oficial" },
    { date: "25/09", topic: "Apresentação do planejamento do 1º trimestre" },
    { date: "23/10", topic: "Check-in quinzenal (ranking de criativos)" },
    { date: "06/11", topic: "Fechamento de outubro e plano de Black Friday" },
    { date: "25/11", topic: "Check-in de resultados (Grupo VIP e ÉSSEPÊ)" },
    { date: "25/11", topic: "Reunião comercial sobre o Kommo" }
  ] as MeetingItem[],
  creativeDeliverables:
    "5 artes estáticas aprovadas em 06–07/10 (Pipicat 4kg, Tapete Super Secão, Magnus, Golden Cães e Golden Gatos) + ÉSSEPÊ em produção desde 30/11 · 3 lotes de roteiros (13/10, 16/10 e 18/11) · Lote 1 de vídeos do Rafael (Grupo VIP, no ar em 11/11) e Lote 2 (Curva A, captado em 03/12).",
  techDeliveries: [
    { date: "09/09", item: "Planilha de acessos" },
    { date: "17–25/09", item: "Contas de Meta e Google estruturadas, cartão cadastrado e acesso ao site para tags" },
    { date: "13/10", item: "Planilha de leads do WhatsApp (com coluna de desqualificação em 23–30/10)" },
    { date: "27/10", item: "Script de follow-up comercial" },
    { date: "29/10", item: "Grupo VIP criado (no ar nas campanhas em 10/11)" },
    { date: "09/11", item: "Auditoria de 171 leads" },
    { date: "11/11", item: "Planilha de entrantes do Grupo VIP" },
    { date: "27–28/11", item: "Repescagem automatizada da Black Friday" },
    { date: "02/12", item: "Número comercial exclusivo (nas campanhas a partir de 04/12)" },
    { date: "03–04/12", item: "Tintim (QR e integração com o Meta)" }
  ] as TechDeliveryItem[],
  pendingNote: "Falta levantar (eKyte): total de anúncios publicados e de relatórios semanais."
};

export interface MediaScaleStage {
  stage: string;
  period: string;
  budget: string;
  leadsRange: string;
  cplTarget: string;
  qualification: string;
  barPercent: number;
}

export interface NewIdeaItem {
  id: string;
  title: string;
  impact: string;
  detail: string;
}

export const goals2027Data = {
  eyebrow: "06 · Visão, Metas de Crescimento & Escala de Mídia",
  title: "Visão 2027, Metas & Novas Alavancas",
  expansion: {
    growthPercentLabel: "Crescimento na rede: 10% a 20% ao mês",
    targetNumeric: 120,
    targetPrefix: "+R$ 100–",
    targetSuffix: " mil/mês",
    step1Note:
      "Fechar o Step 1 em janeiro: CPL, custo por rota e custo de aquisição no caixa (CAC no PDV) medidos com o Tintim.",
    storeRolloutNote:
      "Matriz (hoje R$ 200–230 mil/mês) e Vila Sônia sustentam o crescimento no Q1; lojas 3 a 5 (Parque Pinheiros, Campo Limpo e José Maciel) entram no Q2.",
    rolloutPhases: [
      {
        label: "Jan · Step 1 (Atribuição PDV)",
        value: "Tintim + Cupom no caixa",
        sharePercent: 45
      },
      {
        label: "Q1 · Consolidação (2 lojas)",
        value: "Matriz + Vila Sônia",
        sharePercent: 70
      },
      {
        label: "Q2 · Rede Completa (5 lojas)",
        value: "+ Parque Pinheiros, Campo Limpo e José Maciel",
        sharePercent: 100
      }
    ]
  },
  mediaScale: {
    eyebrow: "Escala de Mídia & Projeção",
    title: "Evolução de Verba, Contatos & Ações Locais",
    subtitle:
      "Critério de qualificação: lead dentro do raio de 5 km da loja, com produto definido e resposta da loja em até 5 minutos.",
    scaleRule:
      "Critério de escala: abrir a próxima loja quando a anterior mantiver custo por ação no Maps < R$ 0,25 e custo por conversa < R$ 8 por 30 dias.",
    stages: [
      {
        stage: "Histórico · Q4/2026",
        period: "out–dez/26",
        budget: "R$ 2.000–3.000/mês",
        leadsRange: "~250 conv. + ~200 VIP + ~2.000 Maps",
        cplTarget: "R$ 5,37–8,96/conv. · R$ 0,13–0,19/Maps",
        qualification: "Validar iscas, Grupo VIP e Maps",
        barPercent: 34
      },
      {
        stage: "Q1 2027 · Consolidação",
        period: "jan–mar/27",
        budget: "R$ 2.500–3.500/mês",
        leadsRange: "300 conv. + 300 VIP + 2.500 ações",
        cplTarget: "≤ R$ 7/conv. · ≤ R$ 2/VIP · ≤ R$ 0,25/Maps",
        qualification: "Matriz + Vila Sônia com venda rastreada no caixa",
        barPercent: 48
      },
      {
        stage: "Q2 2027 · Escala Qualificada",
        period: "abr–jun/27",
        budget: "R$ 5.000–8.000/mês",
        leadsRange: "500+ conv. + 500 VIP + Maps nas 5 lojas",
        cplTarget: "≤ R$ 8/conv. · ≤ R$ 0,25/Maps",
        qualification: "Expansão da comunicação para as unidades 3 a 5 com campanhas locais por bairro",
        barPercent: 95
      }
    ] as MediaScaleStage[]
  },
  newIdeasSection: {
    eyebrow: "Alavancas de Crescimento 2027",
    title: "Novas Alavancas de Crescimento",
    subtitle: "6 alavancas táticas propostas pela V4 para validar com Felipe e Rafael e acelerar recompra, margem e rede.",
    ideas: [
      {
        id: "clube-vip",
        title: "Clube VIP Village",
        impact: "Recorrência & Recompra",
        detail: "Oferta semanal e lembrete automático de recompra de ração a cada 30 dias pelo WhatsApp."
      },
      {
        id: "co-patrocinio",
        title: "Co-patrocínio de fornecedores",
        impact: "R$ 500 / marca / mês",
        detail: "Parceria com Quatre, ND e Royal Canin para financiar a escala de mídia nas 5 lojas no Q2."
      },
      {
        id: "essepe-bandeira",
        title: "ÉSSEPÊ como bandeira de preço",
        impact: "30 unidades por R$ 49,90",
        detail: "Tapete de marca própria como isca de alto apelo para atrair novos leads ao balcão."
      },
      {
        id: "qr-caixa",
        title: "QR no caixa",
        impact: "Grupo VIP + Avaliações Google",
        detail: "QR code no balcão para o cliente entrar no Grupo VIP e avaliar a loja no Google Maps na hora."
      },
      {
        id: "pergunta-tutor",
        title: "Vídeos \"Pergunta do tutor\"",
        impact: "Autoridade do Rafael",
        detail: "Vídeos curtos e diretos com o Rafael tirando dúvidas reais dos tutores do bairro."
      },
      {
        id: "cupom-loja",
        title: "Cupom por loja",
        impact: "Atribuição 100% no PDV",
        detail: "Código exclusivo por unidade para registrar toda venda de origem digital no caixa."
      }
    ] as NewIdeaItem[],
    pendingValidation:
      "Falta levantar/confirmar: faturamento base por loja; fornecedores que topam o co-patrocínio; regra de cupom no caixa; meta isolada da Matriz."
  }
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Verão e pulgas",
    campaigns: [
      {
        title: "Verão Sem Pulgas",
        period: "jan–mar",
        fields: [
          {
            label: "Oferta / produto",
            value: "Antipulgas, carrapaticidas e coleiras de proteção segmentados por porte e peso do pet."
          },
          {
            label: "Canal",
            value: "Meta Ads (catálogo local) + Google Maps dentro do raio de 3 a 5 km de cada loja."
          },
          {
            label: "Criativo / ângulo",
            value: "Rafael no balcão comparando 3 opções por faixa de preço e orientando a escolha rápida."
          },
          { label: "Meta esperada", value: "150 vendas com cupom/mês", highlight: true }
        ]
      },
      {
        title: "Clube VIP Village",
        period: "contínua",
        fields: [
          {
            label: "Oferta / produto",
            value: "Oferta semanal exclusiva para membros do grupo e lembrete automático de recompra de ração."
          },
          {
            label: "Canal",
            value: "Meta Ads com chamada direta para entrada no Grupo VIP no WhatsApp."
          },
          {
            label: "Criativo / ângulo",
            value: "Rafael convidando os tutores do bairro para receber promoções relâmpago em primeira mão."
          },
          { label: "Meta esperada", value: "+300 membros/mês", highlight: true }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Carnaval e gatos",
    campaigns: [
      {
        title: "Vai viajar no Carnaval? Abasteça antes",
        period: "25/01–06/02",
        fields: [
          {
            label: "Oferta / produto",
            value: "Combos preventivos de ração, areia higiênica e tapete para viajar tranquilo sem faltar itens em casa."
          },
          { label: "Canal", value: "Meta Ads + disparos no Grupo VIP + rotas no Google Maps." },
          {
            label: "Criativo / ângulo",
            value: "Checklist prático do pet para o feriado com retirada rápida no estacionamento da loja."
          },
          { label: "Meta esperada", value: "Pico de recompra pré-feriado", highlight: true }
        ]
      },
      {
        title: "Dia do Gato",
        period: "10–17/02",
        fields: [
          {
            label: "Oferta / produto",
            value: "Condição especial em areia Pipicat, sachês variados, petiscos e pá higiênica de inox para gateiros."
          },
          { label: "Canal", value: "Meta Ads geolocalizado + vitrine exclusiva no Grupo VIP." },
          {
            label: "Criativo / ângulo",
            value: "Vídeos curtos com gatos da loja ou de clientes destacando variedade e preço claro na arte."
          },
          { label: "Meta esperada", value: "100 vendas para público felino", highlight: true }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Páscoa",
    campaigns: [
      {
        title: "Páscoa Pet",
        period: "15–28/03",
        fields: [
          {
            label: "Oferta / produto",
            value: "Cestas temáticas de Páscoa Pet com petiscos naturais, biscoitos e brinquedos para cães e gatos (sem chocolate)."
          },
          { label: "Canal", value: "Meta Ads + Grupo VIP + retirada rápida na loja." },
          {
            label: "Criativo / ângulo",
            value: "Rafael montando a cesta no balcão com opções prontas para presente."
          },
          { label: "Meta esperada", value: "60 cestas vendidas", highlight: true }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Expansão",
    campaigns: [
      {
        title: "Expansão para Outras Lojas",
        period: "abr–jun",
        fields: [
          {
            label: "Oferta / produto",
            value: "Início da comunicação digital voltada às outras unidades da rede (Parque Pinheiros, Campo Limpo e José Maciel)."
          },
          { label: "Canal", value: "Google Maps + Meta Ads segmentado no raio de 5 km de cada loja." },
          {
            label: "Criativo / ângulo",
            value: "Apresentação das unidades e da equipe local mostrando praticidade e estacionamento na porta."
          },
          { label: "Meta esperada", value: "Rotas e conversas ativas em todas as lojas", highlight: true }
        ]
      }
    ]
  },
  {
    index: "05",
    month: "Maio",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Datas comemorativas",
    campaigns: [
      {
        title: "Dia das Mães de Pet",
        period: "25/04–09/05",
        fields: [
          {
            label: "Oferta / produto",
            value: "Kits presenteáveis especiais para \"mães de pet\" com bandana, petiscos, mimos e combo de cuidados."
          },
          { label: "Canal", value: "Meta Ads + Grupo VIP + balcão." },
          {
            label: "Criativo / ângulo",
            value: "Conexão emocional entre tutora e pet com retirada rápida em 5 minutos."
          },
          { label: "Meta esperada", value: "80 kits presenteáveis", highlight: true }
        ]
      }
    ]
  },
  {
    index: "06",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Inverno",
    campaigns: [
      {
        title: "Preparação de Inverno Pet",
        period: "mai–jun",
        fields: [
          {
            label: "Oferta / produto",
            value: "Campanha de preparação para o frio com caminhas térmicas, roupinhas, cobertores e hidratação de inverno."
          },
          { label: "Canal", value: "Meta catálogo + WhatsApp + vitrine local." },
          {
            label: "Criativo / ângulo",
            value: "Pets aquecidos no frio mostrando variedade de tamanhos e troca fácil na loja."
          },
          { label: "Meta esperada", value: "Ticket médio +15% no inverno", highlight: true }
        ]
      }
    ]
  }
];

export const scheduleFooterNote = {
  budgetSummary:
    "Verba mensal prevista: R$ 2.500–3.500 no Q1 (Matriz + Vila Sônia) e R$ 5.000–8.000 no Q2 (expansão da comunicação para as 5 lojas).",
  pendingValidation:
    "Falta levantar/confirmar: preços e estoque das ofertas; data de entrada das lojas 3 a 5; patrocínio de fornecedores."
};

export const premisesAndRisksData = {
  eyebrow: "08 · Premissas & Responsabilidades",
  title: "Compromissos Lado Village Pet & Lado V4",
  subtitle: "Acordos operacionais para garantir rastreamento no caixa, velocidade no WhatsApp e escala segura por loja.",
  clientSide: {
    title: "Compromissos da Village Pet",
    points: [
      "Registrar 100% das vendas digitais no caixa com cupom/código e origem (Tintim).",
      "Responder no WhatsApp em até 5 minutos e seguir o script de follow-up.",
      "Migrar o número para o WhatsApp Business e manter o Tintim ativo.",
      "Rafael gravar 1 lote de vídeos por mês.",
      "Manter estoque das iscas e dos itens Curva A (Pipicat, tapetes, ÉSSEPÊ, rações).",
      "Operar o Grupo VIP com oferta semanal e enviar métricas de venda por loja."
    ]
  },
  agencySide: {
    title: "Compromissos da V4",
    points: [
      "Raio sempre fechado em 5 km e negativação de cidades fora da área.",
      "Controle semanal de custo por conversa, por entrada no VIP e por ação no Maps.",
      "Produção com material real (Rafael e equipe), sem IA; roteiros mensais.",
      "Edição e veiculação dos vídeos em até 7 dias após a captação.",
      "Grupo VIP com disparos semanais e régua de recompra de 30 dias.",
      "Relatório semanal e dashboard mensal por loja."
    ]
  },
  risksTitle: "Riscos Principais & Pontos de Atenção",
  risks: [
    "Venda sem origem no caixa.",
    "Leads sem resposta no balcão.",
    "Atraso no Tintim e no WhatsApp Business.",
    "Falta de estoque das iscas.",
    "Dependência do Rafael para gravar."
  ]
};

export interface DeliveryRowItem {
  when: string;
  what: string;
  who: string;
}

export const deliveriesTableData = {
  eyebrow: "09 · Rotina de Execução / Cadência",
  title: "Cadência de Execução Mês a Mês (Jan–Jun/2027)",
  subtitle: "Entregas, responsáveis e marcos conectados ao calendário comercial e à expansão das 5 lojas.",
  rows: [
    {
      when: "Janeiro · jan/2027",
      what: "Verão Sem Pulgas + Clube VIP Village (campanhas ativas, isca de higiene e Grupo VIP).",
      who: "V4 + Rafael"
    },
    {
      when: "Fevereiro · fev/2027",
      what: "Vai viajar no Carnaval? + Dia do Gato (checklist de viagem, sachês, Pipicat e pá de inox).",
      who: "V4 + Rafael"
    },
    {
      when: "Março · mar/2027",
      what: "Páscoa Pet (cestas temáticas com petiscos naturais e brinquedos para cães e gatos).",
      who: "V4 + Rafael"
    },
    {
      when: "Abril · abr/2027",
      what: "Expansão para Outras Lojas (comunicação digital focada nas unidades Parque Pinheiros, Campo Limpo e José Maciel).",
      who: "V4 + Equipe Local"
    },
    {
      when: "Maio · mai/2027",
      what: "Dia das Mães de Pet (kits presenteáveis especiais para mães de pet com retirada rápida).",
      who: "V4 + Rafael"
    },
    {
      when: "Junho · jun/2027",
      what: "Preparação de Inverno Pet (caminhas térmicas, roupinhas, cobertores e hidratação de inverno).",
      who: "V4 + Rafael"
    },
    {
      when: "Contínuo · semanal/mensal",
      what: "Check-in mensal, relatórios semanais, gravação de vídeos do Rafael e conferência de vendas no PDV.",
      who: "Andreas, Manu, Felipe, Rafael"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  eyebrow: "10 · Encerramento & Mensagem de Visão",
  headline: "Em 2026 validamos a força do tráfego local.",
  subheadline: "Em 2027, é hora de escalar essa demanda para todas as lojas.",
  thankYou: "Muito obrigado!",
  tagline:
    "Megastore tem fila. Village Pet tem o Rafael, o estacionamento na porta e a compra em 5 minutos. Vamos contar isso para cada tutor a 5 km de cada loja.",
  goalSummary:
    "Grande meta do semestre: crescer 10–20% ao mês na rede (+R$ 100–120 mil/mês), com 100% das vendas digitais rastreadas no caixa e as 5 lojas no ar até junho/2027."
};

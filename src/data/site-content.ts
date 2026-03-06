const PUBLIC_WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? '';
const PUBLIC_INSTAGRAM_LINK = import.meta.env.VITE_INSTAGRAM_LINK ?? '';
const PUBLIC_LINKEDIN_LINK = import.meta.env.VITE_LINKEDIN_LINK ?? '';

export const siteContent = {
  global: {
    brandName: 'MaryPro',
    year: '2026',
    whatsapp: {
      enabled: false
    },
    whatsappNumber: PUBLIC_WHATSAPP_NUMBER,
    whatsappMessages: {
      default: 'Olá! Quero melhorar meu delivery com a MaryPro.',
      hero: 'Olá! Quero aumentar minha margem no delivery com a MaryPro.',
      navigation: 'Olá! Quero falar com um especialista da MaryPro.',
      solutions: 'Olá! Quero conhecer as soluções da MaryPro para meu delivery.',
      serviceTemplate: 'Olá! Quero saber sobre o serviço de {service} da MaryPro.',
      ctaSection: 'Olá! Quero começar agora e escalar meu delivery com a MaryPro.',
      footer: 'Olá! Vim pelo site e quero atendimento da MaryPro.',
      floating: 'Olá! Quero saber como a MaryPro pode ajudar meu delivery.'
    },
    socialLinks: {
      instagram: PUBLIC_INSTAGRAM_LINK,
      linkedin: PUBLIC_LINKEDIN_LINK
    }
  },
  accessibility: {
    skipToMain: 'Pular para conteúdo principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    closeMenuOverlay: 'Fechar menu'
  },
  navigation: {
    links: [
      { label: 'Início', href: '#hero' },
      { label: 'Como Funciona', href: '#how-it-works' },
      { label: 'Soluções', href: '#solutions' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contato', href: '#contact' }
    ],
    ctaLabel: 'Falar no WhatsApp'
  },
  sections: [
    { id: 'hero', enabled: true },
    { id: 'about', enabled: true },
    { id: 'howItWorks', enabled: true },
    { id: 'solutions', enabled: true },
    { id: 'testimonials', enabled: true },
    { id: 'faq', enabled: true },
    { id: 'cta', enabled: true },
    { id: 'footer', enabled: true }
  ],
  marquee: {
    primaryItems: ['SEM TAXAS ABUSIVAS', 'FROTA PRÓPRIA', 'CARDÁPIO DIGITAL', 'ESCALA ILIMITADA'],
    secondaryItems: ['ATENDIMENTO HUMANO', 'OPERAÇÃO ENXUTA', 'MAIS LUCRO', 'CONTROLE TOTAL'],
    iconSequence: ['truck', 'store', 'package']
  },
  preloader: {
    texts: ['PREPARANDO SUA OPERAÇÃO', 'AJUSTANDO SEU FLUXO', 'CONFIGURANDO LOGÍSTICA', 'SEU DELIVERY, SUAS REGRAS']
  },
  hero: {
    kicker: 'Escala para delivery',
    titleLine1: 'Mary',
    titleHighlight: 'Pro',
    description:
      'Tenha mais margem e menos dependência dos apps com uma operação de delivery mais organizada, previsível e lucrativa.',
    primaryCta: 'Quero Aumentar Minha Margem',
    ctaSupport: 'Diagnóstico inicial sem compromisso no WhatsApp',
    scrollLabel: 'Scroll'
  },
  about: {
    kicker: 'Cardápio digital que converte',
    imageAlt: 'Demonstração do cardápio digital em vídeo',
    badgeTitle: 'Seu cardápio vende mais',
    badgeDescription: 'Pedidos diretos, sem depender de app.',
    titlePrefix: 'Seu Delivery',
    titleHighlight: 'No Seu Controle',
    description:
      'Transforme o WhatsApp e o link do seu cardápio em um canal próprio de vendas. Você reduz taxas, aumenta ticket médio e cria uma experiência profissional que faz o cliente voltar.',
    bullets: [
      'Cardápio digital com visual profissional e foco em conversão',
      'Fluxo simples para pedir em poucos cliques, sem fricção',
      'Mais lucro por pedido com menos dependência de marketplaces',
      'Base de clientes própria para recorrência e campanhas'
    ],
    ctaLabel: 'Quero meu cardápio vendendo hoje',
    ctaHref: '#contact'
  },
  howItWorks: {
    kicker: 'Passo a passo',
    titlePrefix: 'Como',
    titleHighlight: 'Funciona',
    description:
      'Um método em 3 etapas para tirar sua operação do improviso e transformar o delivery em um motor de crescimento.',
    steps: [
      {
        title: 'Diagnóstico da Operação',
        description: 'Identificamos os gargalos de pedidos, entregas e atendimento para criar um plano claro e acionável.',
        iconKey: 'diagnosis'
      },
      {
        title: 'Implementação Guiada',
        description: 'Ajustamos cardápio, canais de venda e logística sem interromper a sua operação.',
        iconKey: 'implementation'
      },
      {
        title: 'Escala com Dados',
        description: 'Acompanhamos conversão e margem para escalar com previsibilidade e mais lucro.',
        iconKey: 'scale'
      }
    ]
  },
  solutions: {
    kicker: 'Soluções',
    title: 'Escolha sua solução',
    description: 'Selecione o serviço ideal para o seu momento e veja exatamente o impacto, o investimento e o que está incluso.',
    includesTitle: 'O que está incluso',
    investmentTitle: 'Investimento',
    specialistNote: 'Fale diretamente com nosso especialista',
    defaultOptionId: 'cardapio-digital',
    options: [
      {
        id: 'cardapio-digital',
        title: 'Cardápio Digital',
        subtitle: 'Autonomia total',
        impactLabel: 'Impacto real',
        impactValue: '100%',
        impactNote: 'economia em taxas',
        description: 'A solução definitiva para delivery próprio. Elimine taxas de marketplaces e tenha controle total.',
        includes: [
          'Pedidos ilimitados no WhatsApp',
          'Painel administrativo fácil',
          'Link personalizado',
          'Impressão automática (opcional)',
          'QR Code para mesas'
        ],
        priceValue: '450',
        priceCurrency: 'R$',
        pricePeriod: 'Painel incluso',
        tags: ['Delivery', 'Sem Taxas'],
        ctaText: 'Contratar Agora',
        accentColor: 'orange',
        icon: 'menu',
        badgeText: 'Popular'
      },
      {
        id: 'sistema-gestao',
        title: 'Sistema de Gestão',
        subtitle: 'Controle total',
        impactLabel: 'Impacto real',
        impactValue: '+45%',
        impactNote: 'aumento de produtividade',
        description: 'Gerencie entregadores, taxas e fluxo de caixa em um único lugar. Simples e eficiente.',
        includes: [
          'Gestão de pedidos em tempo real',
          'Controle de taxas de entrega',
          'Relatórios financeiros',
          'Base de clientes (CRM)',
          'Mapa de calor de entregas'
        ],
        priceValue: '97',
        priceCurrency: 'R$',
        pricePeriod: 'Mensal',
        tags: ['Gestão', 'Logística'],
        ctaText: 'Contratar Agora',
        accentColor: 'blue',
        icon: 'saas'
      },
      {
        id: 'landing-page',
        title: 'Landing Page',
        subtitle: 'Alta conversão',
        impactLabel: 'Impacto real',
        impactValue: 'Até 12%',
        impactNote: 'taxa de conversão',
        description: 'Páginas focadas em transformar visitantes em clientes. Ideal para tráfego pago.',
        includes: [
          'Design exclusivo e responsivo',
          'Copywriting persuasivo',
          'Integração com Pixel',
          'Botão WhatsApp flutuante',
          'Otimização de velocidade'
        ],
        priceValue: '650',
        priceCurrency: 'R$',
        pricePeriod: 'Pagamento único',
        tags: ['Vendas', 'Design'],
        ctaText: 'Contratar Agora',
        accentColor: 'purple',
        icon: 'landing'
      },
      {
        id: 'fotografia',
        title: 'Fotografia',
        subtitle: 'Visual que vende',
        impactLabel: 'Impacto real',
        impactValue: 'Premium',
        impactNote: 'percepção de valor',
        description: 'Fotos profissionais que aumentam a percepção de valor e a taxa de conversão.',
        includes: [
          '15 fotos em alta resolução',
          'Edição profissional',
          'Produção de cenário',
          'Entrega digital rápida',
          'Formatos para redes sociais'
        ],
        priceValue: '350',
        priceCurrency: 'R$',
        pricePeriod: 'Sessão 15 fotos',
        tags: ['Marketing', 'Visual'],
        ctaText: 'Contratar Agora',
        accentColor: 'pink',
        icon: 'photo'
      },
      {
        id: 'consultoria-ifood',
        title: 'Consultoria iFood',
        subtitle: 'Rankeamento',
        impactLabel: 'Impacto real',
        impactValue: 'Top 1%',
        impactNote: 'posicionamento',
        description: 'Configuração estratégica para posicionar sua loja no topo dos aplicativos.',
        includes: [
          'Cadastro e validação',
          'Engenharia de cardápio',
          'Configuração de entrega',
          'Estratégia de promoções',
          'Treinamento básico'
        ],
        priceValue: '250',
        priceCurrency: 'R$',
        pricePeriod: 'Setup completo',
        tags: ['iFood', 'Vendas'],
        ctaText: 'Contratar Agora',
        accentColor: 'red',
        icon: 'growth'
      },
      {
        id: 'abertura-mei',
        title: 'Abertura MEI',
        subtitle: 'Legalização',
        impactLabel: 'Impacto real',
        impactValue: '24h',
        impactNote: 'tempo de abertura',
        description: 'Formalize seu negócio, emita notas fiscais e garanta seus direitos.',
        includes: [
          'Abertura de CNPJ em 24h',
          'Emissão de Notas Fiscais',
          'Cadastro no GOV.BR',
          'Guia de impostos (DAS)',
          'Consultoria inicial'
        ],
        priceValue: '120',
        priceCurrency: 'R$',
        pricePeriod: 'Taxa única',
        tags: ['Burocracia', 'Fiscal'],
        ctaText: 'Contratar Agora',
        accentColor: 'green',
        icon: 'legal'
      }
    ]
  },
  missingVisual: {
    testimonials: {
      kicker: 'Resultados reais',
      titlePrefix: 'O que nossos',
      titleHighlight: 'clientes dizem',
      description: 'Cases demonstrativos para layout. Substitua por depoimentos reais no site-content.',
      showOnlyVerified: true,
      emptyStateTitle: 'Depoimentos reais em atualização',
      emptyStateDescription:
        'Estamos publicando somente cases com foto/vídeo e comprovantes reais de performance para manter total credibilidade.',
      emptyStateCta: 'Pedir casos reais no WhatsApp',
      metrics: [
        { value: '+120', label: 'diagnósticos entregues (demo)' },
        { value: '-22%', label: 'redução média em taxas (demo)' },
        { value: '4.8?', label: 'satisfação média (demo)' }
      ],
      items: [
        {
          quote: 'Em 30 dias saímos do improviso e começamos a vender mais no WhatsApp com cardápio digital.',
          name: 'Rafael Costa',
          role: 'Pizzaria Centro · São Paulo, SP',
          avatar: 'R',
          avatarColor: '#FF5500',
          verified: true,
          proofLabel: 'Case demo - substituir'
        },
        {
          quote: 'Ajustamos operação e precificação. A margem melhorou e o time ganhou previsibilidade nas entregas.',
          name: 'Juliana Prado',
          role: 'Marmitaria Fit · Campinas, SP',
          avatar: 'J',
          avatarColor: '#7c3aed',
          verified: true,
          proofLabel: 'Case demo - substituir'
        },
        {
          quote: 'Com landing page e funil simples, paramos de depender só do app e começamos a reter clientes.',
          name: 'Felipe Nunes',
          role: 'Burger House · Santos, SP',
          avatar: 'F',
          avatarColor: '#059669',
          verified: true,
          proofLabel: 'Case demo - substituir'
        }
      ]
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      sublabel: 'Atendimento humano',
      showAfterMs: 15000,
      showAfterScrollPercent: 30
    }
  },
  faq: {
    kicker: 'Dúvidas comuns',
    titlePrefix: 'Perguntas',
    titleHighlight: 'Frequentes',
    description: 'Respostas rápidas para você decidir com segurança.',
    items: [
      {
        question: 'Em quanto tempo eu vejo resultado?',
        answer: 'Em geral, entre 2 e 4 semanas você já percebe mais organização e melhora na conversão.'
      },
      {
        question: 'Preciso sair dos apps de delivery?',
        answer: 'Não. A estratégia combina apps com canal próprio para reduzir dependência e proteger sua margem.'
      },
      {
        question: 'Vocês atendem negócio pequeno?',
        answer: 'Sim. Adaptamos o plano ao seu momento, de operações iniciantes até negócios em expansão.'
      },
      {
        question: 'Como funciona o suporte?',
        answer: 'Você tem suporte direto no WhatsApp, com acompanhamento contínuo e prioridades bem definidas.'
      },
      {
        question: 'Existe fidelidade ou contrato longo?',
        answer: 'Não. Trabalhamos com transparência e cancelamento simples, sem burocracia.'
      },
      {
        question: 'Vocês ajudam na implementação prática?',
        answer: 'Sim. Além da estratégia, apoiamos a execução para o plano sair do papel e gerar resultado.'
      },
      {
        question: 'Posso manter meus canais atuais?',
        answer: 'Sim. A proposta é integrar o que já funciona e construir seu canal próprio em paralelo.'
      },
      {
        question: 'Como é o onboarding inicial?',
        answer: 'Começamos com diagnóstico da operação, definição de prioridades e cronograma das primeiras entregas.'
      }
    ]
  },
  cta: {
    kicker: 'Próximo passo',
    titleLine1: 'Vamos Escalar',
    titleLine2: 'Seu Negócio?',
    description: 'Pare de perder lucro com improviso operacional. Estruture seu delivery e cresça com previsibilidade.',
    primaryCta: 'Falar com Especialista Agora',
    secondaryCta: 'Ver Soluções',
    secondaryTarget: '#solutions',
    leadForm: {
      kicker: 'Diagnóstico grátis',
      title: 'Prefere deixar seus dados?',
      description: 'Preencha em 30 segundos e nossa equipe retorna com um diagnóstico inicial.',
      submitLabel: 'Quero Diagnóstico Grátis',
      submittingLabel: 'Enviando...',
      successMessage: 'Recebemos seus dados. Vamos entrar em contato em breve.',
      errorMessage: 'Não foi possível enviar agora. Tente novamente em instantes.',
      privacyNote: 'Seus dados são usados apenas para contato comercial da MaryPro.',
      formSubmit: {
        toEmail: 'techservir@gmail.com',
        useAjax: true
      },
      subject: 'Novo lead - Diagnóstico grátis (site MaryPro)',
      fields: {
        nameLabel: 'Nome',
        namePlaceholder: 'Seu nome',
        phoneLabel: 'WhatsApp',
        phonePlaceholder: '(11) 99999-9999',
        businessLabel: 'Negócio',
        businessPlaceholder: 'Nome do seu delivery',
        cityLabel: 'Cidade',
        cityPlaceholder: 'São Paulo',
        goalLabel: 'Principal objetivo',
        goalPlaceholder: 'Ex: reduzir taxas e vender mais no canal próprio'
      }
    }
  },
  footer: {
    description: 'Consultoria e tecnologia para transformar operação em crescimento.',
    columns: [
      {
        title: 'Serviços',
        links: [
          { label: 'Cardápio Digital', href: '#solutions' },
          { label: 'Sistema de Gestão', href: '#solutions' },
          { label: 'Consultoria iFood', href: '#solutions' }
        ]
      },
      {
        title: 'Empresa',
        links: [
          { label: 'Sobre', href: '#about' },
          { label: 'Como Funciona', href: '#how-it-works' },
          { label: 'Contato', href: '#contact' }
        ]
      }
    ],
    socialTitle: 'Social',
    socialLinks: [
      { label: 'Instagram', key: 'instagram' },
      { label: 'LinkedIn', key: 'linkedin' },
      { label: 'WhatsApp', key: 'whatsapp' }
    ],
    rightsText: 'Todos os direitos reservados.',
    legalLinks: [
      { label: 'Privacidade', href: '#contact' },
      { label: 'Termos', href: '#contact' }
    ]
  }
} as const;

export type SiteContent = typeof siteContent;


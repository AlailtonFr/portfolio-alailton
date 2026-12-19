/**
 * ============================================================================
 * DADOS DO PORTFÓLIO — ARQUIVO ÚNICO DE EDIÇÃO
 * ============================================================================
 *
 * Como personalizar seu portfólio:
 * 1. Substitua os campos abaixo pelas suas informações reais.
 * 2. Se não quiser exibir algum campo opcional (ex.: frase de destaque,
 *    LinkedIn, GitHub, currículo ou foto), basta deixar como "" (vazio).
 * 3. Salve este arquivo e recarregue o navegador — o site atualiza sozinho.
 *
 * Níveis permitidos para Conhecimentos:
 * - "Domínio"
 * - "Bom conhecimento"
 * - "Pouco domínio"
 * - "Em aprendizado"
 */

window.PORTFOLIO_DATA = {
  profile: {
    // Nome exibido na barra de navegação, apresentação inicial e rodapé
    name: "Alailton Freitas",
    // Título profissional / acadêmico
    role: "Estudante de Engenharia Elétrica",
    // Instituição e semestre/período atual (deixe "" para ocultar)
    academicInfo: "",
    // Frase de apresentação opcional (deixe "" se preferir não exibir)
    tagline: "",
    // Breve apresentação pessoal (aceita um texto ou lista de parágrafos)
    bio: [
      "Atualmente, sou estudante de Engenharia Elétrica, cursando o 7º período da graduação, e busco ampliar meus conhecimentos por meio de experiências práticas e novos desafios.",
      "Tenho experiência com atendimento ao cliente, manutenção de equipamentos de refrigeração, linhas de produção, montagem de circuitos elétricos e serviços de construção civil. Essas experiências contribuíram para desenvolver minha capacidade de resolução de problemas, responsabilidade e adaptação a diferentes ambientes de trabalho.",
      "Tenho interesse em tecnologia, eletricidade e inovação, e estou sempre disposto a aprender, desenvolver novas habilidades e transformar conhecimentos em soluções práticas."
    ],
    // Áreas da Engenharia Elétrica que despertam interesse (deixe "" para ocultar)
    interests: "",
    // Objetivos profissionais atuais
    objective: "Busco uma oportunidade na área de Engenharia Elétrica para aplicar meus conhecimentos, adquirir experiência prática e desenvolver minhas habilidades profissionais.",

    // Fotografia pessoal:
    // Caminho da imagem (ex.: "perfil.png" ou "assets/perfil.jpg")
    // Enquanto estiver vazio "", um espaço reservado discreto será exibido.
    // Se decidir não ter foto no site, mude showPhotoPlaceholder para false.
    photo: "perfil.png",
    photoAlt: "Fotografia de perfil de Alailton Freitas",
    showPhotoPlaceholder: true,
    photoPlaceholderText: "Espaço reservado para sua fotografia (perfil.png)"
  },

  resume: {
    // Caminho para o arquivo PDF do currículo (deixe "" para ocultar os links de download)
    url: "assets/CV_Alailton_Braga_Freitas.pdf",
    // Nome sugerido ao baixar o arquivo
    fileName: "CV_Alailton_Braga_Freitas.pdf"
  },

  // Seção de Projetos (projeto único com galeria de 3 fotografias individuais)
  // - Para ocultar a seção temporariamente, defina visible: false.
  // - Edite o nome, a descrição e os demais campos opcionais abaixo conforme desejar.
  projects: {
    visible: true,
    subtitle: "Registro prático de projeto desenvolvido na área de Engenharia Elétrica.",
    emptyMessage: "O projeto está sendo documentado e será publicado em breve.",
    featured: {
      title: "Gerador elétrico por indução eletromagnética",
      description: "Experimento desenvolvido para demonstrar a geração de energia elétrica por meio da indução eletromagnética, utilizando movimento mecânico de rotação para produzir tensão elétrica.",
      // Detalhes estruturados do projeto
      details: [
        {
          heading: "Componentes utilizados",
          items: [
            "Ímã de magnetron",
            "Bobinas de cobre esmaltado",
            "Motor WEG para tanque/lavadora de roupas"
          ]
        },
        {
          heading: "Princípio de funcionamento",
          text: "Utilizando uma força mecânica de rotação (torque), o sistema gera uma força eletromotriz induzida."
        },
        {
          heading: "Efeitos observados no experimento",
          items: [
            "Maior velocidade de rotação → maior variação do fluxo magnético por segundo → maior tensão induzida.",
            "Ao conectar uma carga, ocorre a circulação de corrente elétrica."
          ]
        }
      ],
      // Campos opcionais (deixe vazio "" ou [] para não exibir)
      role: "",
      technologies: [],
      externalUrl: "",
      externalLabel: "",
      // As 3 fotografias individuais do projeto (clique em cada imagem para ampliar)
      images: [
        {
          src: "img/img01.jpg",
          alt: "Gerador elétrico por indução eletromagnética — Registro 1",
          position: "48% 50%"
        },
        {
          src: "img/img02.jpg",
          alt: "Gerador elétrico por indução eletromagnética — Registro 2",
          position: "50% 52%"
        },
        {
          src: "img/img03.jpg",
          alt: "Gerador elétrico por indução eletromagnética — Registro 3",
          position: "52% 46%"
        }
      ]
    }
  },

  // Seção de Conhecimentos Técnicos
  // - Não agrupados por categorias e sem barras de progresso.
  // - Ícones disponíveis: "chip", "cad", "wave", "code", "terminal", "circuit", "table", "chart", "meter", "bolt", "gear"
  // - Níveis permitidos: "Domínio", "Bom conhecimento", "Pouco domínio", "Em aprendizado"
  skills: {
    subtitle: "Ferramentas e softwares que venho utilizando e aprimorando ao longo da graduação em Engenharia Elétrica.",
    items: [
      { name: "AutoCAD", level: "Em aprendizado", icon: "cad" },
      { name: "Excel", level: "Em aprendizado", icon: "table" },
      { name: "MATLAB", level: "Em aprendizado", icon: "wave" },
      { name: "Tinkercad Circuits", level: "Em aprendizado", icon: "circuit" },
      { name: "Power BI", level: "Em aprendizado", icon: "chart" }
    ]
  },

  // Cores personalizadas opcionais para novas ferramentas adicionadas nos projetos.
  // Principais ferramentas (Arduino, C/C++, MATLAB, Simulink, Proteus, AutoCAD,
  // Excel, Python, Multisim, KiCad, Altium, SolidWorks, ESP32, STM32, Git, LabVIEW)
  // já possuem cores oficiais configuradas automaticamente em js/main.js.
  // Exemplo para adicionar outra ferramenta futura:
  //   "LTspice": { base: "#1D70B8", text: "#63B0F5" }
  techColors: {},

  // Seção de Contato
  contact: {
    heading: "Vamos conversar?",
    lead: "Tem uma oportunidade ou projeto em mente? Entre em contato!",
    email: "alailtonfreitas10@gmail.com",
    phoneDisplay: "+55 (61) 99379-5271",
    // Apenas números com DDI e DDD para o link do WhatsApp (ex.: "5561993795271")
    // Deixe "" para ocultar o link "Enviar uma mensagem ↗"
    whatsappNumber: "5561993795271",
    whatsappPrefillMessage: "Olá! Encontrei seu contato por meio do seu portfólio e gostaria de conversar sobre uma oportunidade.",
    // Links profissionais (deixe "" se não quiser exibir)
    linkedin: "https://www.linkedin.com/in/alailton-freitas/",
    linkedinLabel: "linkedin.com/in/alailton-freitas",
    github: "",
    githubLabel: ""
  }
};

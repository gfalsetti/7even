// Todo o conteúdo do site fica aqui.
type Projeto = {
  nome: string;
  texto: string;
  status: string;
  url?: string; // link do projeto no ar
  imagem?: string; // print em public/projetos/
  mostrar: boolean; // false esconde do site
};

type Video = { titulo: string; capa: string; url: string };

export const site = {
  // Aparece no título da aba. O logo da abertura é o public/logo.svg
  nome: 'zeven',
  titulo: 'Social media, vídeo, sites e dados',
  descricao: 'Sua marca não precisa de sorte. Social media, vídeo, sites e análise de dados para pequenos negócios.',

  // Só números, com 55 e DDD. Ex: 5519999999999
  whatsapp: '5519999292003',
  whatsappMensagem: 'Oi, Giovanni! Vi seu site e quero conversar sobre a minha marca.',

  chamada: 'Sua marca não precisa de sorte.',
  chamadaTexto: 'Social media, vídeo, sites e análise de dados para pequenos negócios.',

  projetosTitulo: 'Projetos',
  // Projeto com imagem aparece grande. Sem imagem, aparece na lista.
  projetos: [
    {
      nome: 'Gals & Gays',
      texto: 'Site do podcast que apresento com a minha melhor amiga. Fiz do layout ao código.',
      status: 'No ar',
      url: 'https://gals-and-gays.gi-falsetti.workers.dev',
      imagem: '/projetos/gals-and-gays.jpg',
      mostrar: true,
    },
    {
      nome: 'ABA Care',
      texto: 'Plataforma para clínicas de terapia ABA registrarem sessões e acompanharem a evolução dos pacientes. Sou cofundador.',
      status: 'Primeira versão pronta',
      mostrar: true,
    },
    {
      nome: 'Trindade',
      texto: 'Plataforma de uma consultoria financeira, com orçamento, gastos e planejamento num lugar só. Feita em dupla com o Gabriel.',
      status: 'Em desenvolvimento',
      mostrar: true,
    },
    {
      nome: 'Mood Turistas',
      texto: 'Site de uma consultoria que planeja a viagem inteira, com pedido direto pelo WhatsApp.',
      status: 'Em desenvolvimento',
      mostrar: true,
    },
    {
      nome: 'Cantina All Day',
      texto: 'Repaginação do Instagram de uma cantina de Campinas: perfil, posts e cardápio da semana.',
      status: 'Começa em janeiro',
      mostrar: true,
    },
  ] as Projeto[],

  // Vazio, a parte de vídeos não aparece.
  // Exemplo: { titulo: 'Evento da clínica', capa: '/videos/evento.jpg', url: 'https://www.instagram.com/reel/...' }
  videosTitulo: 'Vídeos',
  videos: [] as Video[],

  servicosTitulo: 'O que eu faço',
  servicos: [
    { nome: 'Social media e vídeo', texto: 'Roteiro, gravação, edição e post. Você toca o negócio, eu cuido do perfil.' },
    { nome: 'Sites', texto: 'Páginas simples de usar, que abrem bem no celular e levam o cliente até você.' },
    { nome: 'Análise de dados', texto: 'De onde vêm seus clientes e o que eles mais compram, pra você saber onde investir.' },
  ],

  processoTitulo: 'Como funciona',
  processo: [
    { nome: 'Conversa', texto: 'Você me conta do seu negócio e do que precisa.' },
    { nome: 'Proposta', texto: 'Eu mando o que vou fazer, o prazo e o valor.' },
    { nome: 'Entrega', texto: 'Você vê antes, pede ajustes e a gente coloca no ar.' },
  ],

  // Foto em public/. Vazio, a seção aparece só com o texto.
  foto: '',
  sobreTitulo: 'Oi, eu sou o Giovanni.',
  sobreTexto: [
    'Sou de Campinas e estudei tecnologia e negócios na Universidade de Twente, na Holanda.',
    'Hoje também sou desenvolvedor na Salespring, uma plataforma de performance de vendas. Lá eu escuto o problema do cliente e transformo em solução.',
    'Aqui eu faço a mesma coisa, só que pra sua marca.',
  ],

  contatoTitulo: 'Bora fazer sua marca ser ouvida?',
  contatoTexto: 'Me chama e conta o que você precisa.',
};

// src/utils/constants.js

export const ADMIN_EMAILS = ['mozartcarvaneto@gmail.com'];

export const mockUsers = [
  { 
    id: 'user1', 
    name: 'Ana Silva', 
    avatar: 'https://placehold.co/40x40/FF7F50/ffffff?text=AS', 
    email: 'ana.silva@email.com',
    bio: 'Aprendendo italiano e francês. Amante de viagens e culturas.',
    location: 'São Paulo, Brasil',
    nativeLanguage: 'Português',
    learningLanguages: ['Italiano', 'Francês'],
    friends: ['user2', 'user3'],
    friendRequests: [],
    posts: 12,
    joined: '2023-01-15'
  },
  { 
    id: 'user2', 
    name: 'João Santos', 
    avatar: 'https://placehold.co/40x40/6495ED/ffffff?text=JS', 
    email: 'joao.santos@email.com',
    bio: 'Estudante de inglês e japonês. Interessado em tecnologia.',
    location: 'Rio de Janeiro, Brasil',
    nativeLanguage: 'Português',
    learningLanguages: ['Inglês', 'Japonês'],
    friends: ['user1'],
    friendRequests: [],
    posts: 8,
    joined: '2023-03-22'
  },
  { 
    id: 'user3', 
    name: 'Maria Souza', 
    avatar: 'https://placehold.co/40x40/9ACD32/ffffff?text=MS', 
    email: 'maria.souza@email.com',
    bio: 'Professora de espanhol. Adoro compartilhar conhecimento.',
    location: 'Belo Horizonte, Brasil',
    nativeLanguage: 'Português',
    learningLanguages: ['Espanhol', 'Alemão'],
    friends: ['user1'],
    friendRequests: [],
    posts: 15,
    joined: '2023-02-10'
  },
  { 
    id: 'user4', 
    name: 'Carlos Lima', 
    avatar: 'https://placehold.co/40x40/FF6347/ffffff?text=CL', 
    email: 'carlos.lima@email.com',
    bio: 'Aprendendo mandarim e coreano. Fã de cinema asiático.',
    location: 'Brasília, Brasil',
    nativeLanguage: 'Português',
    learningLanguages: ['Mandarim', 'Coreano'],
    friends: [],
    friendRequests: [],
    posts: 5,
    joined: '2023-05-05'
  },
  { 
    id: 'user5', 
    name: 'Laura Mendes', 
    avatar: 'https://placehold.co/40x40/9370DB/ffffff?text=LM', 
    email: 'laura.mendes@email.com',
    bio: 'Falante nativa de inglês. Ensino e aprendo português.',
    location: 'Nova York, EUA',
    nativeLanguage: 'Inglês',
    learningLanguages: ['Português'],
    friends: [],
    friendRequests: [],
    posts: 20,
    joined: '2023-04-18'
  }
];

export const mockPosts = [
  {
    id: 'post1',
    userId: 'user1',
    user: { id: 'user1', name: 'Ana Silva', avatar: 'https://placehold.co/40x40/FF7F50/ffffff?text=AS' },
    content: 'Hoje aprendi uma expressão italiana muito útil: "In bocca al lupo!" que significa "boa sorte!"',
    timestamp: '2 horas atrás',
    likes: 12,
    comments: 3,
    image: null,
    video: null
  },
  {
    id: 'post2',
    userId: 'user2',
    user: { id: 'user2', name: 'João Santos', avatar: 'https://placehold.co/40x40/6495ED/ffffff?text=JS' },
    content: 'Alguém tem dicas para melhorar a pronúncia do japonês? Estou com dificuldade com os sons diferentes.',
    timestamp: '5 horas atrás',
    likes: 8,
    comments: 7,
    image: null,
    video: null
  },
  {
      id: 'post4',
      userId: 'user4',
      user: { id: 'user4', name: 'Carlos Lima', avatar: 'https://placehold.co/40x40/FF6347/ffffff?text=CL' },
      content: 'Finalmente consegui assistir a um filme chinês sem legendas! Pequeno passo, grande conquista! 🎉',
      timestamp: '2 dias atrás',
      likes: 22,
      comments: 10,
      image: 'https://placehold.co/600x400/4A90E2/ffffff?text=Filme+Chinês',
      video: null
  }
];

// DADO QUE ESTAVA FALTANDO E CAUSOU O ERRO ANTERIOR
export const mockFriendships = [
    { id: 'f1', userId: 'user1', friendId: 'user2', status: 'accepted', date: '2023-06-15' },
    { id: 'f2', userId: 'user1', friendId: 'user3', status: 'accepted', date: '2023-07-20' },
    { id: 'f3', userId: 'user2', friendId: 'user1', status: 'accepted', date: '2023-06-15' },
    { id: 'f4', userId: 'user3', friendId: 'user1', status: 'accepted', date: '2023-07-20' },
    { id: 'f5', userId: 'user4', friendId: 'user1', status: 'pending', date: '2023-10-01' },
    { id: 'f6', userId: 'user5', friendId: 'user1', status: 'pending', date: '2023-10-02' }
];

export const mockArticles = [
    {
        id: 'article1',
        title: 'A Importância da Imersão no Aprendizado de Idiomas',
        author: 'Admin',
        language: 'Português',
        category: 'Dicas',
        date: '2023-10-26',
        readTime: 5,
        views: 1250,
        difficulty: 'Fácil',
        featured: true,
        snippet: 'Descubra como a imersão total pode acelerar seu domínio de um novo idioma...',
        content: 'A imersão é um dos métodos mais eficazes para aprender um idioma...',
        image: 'https://placehold.co/800x400/4CAF50/ffffff?text=Imersão'
    },
    // Adicione mais artigos se necessário
];

export const adSpaces = [
    { id: 'space1', name: 'Banner no Topo do Feed', price: 50.00, size: '728x90' },
    { id: 'space2', name: 'Banner na Barra Lateral', price: 25.00, size: '300x250' }
];

export let adSubmissions = [ // Use 'let' se você planeja modificar isso, 'const' se não
    { id: 'adsub1', userId: 'user1', spaceId: 'space1', title: 'Curso de Italiano Rápido', imageUrl: 'https://placehold.co/728x90/FFC107/000000?text=Curso+de+Italiano+Rápido!', link: '#', status: 'pending' },
    { id: 'adsub2', userId: 'user2', spaceId: 'space2', title: 'App de Vocabulário', imageUrl: 'https://placehold.co/300x250/2196F3/ffffff?text=Baixe+Nosso+App', link: '#', status: 'approved' },
];

export const quizDatabase = {
  // ... (Seu quizDatabase completo)
  'Português': [
    { q: 'Qual o sinônimo de "rápido"?', o: ['Lento', 'Veloz', 'Grande'], a: 'Veloz' },
    { q: 'Qual o antônimo de "cheio"?', o: ['Vazio', 'Completo', 'Largo'], a: 'Vazio' }
  ],
  'Inglês': [
    { q: 'What is the opposite of "hot"?', o: ['Cold', 'Warm', 'Cool'], a: 'Cold' },
    { q: 'Which word is a verb?', o: ['Happy', 'Run', 'Quickly'], a: 'Run' }
  ]
};

export const adSenseConfig = {
  publisherId: '',
  adSlots: [
    { id: 'header-ad', name: 'Cabeçalho', size: '728x90', enabled: true },
    { id: 'sidebar-ad', name: 'Barra Lateral', size: '300x250', enabled: true }
  ],
  adFrequency: 3,
  revenueShare: 70,
  autoAds: true
};
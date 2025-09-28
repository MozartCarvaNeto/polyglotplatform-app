import React, { useState, useEffect } from 'react'

const Blog = ({ user, showToast, showModal }) => {
  const [articles, setArticles] = useState([])
  const [filteredArticles, setFilteredArticles] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [languageFilter, setLanguageFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [activeTab, setActiveTab] = useState('recentes')

  useEffect(() => {
    // Simular carregamento de artigos
    const mockArticles = [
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
        content: 'A imersão é um dos métodos mais eficazes para aprender um idioma. Ao se rodear da língua-alvo, seja por meio de filmes, músicas, livros ou conversas com nativos, seu cérebro é constantemente exposto a novos padrões e vocabulário. Isso força uma adaptação e, consequentemente, um aprendizado mais rápido e natural. Tente mudar as configurações de seus dispositivos para o idioma que você está aprendendo, ouça podcasts e tente pensar nesse idioma.',
        image: 'https://placehold.co/800x400/4CAF50/ffffff?text=Imersão'
      },
      {
        id: 'article2',
        title: 'Common English Idioms',
        author: 'João Santos',
        language: 'Inglês',
        category: 'Vocabulário',
        date: '2023-10-20',
        readTime: 7,
        views: 2300,
        difficulty: 'Intermediário',
        featured: false,
        snippet: 'Learn some common English idioms to sound more like a native speaker...',
        content: 'Idioms are expressions whose meaning cannot be deduced from the literal definition of its words. For example, "It\'s raining cats and dogs" means it\'s raining very heavily, not that animals are falling from the sky. Understanding and using idioms will make your English sound more natural. Some popular ones include "break a leg" (good luck), "bite the bullet" (endure a difficult situation), and "hit the road" (leave).',
        image: 'https://placehold.co/300x200/2196F3/ffffff?text=English+Idioms'
      }
    ]
    setArticles(mockArticles)
    setFilteredArticles(mockArticles)
  }, [])

  useEffect(() => {
    filterArticles()
  }, [searchTerm, languageFilter, categoryFilter, activeTab, articles])

  const filterArticles = () => {
    let filtered = [...articles]

    // Filtro de busca
    if (searchTerm) {
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        a.content.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtro de idioma
    if (languageFilter !== 'all') {
      filtered = filtered.filter(a => a.language === languageFilter)
    }

    // Filtro de categoria
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(a => a.category === categoryFilter)
    }

    // Ordenação por abas
    switch (activeTab) {
      case 'populares':
        filtered.sort((a, b) => b.views - a.views)
        break
      case 'destacados':
        filtered = filtered.filter(a => a.featured)
        break
      case 'recentes':
      default:
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
        break
    }

    setFilteredArticles(filtered)
  }

  const featuredArticle = filteredArticles.find(a => a.featured)
  const otherArticles = filteredArticles.filter(a => !a.featured || !featuredArticle)

  const openCreateArticleModal = () => {
    showModal(`
      <div class="bg-white p-6 rounded-lg shadow-xl max-w-2xl mx-auto">
        <h3 class="text-2xl font-bold text-gray-800 mb-6">Criar Novo Artigo</h3>
        <form id="create-article-form" class="space-y-4">
          <div class="flex border-b mb-4">
            <button type="button" class="ai-tab-btn active-tab py-2 px-4 font-semibold" data-tab="ai-gen">Gerar com IA</button>
            <button type="button" class="ai-tab-btn py-2 px-4 font-semibold text-gray-500" data-tab="manual-gen">Escrever Manualmente</button>
          </div>

          <div id="ai-gen" class="ai-tab-content space-y-4">
            <div>
              <label for="ai-prompt" class="block text-sm font-medium text-gray-700">Prompt para a IA</label>
              <textarea id="ai-prompt" rows="3" class="mt-1 block w-full p-2 border border-gray-300 rounded-md" placeholder="Ex: Escreva um artigo sobre 5 dicas para aprender vocabulário em espanhol..."></textarea>
            </div>
            <button type="button" id="generate-with-ai-btn" class="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 font-semibold flex items-center justify-center">
              <i class="fas fa-robot mr-2"></i> Gerar Conteúdo
            </button>
            <p class="text-xs text-center text-gray-500">A IA irá gerar o título, conteúdo e uma imagem.</p>
          </div>
          
          <div id="manual-gen" class="ai-tab-content space-y-4 hidden">
            <div>
              <label for="article-title" class="block text-sm font-medium text-gray-700">Título</label>
              <input type="text" id="article-title" class="mt-1 block w-full p-2 border border-gray-300 rounded-md">
            </div>
            <div>
              <label for="article-image-url" class="block text-sm font-medium text-gray-700">URL da Imagem</label>
              <input type="url" id="article-image-url" class="mt-1 block w-full p-2 border border-gray-300 rounded-md">
            </div>
            <div>
              <label for="article-content" class="block text-sm font-medium text-gray-700">Conteúdo</label>
              <textarea id="article-content" rows="6" class="mt-1 block w-full p-2 border border-gray-300 rounded-md"></textarea>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <label for="article-language" class="block text-sm font-medium text-gray-700">Idioma</label>
              <select id="article-language" class="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                <option value="Português">Português</option>
                <option value="Inglês">Inglês</option>
                <option value="Italiano">Italiano</option>
                <option value="Francês">Francês</option>
                <option value="Japonês">Japonês</option>
              </select>
            </div>
            <div>
              <label for="article-category" class="block text-sm font-medium text-gray-700">Categoria</label>
              <select id="article-category" class="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                <option value="Dicas">Dicas</option>
                <option value="Vocabulário">Vocabulário</option>
                <option value="Cultura">Cultura</option>
                <option value="Gramática">Gramática</option>
                <option value="Escrita">Escrita</option>
              </select>
            </div>
          </div>

          <button type="submit" class="w-full polyglot-gradient text-white py-2 px-4 rounded-md hover:opacity-90 font-semibold">Publicar Artigo</button>
        </form>
      </div>
    `)

    // Adicionar lógica de tabs e submit do formulário
    setTimeout(() => {
      // Lógica das abas
      const modal = document.getElementById('globalModal')
      modal.querySelectorAll('.ai-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          modal.querySelectorAll('.ai-tab-btn').forEach(b => b.classList.remove('active-tab', 'text-gray-500'))
          e.target.classList.add('active-tab')
          modal.querySelectorAll('.ai-tab-btn:not(.active-tab)').forEach(b => b.classList.add('text-gray-500'))

          const tabId = e.target.dataset.tab
          modal.querySelectorAll('.ai-tab-content').forEach(content => content.classList.add('hidden'))
          modal.querySelector(`#${tabId}`).classList.remove('hidden')
        })
      })

      // Lógica do botão "Gerar com IA"
      modal.querySelector('#generate-with-ai-btn').addEventListener('click', () => {
        const prompt = modal.querySelector('#ai-prompt').value
        if (!prompt) {
          showToast('Por favor, insira um prompt para a IA.', 'warning')
          return
        }
        showToast('IA está gerando o conteúdo...', 'info')
        // Simulação de chamada de API
        setTimeout(() => {
          modal.querySelector('#article-title').value = `Artigo gerado por IA sobre "${prompt.substring(0, 20)}..."`
          modal.querySelector('#article-content').value = `Este é um conteúdo gerado por IA com base no seu prompt: "${prompt}".\n\nA IA desenvolveu vários parágrafos sobre o assunto, cobrindo os pontos principais de forma clara e concisa para ajudar no aprendizado de idiomas.`
          modal.querySelector('#article-image-url').value = `https://placehold.co/800x400/8A2BE2/ffffff?text=Gerado+por+IA`
          
          // Muda para a aba manual para mostrar o conteúdo gerado
          modal.querySelector('.ai-tab-btn[data-tab="manual-gen"]').click()
          showToast('Conteúdo gerado com sucesso!', 'success')
        }, 2000)
      })

      // Lógica de envio do formulário
      modal.querySelector('#create-article-form').addEventListener('submit', (e) => {
        e.preventDefault()
        showToast('Artigo publicado com sucesso!', 'success')
        window.hideModal()
      })
    }, 100)
  }

  const readArticle = (article) => {
    showModal(`
      <div class="max-h-[80vh] overflow-y-auto pr-2">
        <img src="${article.image}" alt="${article.title}" class="w-full h-72 rounded-lg mb-4 object-cover">
        <div class="flex items-center space-x-2 mb-2">
          <span class="text-sm font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">${article.language}</span>
          <span class="text-sm font-semibold px-2 py-1 rounded-full bg-purple-100 text-purple-800">${article.category}</span>
          <span class="text-sm font-semibold px-2 py-1 rounded-full bg-green-100 text-green-800">${article.difficulty}</span>
        </div>
        <h2 class="text-3xl font-bold mb-3">${article.title}</h2>
        <p class="text-gray-600 text-sm mb-4">Por ${article.author} | Publicado em: ${article.date}</p>
        <p class="text-gray-700 leading-relaxed">${article.content.replace(/\n/g, '<br>')}</p>
      </div>
    `)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Nosso Blog</h2>
        <button 
          onClick={openCreateArticleModal}
          className="polyglot-gradient text-white font-semibold py-2 px-5 rounded-lg shadow-md hover:opacity-90 transition duration-300 flex items-center"
        >
          <i className="fas fa-plus mr-2"></i> Criar Artigo
        </button>
      </div>

      {featuredArticle && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden grid md:grid-cols-2 items-center">
          <img src={featuredArticle.image} alt={featuredArticle.title} className="w-full h-full object-cover" />
          <div className="p-8">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">{featuredArticle.language}</span>
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-purple-100 text-purple-800">{featuredArticle.category}</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">{featuredArticle.title}</h3>
            <p className="text-gray-600 mb-4">{featuredArticle.snippet}</p>
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <span>Por {featuredArticle.author}</span>
              <span className="mx-2">•</span>
              <span>{featuredArticle.date}</span>
            </div>
            <button 
              className="font-semibold text-purple-600 hover:underline"
              onClick={() => readArticle(featuredArticle)}
            >
              Ler Artigo Completo &rarr;
            </button>
          </div>
        </div>
      )}
      
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex space-x-1 p-1 bg-gray-100 rounded-lg">
            <button 
              className={`blog-nav-tab px-4 py-2 rounded-md font-medium text-sm ${activeTab === 'recentes' ? 'active-tab bg-white shadow' : ''}`}
              onClick={() => setActiveTab('recentes')}
            >
              Recentes
            </button>
            <button 
              className={`blog-nav-tab px-4 py-2 rounded-md font-medium text-sm ${activeTab === 'populares' ? 'active-tab bg-white shadow' : ''}`}
              onClick={() => setActiveTab('populares')}
            >
              Populares
            </button>
            <button 
              className={`blog-nav-tab px-4 py-2 rounded-md font-medium text-sm ${activeTab === 'destacados' ? 'active-tab bg-white shadow' : ''}`}
              onClick={() => setActiveTab('destacados')}
            >
              Destacados
            </button>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar artigos..." 
              className="p-2 border rounded-md focus:ring-purple-500 focus:border-purple-500"
            />
            <select 
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="all">Todos Idiomas</option>
              <option value="Português">Português</option>
              <option value="Inglês">Inglês</option>
              <option value="Italiano">Italiano</option>
              <option value="Francês">Francês</option>
              <option value="Japonês">Japonês</option>
            </select>
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="all">Todas Categorias</option>
              <option value="Dicas">Dicas</option>
              <option value="Vocabulário">Vocabulário</option>
              <option value="Cultura">Cultura</option>
              <option value="Gramática">Gramática</option>
              <option value="Escrita">Escrita</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {otherArticles.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500">Nenhum artigo encontrado com os filtros selecionados.</p>
          </div>
        ) : (
          otherArticles.map(article => (
            <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">{article.language}</span>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-purple-100 text-purple-800">{article.category}</span>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-800">{article.difficulty}</span>
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2 h-14 overflow-hidden">{article.title}</h4>
                <p className="text-sm text-gray-600 h-16 overflow-hidden">{article.snippet}</p>
                <div className="flex justify-between items-center text-xs text-gray-500 mt-4 pt-3 border-t">
                  <span><i className="fas fa-eye mr-1"></i> {article.views.toLocaleString()}</span>
                  <span><i className="fas fa-clock mr-1"></i> {article.readTime} min de leitura</span>
                  <button 
                    className="font-semibold text-purple-600 hover:underline"
                    onClick={() => readArticle(article)}
                  >
                    Ler Mais
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Blog
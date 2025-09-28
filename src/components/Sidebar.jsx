import React from 'react'

const Sidebar = ({ currentTab, setCurrentTab, isAdmin, user }) => {
  const navItems = [
    { id: 'feed', icon: 'fas fa-home', label: 'Feed', color: 'text-blue-600' },
    { id: 'blog', icon: 'fas fa-blog', label: 'Blog', color: 'text-purple-600' },
    { id: 'quizzes', icon: 'fas fa-question-circle', label: 'Quizzes Interativos', color: 'text-green-600' },
    { id: 'minigames', icon: 'fas fa-gamepad', label: 'Minigames', color: 'text-red-600' },
    { id: 'conversation-club', icon: 'fas fa-comments', label: 'Clube de Conversação', color: 'text-yellow-600' },
    { id: 'friends-chat', icon: 'fas fa-user-friends', label: 'Chat com Amigos', color: 'text-indigo-600' },
    { id: 'communities', icon: 'fas fa-users', label: 'Comunidades', color: 'text-teal-600' },
    { id: 'profile', icon: 'fas fa-user', label: 'Meu Perfil', color: 'text-pink-600' },
    { id: 'friends', icon: 'fas fa-user-friends', label: 'Amigos', color: 'text-green-600' },
  ]

  return (
    <aside className="w-64 bg-white shadow-lg rounded-lg p-4 ml-4 sticky top-[88px] self-start h-[calc(100vh-104px)] overflow-y-auto mobile-full-width mobile-hidden">
      <nav className="space-y-2">
        <a 
          href="https://lovable.dev/projects/641a9a5f-b99d-46b1-8120-37664aa16fb9" 
          target="_blank" 
          rel="noopener noreferrer"
          className="nav-item flex items-center p-3 rounded-lg text-white font-bold polyglot-gradient polyglot-plus-glow transition-transform hover:scale-105 duration-300"
        >
          <i className="fas fa-star mr-3 text-yellow-300"></i>
          <span>Polyglot Plus</span>
        </a>
        
        <hr className="my-3 border-gray-200" />
        
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item flex items-center p-3 rounded-md text-gray-700 hover:bg-blue-50 transition duration-200 w-full text-left ${
              currentTab === item.id ? 'active-tab' : ''
            }`}
            onClick={() => setCurrentTab(item.id)}
          >
            <i className={`${item.icon} mr-3 ${item.color}`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
        
        <hr className="my-4 border-gray-200" />
        
        <div className="special-links">
          <button
            className="nav-item flex items-center p-3 rounded-md text-gray-700 hover:bg-blue-50 transition duration-200 w-full text-left"
            onClick={() => setCurrentTab('create-ad')}
          >
            <i className="fas fa-bullhorn mr-3 text-orange-500"></i>
            <span className="font-medium">Criar Anúncio</span>
          </button>
          
          {isAdmin && (
            <button
              className="nav-item flex items-center p-3 rounded-md text-gray-700 hover:bg-blue-50 transition duration-200 w-full text-left"
              onClick={() => setCurrentTab('admin-panel')}
            >
              <i className="fas fa-tools mr-3 text-gray-600"></i>
              <span className="font-medium">Painel Administrativo</span>
            </button>
          )}
        </div>
      </nav>
      
      <div className="mt-6 p-3 bg-gray-100 rounded-md text-sm text-gray-600 break-words">
        <p className="font-semibold">Seu ID de Usuário:</p>
        <p>{user?.uid || 'Carregando...'}</p>
        <p className="mt-1">{user?.email ? `Email: ${user.email}` : 'Não logado com email.'}</p>
      </div>
    </aside>
  )
}

export default Sidebar
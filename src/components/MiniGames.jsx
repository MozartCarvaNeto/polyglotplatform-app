import React, { useState } from 'react'

const MiniGames = ({ user, showToast, showModal }) => {
  const games = [
    {
      id: 1,
      name: 'Jogo da Memória',
      description: 'Combine palavras com suas traduções',
      icon: 'fas fa-brain',
      color: 'from-blue-400 to-purple-500',
      status: 'available'
    },
    {
      id: 2,
      name: 'Forca de Palavras',
      description: 'Adivinhe a palavra antes de ser enforcado',
      icon: 'fas fa-ghost',
      color: 'from-green-400 to-blue-500',
      status: 'available'
    },
    {
      id: 3,
      name: 'Quiz Rápido',
      description: 'Responda o máximo em 60 segundos',
      icon: 'fas fa-bolt',
      color: 'from-red-400 to-pink-500',
      status: 'coming-soon'
    }
  ]

  const startGame = (game) => {
    if (game.status === 'coming-soon') {
      showToast(`${game.name} estará disponível em breve!`, 'info')
      return
    }
    
    showModal(`
      <div class="bg-white p-6 rounded-lg shadow-xl max-w-md mx-auto text-center">
        <div class="w-16 h-16 bg-gradient-to-r ${game.color} rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="${game.icon} text-white text-2xl"></i>
        </div>
        <h3 class="text-xl font-bold text-gray-800 mb-2">${game.name}</h3>
        <p class="text-gray-600 mb-4">${game.description}</p>
        <p class="text-sm text-gray-500 mb-4">Este jogo será implementado em breve!</p>
        <button onclick="window.hideModal && window.hideModal()" class="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition duration-200">
          Entendido
        </button>
      </div>
    `)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Minigames Educativos</h2>
      <p className="text-gray-600">Aprenda idiomas de forma divertida com nossos jogos educativos!</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map(game => (
          <div key={game.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <div className={`h-48 bg-gradient-to-r ${game.color} flex items-center justify-center`}>
              <i className={`${game.icon} text-white text-6xl`}></i>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-gray-800">{game.name}</h3>
                {game.status === 'coming-soon' && (
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Em Breve</span>
                )}
              </div>
              <p className="text-gray-600 mb-4">{game.description}</p>
              <button 
                onClick={() => startGame(game)}
                className={`w-full py-2 px-4 rounded-lg transition duration-200 ${
                  game.status === 'available' 
                    ? 'bg-purple-600 text-white hover:bg-purple-700' 
                    : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                }`}
              >
                <i className="fas fa-play mr-2"></i>
                {game.status === 'available' ? 'Jogar' : 'Em Breve'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MiniGames
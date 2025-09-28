import React, { useState, useEffect } from 'react'
import { mockUsers, mockFriendships } from '../utils/constants'

const Friends = ({ user, showToast }) => {
  const [currentTab, setCurrentTab] = useState('all')
  const [friends, setFriends] = useState([])
  const [pendingRequests, setPendingRequests] = useState([])
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    // Simular carregamento de dados
    loadFriendsData()
  }, [user])

  const loadFriendsData = () => {
    // Amigos atuais
    const currentUser = mockUsers.find(u => u.id === user?.uid)
    const friendList = mockUsers.filter(u => 
      u.id !== user?.uid && currentUser?.friends?.includes(u.id)
    )
    setFriends(friendList)

    // Solicitações pendentes
    const pending = mockFriendships
      .filter(f => f.friendId === user?.uid && f.status === 'pending')
      .map(f => mockUsers.find(u => u.id === f.userId))
      .filter(Boolean)
    setPendingRequests(pending)

    // Sugestões (usuários que não são amigos nem têm solicitações pendentes)
    const friendIds = currentUser?.friends || []
    const pendingIds = pending.map(u => u.id)
    const suggested = mockUsers
      .filter(u => u.id !== user?.uid && !friendIds.includes(u.id) && !pendingIds.includes(u.id))
      .slice(0, 5)
    setSuggestions(suggested)
  }

  const sendFriendRequest = (friendId) => {
    showToast('Solicitação de amizade enviada!', 'success')
    // Aqui você implementaria a lógica para enviar a solicitação
  }

  const acceptFriendRequest = (friendId) => {
    showToast('Solicitação de amizade aceita!', 'success')
    // Atualizar a lista
    setPendingRequests(pendingRequests.filter(u => u.id !== friendId))
    setFriends([...friends, mockUsers.find(u => u.id === friendId)])
  }

  const declineFriendRequest = (friendId) => {
    showToast('Solicitação de amizade recusada.', 'info')
    setPendingRequests(pendingRequests.filter(u => u.id !== friendId))
  }

  const removeFriend = (friendId) => {
    if (window.confirm('Tem certeza que deseja remover este amigo?')) {
      showToast('Amigo removido com sucesso.', 'info')
      setFriends(friends.filter(u => u.id !== friendId))
    }
  }

  const renderAllFriends = () => {
    if (friends.length === 0) {
      return (
        <div className="text-center py-12">
          <i className="fas fa-user-friends text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-600">Você ainda não tem amigos</h3>
          <p className="text-gray-500 mt-2">Conecte-se com outros aprendizes de idiomas!</p>
          <button 
            className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-200"
            onClick={() => setCurrentTab('suggestions')}
          >
            Ver sugestões de amigos
          </button>
        </div>
      )
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {friends.map(friend => (
          <div key={friend.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-blue-400 to-purple-500"></div>
            <div className="p-4 text-center -mt-16">
              <img src={friend.avatar} alt={friend.name} className="w-24 h-24 rounded-full border-4 border-white mx-auto shadow-lg" />
              <h4 className="text-lg font-semibold mt-2">{friend.name}</h4>
              <p className="text-gray-600 text-sm">{friend.bio || 'Usuário da Polyglot Platform'}</p>
              <div className="mt-3 flex justify-center space-x-2">
                <button 
                  className="bg-purple-600 text-white px-3 py-1 text-sm rounded hover:bg-purple-700"
                  onClick={() => showToast(`Visualizando perfil de ${friend.name}`, 'info')}
                >
                  <i className="fas fa-eye mr-1"></i> Ver Perfil
                </button>
                <button 
                  className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600"
                  onClick={() => removeFriend(friend.id)}
                >
                  <i className="fas fa-user-times mr-1"></i> Remover
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const renderPendingRequests = () => {
    if (pendingRequests.length === 0) {
      return (
        <div className="text-center py-12">
          <i className="fas fa-inbox text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-600">Nenhuma solicitação pendente</h3>
          <p className="text-gray-500 mt-2">Quando você receber solicitações de amizade, elas aparecerão aqui.</p>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {pendingRequests.map(user => (
          <div key={user.id} className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between">
            <div className="flex items-center">
              <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full mr-4" />
              <div>
                <h4 className="font-semibold">{user.name}</h4>
                <p className="text-gray-600 text-sm">{user.bio || 'Usuário da Polyglot Platform'}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button 
                className="bg-green-500 text-white px-3 py-1 text-sm rounded hover:bg-green-600"
                onClick={() => acceptFriendRequest(user.id)}
              >
                <i className="fas fa-check mr-1"></i> Aceitar
              </button>
              <button 
                className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600"
                onClick={() => declineFriendRequest(user.id)}
              >
                <i className="fas fa-times mr-1"></i> Recusar
              </button>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const renderSuggestions = () => {
    if (suggestions.length === 0) {
      return (
        <div className="text-center py-12">
          <i className="fas fa-users text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-600">Não há sugestões no momento</h3>
          <p className="text-gray-500 mt-2">Novas sugestões aparecerão conforme mais usuários se juntarem à plataforma.</p>
        </div>
      )
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {suggestions.map(user => (
          <div key={user.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-green-400 to-blue-500"></div>
            <div className="p-4 text-center -mt-16">
              <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-white mx-auto shadow-lg" />
              <h4 className="text-lg font-semibold mt-2">{user.name}</h4>
              <p className="text-gray-600 text-sm">{user.bio || 'Usuário da Polyglot Platform'}</p>
              <div className="mt-3">
                <button 
                  className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
                  onClick={() => sendFriendRequest(user.id)}
                >
                  <i className="fas fa-user-plus mr-1"></i> Adicionar Amigo
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const renderTabContent = () => {
    switch (currentTab) {
      case 'all':
        return renderAllFriends()
      case 'requests':
        return renderPendingRequests()
      case 'suggestions':
        return renderSuggestions()
      default:
        return renderAllFriends()
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Amigos</h2>
      
      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button 
              className={`friends-tab py-4 px-1 border-b-2 font-medium text-sm ${currentTab === 'all' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              onClick={() => setCurrentTab('all')}
            >
              Todos os Amigos ({friends.length})
            </button>
            <button 
              className={`friends-tab py-4 px-1 border-b-2 font-medium text-sm ${currentTab === 'requests' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              onClick={() => setCurrentTab('requests')}
            >
              Solicitações ({pendingRequests.length})
            </button>
            <button 
              className={`friends-tab py-4 px-1 border-b-2 font-medium text-sm ${currentTab === 'suggestions' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              onClick={() => setCurrentTab('suggestions')}
            >
              Sugestões
            </button>
          </nav>
        </div>
        
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default Friends
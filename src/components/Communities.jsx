import React, { useState, useEffect } from 'react'

const Communities = ({ user, showToast, showModal }) => {
  const [communities, setCommunities] = useState([])
  const [userCommunities, setUserCommunities] = useState([])

  useEffect(() => {
    // Simular carregamento de comunidades
    const mockCommunities = [
      { id: 'comm1', name: 'Aprendizes de Inglês', language: 'Inglês', members: 245, image: 'https://placehold.co/300x200/4CAF50/ffffff?text=English', description: 'Comunidade para praticar e aprender inglês juntos!' },
      { id: 'comm2', name: 'Amantes do Francês', language: 'Francês', members: 128, image: 'https://placehold.co/300x200/2196F3/ffffff?text=Français', description: 'Vive la langue française! Pratiquons ensemble.' },
      { id: 'comm3', name: 'Español para Todos', language: 'Espanhol', members: 189, image: 'https://placehold.co/300x200/FFC107/ffffff?text=Español', description: '¡Hablemos español! Comunidad para todos los niveles.' },
      { id: 'comm4', name: 'Deutsch Lernende', language: 'Alemão', members: 95, image: 'https://placehold.co/300x200/607D8B/ffffff?text=Deutsch', description: 'Gemeinschaft für Deutschlernende aller Stufen.' },
      { id: 'comm5', name: 'Italiano Insieme', language: 'Italiano', members: 76, image: 'https://placehold.co/300x200/E91E63/ffffff?text=Italiano', description: 'Impariamo l\'italiano insieme!' },
      { id: 'comm6', name: '日本語の学習者', language: 'Japonês', members: 112, image: 'https://placehold.co/300x200/9C27B0/ffffff?text=日本語', description: '日本語を一緒に学びましょう！' }
    ]
    setCommunities(mockCommunities)
    setUserCommunities(['comm1', 'comm3'])
  }, [])

  const joinCommunity = (communityId) => {
    if (!userCommunities.includes(communityId)) {
      setUserCommunities([...userCommunities, communityId])
      // Atualizar contador de membros
      setCommunities(communities.map(comm => 
        comm.id === communityId ? { ...comm, members: comm.members + 1 } : comm
      ))
      showToast(`Você entrou na comunidade ${communities.find(c => c.id === communityId)?.name}!`, 'success')
    }
  }

  const leaveCommunity = (communityId) => {
    setUserCommunities(userCommunities.filter(id => id !== communityId))
    // Atualizar contador de membros
    setCommunities(communities.map(comm => 
      comm.id === communityId ? { ...comm, members: Math.max(0, comm.members - 1) } : comm
    ))
    showToast(`Você saiu da comunidade ${communities.find(c => c.id === communityId)?.name}.`, 'info')
  }

  const openCreateCommunityModal = () => {
    showModal(`
      <div class="bg-white p-6 rounded-lg shadow-xl max-w-md mx-auto">
        <h3 class="text-2xl font-bold text-gray-800 mb-6">Criar Nova Comunidade</h3>
        <form id="create-community-form" class="space-y-4">
          <div>
            <label for="community-name" class="block text-sm font-medium text-gray-700">Nome da Comunidade</label>
            <input type="text" id="community-name" class="mt-1 block w-full p-2 border border-gray-300 rounded-md" required>
          </div>
          <div>
            <label for="community-language" class="block text-sm font-medium text-gray-700">Idioma da Comunidade</label>
            <select id="community-language" class="mt-1 block w-full p-2 border border-gray-300 rounded-md" required>
              <option value="Português">Português</option>
              <option value="Inglês">Inglês</option>
              <option value="Espanhol">Espanhol</option>
              <option value="Francês">Francês</option>
              <option value="Alemão">Alemão</option>
              <option value="Italiano">Italiano</option>
              <option value="Japonês">Japonês</option>
              <option value="Mandarim">Mandarim</option>
            </select>
          </div>
          <div>
            <label for="community-description" class="block text-sm font-medium text-gray-700">Descrição</label>
            <textarea id="community-description" rows="3" class="mt-1 block w-full p-2 border border-gray-300 rounded-md" required></textarea>
          </div>
          <div>
            <label for="community-image" class="block text-sm font-medium text-gray-700">URL da Imagem</label>
            <input type="url" id="community-image" class="mt-1 block w-full p-2 border border-gray-300 rounded-md" placeholder="https://example.com/image.jpg">
          </div>
          <div class="flex justify-end space-x-2 pt-4">
            <button type="button" onclick="window.hideModal()" class="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">Cancelar</button>
            <button type="submit" class="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">Criar Comunidade</button>
          </div>
        </form>
      </div>
    `)

    setTimeout(() => {
      const form = document.getElementById('create-community-form')
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault()
          const name = document.getElementById('community-name').value
          showToast(`Comunidade "${name}" criada com sucesso!`, 'success')
          window.hideModal()
        })
      }
    }, 100)
  }

  const userCommunityList = communities.filter(comm => userCommunities.includes(comm.id))
  const otherCommunities = communities.filter(comm => !userCommunities.includes(comm.id))

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Comunidades</h2>
        <button 
          onClick={openCreateCommunityModal}
          className="polyglot-gradient text-white font-semibold py-2 px-5 rounded-lg shadow-md hover:opacity-90 transition duration-300"
        >
          <i className="fas fa-plus mr-2"></i>Criar Comunidade
        </button>
      </div>

      {/* Minhas Comunidades */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Minhas Comunidades</h3>
        {userCommunityList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userCommunityList.map(community => (
              <div key={community.id} className="border rounded-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
                <img src={community.image} alt={community.name} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800">{community.name}</h4>
                    <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">{community.language}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{community.description}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span><i className="fas fa-users mr-1"></i> {community.members} membros</span>
                    <button 
                      className="text-red-600 hover:text-red-800"
                      onClick={() => leaveCommunity(community.id)}
                    >
                      <i className="fas fa-sign-out-alt mr-1"></i>Sair
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <i className="fas fa-users text-4xl text-gray-300 mb-4"></i>
            <h4 className="text-lg font-semibold text-gray-600">Você ainda não participa de nenhuma comunidade</h4>
            <p className="text-gray-500">Junte-se a uma comunidade para conectar-se com outros aprendizes!</p>
          </div>
        )}
      </div>

      {/* Todas as Comunidades */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Descobrir Comunidades</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherCommunities.map(community => (
            <div key={community.id} className="border rounded-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
              <img src={community.image} alt={community.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">{community.name}</h4>
                  <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">{community.language}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{community.description}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span><i className="fas fa-users mr-1"></i> {community.members} membros</span>
                  <button 
                    className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition duration-200"
                    onClick={() => joinCommunity(community.id)}
                  >
                    <i className="fas fa-plus mr-1"></i>Entrar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Communities
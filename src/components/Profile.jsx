import React, { useState, useEffect } from 'react'
import { mockUsers, mockPosts } from '../utils/constants'

const Profile = ({ user, showToast, showModal }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [userPosts, setUserPosts] = useState([])

  useEffect(() => {
    const userData = mockUsers.find(u => u.id === user?.uid) || {
      id: user?.uid,
      name: user?.displayName || 'Usuário',
      avatar: `https://placehold.co/40x40/843FA8/ffffff?text=${user?.displayName?.charAt(0) || 'U'}`,
      email: user?.email || 'Não informado',
      bio: 'Usuário da Polyglot Platform',
      location: 'Não informado',
      nativeLanguage: 'Português',
      learningLanguages: [],
      friends: [],
      posts: 0,
      joined: new Date().toISOString().split('T')[0]
    }
    setCurrentUser(userData)

    // Filtrar posts do usuário
    const posts = mockPosts.filter(post => post.userId === user?.uid)
    setUserPosts(posts)
  }, [user])

  const handleEditProfile = () => {
    showModal(`
      <div class="bg-white p-6 rounded-lg shadow-xl max-w-2xl mx-auto w-full">
        <h3 class="text-2xl font-bold text-gray-800 mb-6">Editar Perfil</h3>
        <form id="edit-profile-form" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label for="edit-name" class="block text-sm font-medium text-gray-700">Nome</label>
              <input type="text" id="edit-name" value="${currentUser?.name}" class="mt-1 block w-full p-2 border border-gray-300 rounded-md" required>
            </div>
            <div>
              <label for="edit-email" class="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="edit-email" value="${currentUser?.email}" class="mt-1 block w-full p-2 border border-gray-300 rounded-md" required>
            </div>
          </div>
          <div>
            <label for="edit-bio" class="block text-sm font-medium text-gray-700">Biografia</label>
            <textarea id="edit-bio" rows="3" class="mt-1 block w-full p-2 border border-gray-300 rounded-md">${currentUser?.bio}</textarea>
          </div>
          <div>
            <label for="edit-location" class="block text-sm font-medium text-gray-700">Localização</label>
            <input type="text" id="edit-location" value="${currentUser?.location}" class="mt-1 block w-full p-2 border border-gray-300 rounded-md">
          </div>
          <div>
            <label for="edit-native-language" class="block text-sm font-medium text-gray-700">Idioma Nativo</label>
            <select id="edit-native-language" class="mt-1 block w-full p-2 border border-gray-300 rounded-md">
              <option value="Português" ${currentUser?.nativeLanguage === 'Português' ? 'selected' : ''}>Português</option>
              <option value="Inglês" ${currentUser?.nativeLanguage === 'Inglês' ? 'selected' : ''}>Inglês</option>
              <option value="Espanhol" ${currentUser?.nativeLanguage === 'Espanhol' ? 'selected' : ''}>Espanhol</option>
              <option value="Francês" ${currentUser?.nativeLanguage === 'Francês' ? 'selected' : ''}>Francês</option>
              <option value="Italiano" ${currentUser?.nativeLanguage === 'Italiano' ? 'selected' : ''}>Italiano</option>
              <option value="Alemão" ${currentUser?.nativeLanguage === 'Alemão' ? 'selected' : ''}>Alemão</option>
              <option value="Japonês" ${currentUser?.nativeLanguage === 'Japonês' ? 'selected' : ''}>Japonês</option>
              <option value="Mandarim" ${currentUser?.nativeLanguage === 'Mandarim' ? 'selected' : ''}>Mandarim</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Idiomas que Está Aprendendo</label>
            <div class="mt-2 space-y-2">
              ${['Inglês', 'Espanhol', 'Francês', 'Italiano', 'Alemão', 'Japonês', 'Mandarim', 'Coreano'].map(lang => `
                <label class="inline-flex items-center mr-4">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-purple-600" value="${lang}" 
                    ${currentUser?.learningLanguages?.includes(lang) ? 'checked' : ''}>
                  <span class="ml-2">${lang}</span>
                </label>
              `).join('')}
            </div>
          </div>
          <div class="flex justify-end space-x-2 pt-4">
            <button type="button" onclick="window.hideModal()" class="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">Cancelar</button>
            <button type="submit" class="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">Salvar Alterações</button>
          </div>
        </form>
      </div>
    `)

    // Adicionar evento de submit ao formulário
    setTimeout(() => {
      const form = document.getElementById('edit-profile-form')
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault()
          // Aqui você atualizaria o perfil do usuário
          showToast('Perfil atualizado com sucesso!', 'success')
          window.hideModal()
        })
      }
    }, 100)
  }

  if (!currentUser) {
    return <div>Carregando...</div>
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-purple-400 to-pink-500"></div>
        <div className="px-6 py-4 flex flex-col md:flex-row items-start md:items-center">
          <div className="relative -mt-16 md:-mt-20">
            <img id="profile-avatar" src={currentUser.avatar} alt={`Avatar de ${currentUser.name}`} className="w-32 h-32 rounded-full border-4 border-white shadow-lg" />
            <label htmlFor="avatar-upload" className="absolute bottom-2 right-2 bg-purple-600 text-white p-2 rounded-full cursor-pointer hover:bg-purple-700 transition duration-200">
              <i className="fas fa-camera"></i>
            </label>
            <input type="file" id="avatar-upload" accept="image/*" className="hidden" />
          </div>
          <div className="mt-4 md:mt-0 md:ml-6 flex-1">
            <h2 className="text-2xl font-bold text-gray-800">{currentUser.name}</h2>
            <p className="text-gray-600">{currentUser.bio}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{currentUser.nativeLanguage} Nativo</span>
              {currentUser.learningLanguages.map(lang => (
                <span key={lang} className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">Aprendendo {lang}</span>
              ))}
            </div>
          </div>
          <button 
            onClick={handleEditProfile}
            className="mt-4 md:mt-0 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-200"
          >
            <i className="fas fa-edit mr-2"></i>Editar Perfil
          </button>
        </div>
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex justify-around text-center">
            <div>
              <p className="text-2xl font-bold text-gray-800">{currentUser.posts}</p>
              <p className="text-gray-600">Publicações</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{currentUser.friends.length}</p>
              <p className="text-gray-600">Amigos</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{userPosts.length}</p>
              <p className="text-gray-600">Posts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{new Date().getFullYear() - new Date(currentUser.joined).getFullYear()}</p>
              <p className="text-gray-600">Anos na Plataforma</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Informações</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <i className="fas fa-map-marker-alt text-gray-400 mr-2"></i>
                <span>{currentUser.location}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-envelope text-gray-400 mr-2"></i>
                <span>{currentUser.email}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-calendar text-gray-400 mr-2"></i>
                <span>Membro desde {new Date(currentUser.joined).toLocaleDateString('pt-BR')}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-800">Amigos</h3>
              <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">{currentUser.friends.length}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {mockUsers
                .filter(friend => currentUser.friends.includes(friend.id))
                .slice(0, 6)
                .map(friend => (
                  <div key={friend.id} className="text-center">
                    <img src={friend.avatar} alt={friend.name} className="w-12 h-12 rounded-full mx-auto" />
                    <p className="text-xs mt-1 truncate">{friend.name.split(' ')[0]}</p>
                  </div>
                ))
              }
              {currentUser.friends.length > 6 && (
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mx-auto">
                    <span className="text-xs font-semibold">+{currentUser.friends.length - 6}</span>
                  </div>
                  <p className="text-xs mt-1">Ver todos</p>
                </div>
              )}
            </div>
            <button className="w-full mt-3 text-purple-600 font-semibold hover:underline">
              Ver todos os amigos
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white p-4 rounded-lg shadow-md mb-6">
            <div className="flex items-center">
              <img src={currentUser.avatar} alt="Avatar" className="w-10 h-10 rounded-full mr-3" />
              <input 
                type="text" 
                placeholder={`No que você está pensando, ${currentUser.name}?`} 
                className="flex-1 p-2 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
            <div className="flex justify-around border-t border-gray-200 pt-3 mt-3">
              <button className="flex items-center text-red-500 font-medium px-4 py-2 rounded-md hover:bg-red-50 transition duration-200">
                <i className="fas fa-video mr-2"></i> Vídeo
              </button>
              <button className="flex items-center text-green-500 font-medium px-4 py-2 rounded-md hover:bg-green-50 transition duration-200">
                <i className="fas fa-image mr-2"></i> Foto
              </button>
              <button className="flex items-center text-blue-500 font-medium px-4 py-2 rounded-md hover:bg-blue-50 transition duration-200">
                <i className="fas fa-plus-circle mr-2"></i> Postar
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {userPosts.length === 0 ? (
              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <i className="fas fa-edit text-4xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-600">Você ainda não fez nenhuma publicação</h3>
                <p className="text-gray-500 mt-2">Compartilhe suas experiências de aprendizado com a comunidade!</p>
              </div>
            ) : (
              userPosts.map(post => (
                <div key={post.id} className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex items-center mb-3">
                    <img src={post.user.avatar} alt={`Avatar de ${post.user.name}`} className="rounded-full w-10 h-10 mr-3" />
                    <div>
                      <p className="font-semibold text-gray-800">{post.user.name}</p>
                      <p className="text-sm text-gray-500">{post.timestamp}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{post.content}</p>
                  {post.image && (
                    <img src={post.image} alt="Imagem do Post" className="w-full h-auto rounded-lg mt-3 object-cover max-h-96" />
                  )}
                  <div className="flex items-center justify-between border-t border-gray-200 pt-3 mt-3 text-gray-600 text-sm">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center hover:text-purple-600 transition duration-200">
                        <i className="fas fa-heart mr-1"></i> {post.likes} Curtidas
                      </button>
                      <button className="flex items-center hover:text-purple-600 transition duration-200">
                        <i className="fas fa-comment mr-1"></i> {post.comments} Comentários
                      </button>
                    </div>
                    <button className="flex items-center hover:text-purple-600 transition duration-200">
                      <i className="fas fa-share mr-1"></i> Compartilhar
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
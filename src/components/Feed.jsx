import React, { useState, useEffect } from 'react'
import { mockPosts, mockUsers } from '../utils/constants'

const Feed = ({ user, showToast }) => {
  const [posts, setPosts] = useState([])
  const [feedType, setFeedType] = useState('all')

  useEffect(() => {
    // Simular carregamento de posts
    setPosts(mockPosts)
  }, [])

  const getCurrentUser = () => {
    return mockUsers.find(u => u.id === user?.uid) || {
      id: user?.uid,
      name: user?.displayName || 'Usuário',
      avatar: `https://placehold.co/40x40/843FA8/ffffff?text=${user?.displayName?.charAt(0) || 'U'}`,
      bio: 'Usuário da Polyglot Platform'
    }
  }

  const renderPosts = () => {
    let postsToShow = posts
    
    if (feedType === 'friends') {
      const currentUser = getCurrentUser()
      postsToShow = posts.filter(post => 
        currentUser.friends?.includes(post.userId) || post.userId === user?.uid
      )
    }

    return postsToShow.map(post => (
      <div key={post.id} className="bg-white p-4 rounded-lg shadow-md mb-4">
        <div className="flex items-center mb-3">
          <img src={post.user.avatar} alt={post.user.name} className="rounded-full w-10 h-10 mr-3" />
          <div>
            <p className="font-semibold text-gray-800">{post.user.name}</p>
            <p className="text-sm text-gray-500">{post.timestamp}</p>
          </div>
        </div>
        <p className="text-gray-700 mb-3">{post.content}</p>
        {post.image && (
          <img src={post.image} alt="Post" className="w-full h-auto rounded-lg mt-3 object-cover max-h-96" />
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
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="polyglot-gradient p-6 rounded-lg shadow-md text-white">
        <div className="flex items-center">
          <img src="https://storage.googleapis.com/generate_code_file_contents/Logo.jpg" alt="Logo Polyglot" className="h-10 w-10 mr-4" />
          <div>
            <h2 className="text-xl font-bold">Bem-vindo ao Polyglot Platform! <i className="fas fa-globe-americas ml-2"></i></h2>
            <p className="text-sm">Conecte-se com outros aprendizes de idiomas ao redor do mundo</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-1 rounded-lg shadow-md flex">
        <button 
          className={`feed-tab flex-1 py-2 text-center font-medium rounded-md ${feedType === 'all' ? 'active polyglot-gradient text-white' : ''}`}
          onClick={() => setFeedType('all')}
        >
          Feed Geral
        </button>
        <button 
          className={`feed-tab flex-1 py-2 text-center font-medium rounded-md ${feedType === 'friends' ? 'active polyglot-gradient text-white' : ''}`}
          onClick={() => setFeedType('friends')}
        >
          Feed de Amigos
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex items-center mb-4">
          <img src={getCurrentUser().avatar} alt="Avatar" className="rounded-full w-10 h-10 mr-3" />
          <input 
            type="text" 
            placeholder={`No que você está pensando, ${getCurrentUser().name}?`}
            className="flex-1 p-2 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
        </div>
        <div className="flex justify-around border-t border-gray-200 pt-3">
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

      <div className="posts-container space-y-6">
        {renderPosts()}
      </div>
    </div>
  )
}

export default Feed
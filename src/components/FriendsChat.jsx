import React, { useState, useEffect } from 'react'

const FriendsChat = ({ user, showToast }) => {
  const [chats, setChats] = useState([])
  const [activeChat, setActiveChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')

  useEffect(() => {
    // Simular carregamento de chats
    const mockChats = [
      { id: 'chat1', userId: 'user2', userName: 'João Santos', lastMessage: 'Oi, como vai o aprendizado?', timestamp: '10:15', unread: 0 },
      { id: 'chat2', userId: 'user3', userName: 'Maria Souza', lastMessage: 'Vamos praticar espanhol?', timestamp: '09:45', unread: 2 },
      { id: 'chat3', userId: 'user4', userName: 'Carlos Lima', lastMessage: 'Encontrei um recurso legal!', timestamp: 'Ontem', unread: 0 }
    ]
    setChats(mockChats)
  }, [])

  const openChat = (chat) => {
    setActiveChat(chat)
    // Simular carregamento de mensagens
    const mockMessages = [
      { id: 1, userId: 'user2', userName: 'João Santos', message: 'Oi, como vai o aprendizado de italiano?', timestamp: '10:15' },
      { id: 2, userId: user?.uid, userName: user?.displayName, message: 'Está indo bem! Acabei de aprender algumas expressões novas.', timestamp: '10:16' },
      { id: 3, userId: 'user2', userName: 'João Santos', message: 'Que legal! Quais expressões?', timestamp: '10:17' },
      { id: 4, userId: user?.uid, userName: user?.displayName, message: '"In bocca al lupo" - significa "boa sorte!"', timestamp: '10:18' },
      { id: 5, userId: 'user2', userName: 'João Santos', message: 'Interessante! Vou usar essa também!', timestamp: '10:19' }
    ]
    setMessages(mockMessages)

    // Marcar como lido
    const updatedChats = chats.map(c => 
      c.id === chat.id ? { ...c, unread: 0 } : c
    )
    setChats(updatedChats)
  }

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: Date.now(),
      userId: user?.uid,
      userName: user?.displayName,
      message: newMessage,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, message])
    setNewMessage('')

    // Simular resposta após um tempo
    setTimeout(() => {
      const response = {
        id: Date.now() + 1,
        userId: activeChat.userId,
        userName: activeChat.userName,
        message: 'Obrigado pela mensagem! Vamos praticar juntos em breve.',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, response])
    }, 2000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-200px)]">
      <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex">
        {/* Lista de Conversas */}
        <div className="w-1/3 border-r">
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Conversas</h2>
          </div>
          <div className="overflow-y-auto h-[calc(100%-80px)]">
            {chats.map(chat => (
              <div 
                key={chat.id} 
                className={`p-4 border-b hover:bg-gray-50 cursor-pointer flex items-center ${
                  activeChat && activeChat.id === chat.id ? 'bg-purple-50' : ''
                }`}
                onClick={() => openChat(chat)}
              >
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                  <i className="fas fa-user text-gray-600"></i>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-gray-800">{chat.userName}</h3>
                    <span className="text-xs text-gray-500">{chat.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center ml-2">
                    {chat.unread}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Área do Chat */}
        <div className="flex-1 flex flex-col">
          {activeChat ? (
            <>
              {/* Cabeçalho do Chat */}
              <div className="p-4 border-b flex items-center">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                  <i className="fas fa-user text-gray-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{activeChat.userName}</h3>
                  <p className="text-xs text-green-600">Online</p>
                </div>
              </div>

              {/* Mensagens */}
              <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                {messages.map(msg => (
                  <div key={msg.id} className={`mb-4 ${msg.userId === user?.uid ? 'text-right' : ''}`}>
                    <div className={`inline-block max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.userId === user?.uid ? 'bg-purple-500 text-white' : 'bg-white border'
                    }`}>
                      <div>{msg.message}</div>
                      <div className="text-xs opacity-70 mt-1">{msg.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Entrada de Mensagem */}
              <div className="p-4 border-t">
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Digite sua mensagem..." 
                    className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button 
                    className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition duration-200"
                    onClick={sendMessage}
                  >
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <i className="fas fa-comments text-4xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-600">Selecione uma conversa</h3>
                <p className="text-gray-500">Escolha um amigo para começar a conversar</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FriendsChat
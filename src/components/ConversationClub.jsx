import React, { useState, useEffect } from 'react'

const ConversationClub = ({ user, showToast }) => {
  const [rooms, setRooms] = useState([])
  const [activeRoom, setActiveRoom] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')

  useEffect(() => {
    // Simular carregamento de salas
    const mockRooms = [
      { id: 'room1', name: 'Sala de Conversação Geral', language: 'Português', users: 12 },
      { id: 'room2', name: 'English Conversation Club', language: 'Inglês', users: 8 },
      { id: 'room3', name: 'Club de Conversation Française', language: 'Francês', users: 5 },
      { id: 'room4', name: 'Club de Conversación Español', language: 'Espanhol', users: 7 },
      { id: 'room5', name: 'Deutsch Konversationsclub', language: 'Alemão', users: 4 },
      { id: 'room6', name: 'Club di Conversazione Italiano', language: 'Italiano', users: 3 }
    ]
    setRooms(mockRooms)
  }, [])

  const joinRoom = (room) => {
    setActiveRoom(room)
    // Simular carregamento de mensagens
    const mockMessages = [
      { id: 1, userId: 'user2', userName: 'João Santos', message: 'Olá pessoal! Como estão?', timestamp: '10:30' },
      { id: 2, userId: 'user3', userName: 'Maria Souza', message: 'Oi João! Tudo bem, e você?', timestamp: '10:31' },
      { id: 3, userId: 'user4', userName: 'Carlos Lima', message: 'Alguém quer praticar conversação em inglês?', timestamp: '10:32' },
      { id: 4, userId: 'user5', userName: 'Laura Mendes', message: 'I can help with English practice!', timestamp: '10:33' }
    ]
    setMessages(mockMessages)
    showToast(`Você entrou na sala ${room.name}`, 'success')
  }

  const leaveRoom = () => {
    setActiveRoom(null)
    setMessages([])
    showToast(`Você saiu da sala ${activeRoom?.name}`, 'info')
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
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Clube de Conversação</h2>
      <p className="text-gray-600">Pratique idiomas com outros aprendizes em salas de conversação temáticas!</p>

      {!activeRoom ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Salas Disponíveis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rooms.map(room => (
              <div 
                key={room.id} 
                className="border rounded-lg p-4 hover:bg-gray-50 transition duration-200 cursor-pointer"
                onClick={() => joinRoom(room)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">{room.name}</h4>
                  <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">{room.language}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{room.users} usuários ativos</p>
                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition duration-200">
                  <i className="fas fa-door-open mr-2"></i>Entrar na Sala
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-purple-600 text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold">{activeRoom.name}</h3>
              <p className="text-sm opacity-90">Idioma: {activeRoom.language}</p>
            </div>
            <button 
              className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition duration-200"
              onClick={leaveRoom}
            >
              <i className="fas fa-sign-out-alt mr-2"></i>Sair da Sala
            </button>
          </div>

          <div className="h-96 overflow-y-auto p-4 bg-gray-50">
            {messages.map(msg => (
              <div key={msg.id} className={`mb-4 ${msg.userId === user?.uid ? 'text-right' : ''}`}>
                <div className={`inline-block max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.userId === user?.uid ? 'bg-purple-500 text-white' : 'bg-white border'
                }`}>
                  <div className="font-semibold">{msg.userName}</div>
                  <div>{msg.message}</div>
                  <div className="text-xs opacity-70 mt-1">{msg.timestamp}</div>
                </div>
              </div>
            ))}
          </div>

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
            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <div>
                <button className="hover:text-purple-600 mr-3"><i className="fas fa-smile mr-1"></i>Emoji</button>
                <button className="hover:text-purple-600 mr-3"><i className="fas fa-image mr-1"></i>Imagem</button>
                <button className="hover:text-purple-600"><i className="fas fa-microphone mr-1"></i>Áudio</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Dicas para uma Boa Conversação</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start">
            <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
            <div>
              <h4 className="font-semibold text-gray-800">Seja respeitoso</h4>
              <p className="text-sm text-gray-600">Trate todos os participantes com educação e paciência.</p>
            </div>
          </div>
          <div className="flex items-start">
            <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
            <div>
              <h4 className="font-semibold text-gray-800">Corrija com cuidado</h4>
              <p className="text-sm text-gray-600">Ofereça correções de forma gentil e construtiva.</p>
            </div>
          </div>
          <div className="flex items-start">
            <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
            <div>
              <h4 className="font-semibold text-gray-800">Pratique a escuta</h4>
              <p className="text-sm text-gray-600">Ouça atentamente antes de responder.</p>
            </div>
          </div>
          <div className="flex items-start">
            <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
            <div>
              <h4 className="font-semibold text-gray-800">Use o idioma alvo</h4>
              <p className="text-sm text-gray-600">Tente se comunicar principalmente no idioma da sala.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConversationClub
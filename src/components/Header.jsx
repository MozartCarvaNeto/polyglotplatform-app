import React from 'react'

const Header = ({ user }) => {
  return (
    <header className="bg-white shadow-md p-4 flex items-center justify-between sticky top-0 z-50 mobile-stack mobile-p-2">
      <div className="flex items-center">
        <img src="https://storage.googleapis.com/generate_code_file_contents/Logo.jpg" alt="Polyglote Platform Logo" className="h-10 w-10 mr-2" />
        <h1 className="text-2xl font-bold text-transparent bg-clip-text polyglot-gradient mobile-text-center">Polyglote Platform</h1>
      </div>
      
      <div className="flex-grow mx-4 max-w-xl mobile-full-width mobile-hidden">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Pesquisar..." 
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 bg-gray-100"
          />
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>
      
      <div className="flex items-center space-x-4 mobile-stack">
        <div className="relative mobile-hidden">
          <select className="appearance-none polyglot-gradient text-white font-semibold py-2 px-4 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer pr-8">
            <option value="pt" className="text-black">Português</option>
            <option value="en" className="text-black">Inglês</option>
            <option value="it" className="text-black">Italiano</option>
            <option value="fr" className="text-black">Francês</option>
            <option value="de" className="text-black">Alemão</option>
            <option value="es" className="text-black">Espanhol</option>
            <option value="ja" className="text-black">Japonês</option>
            <option value="zh" className="text-black">Mandarim</option>
          </select>
          <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none"></i>
        </div>

        <button className="bg-gray-200 text-gray-600 p-2 rounded-full hover:bg-gray-300 transition duration-200 mobile-hidden">
          <i className="fas fa-bell text-lg"></i>
        </button>
        
        <div className="user-profile">
          {user ? (
            <div className="flex items-center space-x-2">
              <img 
                src={`https://placehold.co/40x40/843FA8/ffffff?text=${user.displayName?.charAt(0) || 'U'}`} 
                alt="Avatar" 
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm font-medium mobile-hidden">{user.displayName}</span>
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
              <i className="fas fa-user text-gray-600"></i>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
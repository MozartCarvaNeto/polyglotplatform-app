import React, { useState } from 'react'
import { adSenseConfig } from '../utils/constants'

const AdminPanel = ({ user, showToast }) => {
  const [currentTab, setCurrentTab] = useState('adsense')

  const renderAdSenseTab = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Configurações do Google AdSense</h3>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Publisher ID</label>
                <input 
                  type="text" 
                  defaultValue={adSenseConfig.publisherId}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md" 
                  placeholder="pub-xxxxxxxxxxxxxxxx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Compartilhamento de Receita (%)</label>
                <input 
                  type="number" 
                  defaultValue={adSenseConfig.revenueShare}
                  min="0" 
                  max="100" 
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Frequência de Anúncios (a cada X posts)</label>
              <input 
                type="number" 
                defaultValue={adSenseConfig.adFrequency}
                min="1" 
                max="10" 
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="flex items-center">
              <input 
                type="checkbox" 
                defaultChecked={adSenseConfig.autoAds}
                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-900">Ativar Anúncios Automáticos</label>
            </div>
            <div className="pt-4">
              <button 
                type="submit"
                className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                onClick={(e) => {
                  e.preventDefault()
                  showToast('Configurações do AdSense salvas com sucesso!', 'success')
                }}
              >
                Salvar Configurações
              </button>
            </div>
          </form>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Estatísticas de Receita</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-gray-800">R$ 1.245,50</p>
            <p className="text-gray-600">Receita Total</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-gray-800">R$ 871,85</p>
            <p className="text-gray-600">Sua Parte (70%)</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-gray-800">12.458</p>
            <p className="text-gray-600">Impressões</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderUsersTab = () => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Gerenciar Usuários</h3>
      <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
    </div>
  )

  const renderContentTab = () => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Moderar Conteúdo</h3>
      <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
    </div>
  )

  const renderAdsTab = () => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Gerenciar Publicidade</h3>
      <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
    </div>
  )

  const renderTabContent = () => {
    switch (currentTab) {
      case 'users':
        return renderUsersTab()
      case 'content':
        return renderContentTab()
      case 'ads':
        return renderAdsTab()
      case 'adsense':
        return renderAdSenseTab()
      default:
        return renderAdSenseTab()
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Painel Administrativo</h2>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button 
              className={`admin-tab whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'users' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setCurrentTab('users')}
            >
              Gerenciar Usuários
            </button>
            <button 
              className={`admin-tab whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'content' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setCurrentTab('content')}
            >
              Moderar Conteúdo
            </button>
            <button 
              className={`admin-tab whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'ads' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setCurrentTab('ads')}
            >
              Gerenciar Publicidade
            </button>
            <button 
              className={`admin-tab whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'adsense' ? 'border-purple-500 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setCurrentTab('adsense')}
            >
              Google AdSense
            </button>
          </nav>
        </div>
        <div className="mt-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
import React, { useState } from 'react'

const CreateAd = ({ user, showToast }) => {
  const [formData, setFormData] = useState({
    space: '',
    title: '',
    imageUrl: '',
    link: ''
  })

  const adSpaces = [
    { id: 'space1', name: 'Banner no Topo do Feed', price: 50.00, size: '728x90' },
    { id: 'space2', name: 'Banner na Barra Lateral', price: 25.00, size: '300x250' }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast('Anúncio enviado para aprovação!', 'success')
    // Reset form
    setFormData({
      space: '',
      title: '',
      imageUrl: '',
      link: ''
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Crie sua Campanha</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div>
          <label htmlFor="space" className="block text-sm font-medium text-gray-700">
            Escolha um Espaço Publicitário
          </label>
          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            required
          >
            <option value="">Selecione...</option>
            {adSpaces.map(space => (
              <option key={space.id} value={space.id}>
                {space.name} - R${space.price.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Título do Anúncio
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        <div>
          <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">
            URL da Imagem
          </label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        <div>
          <label htmlFor="link" className="block text-sm font-medium text-gray-700">
            Link de Destino
          </label>
          <input
            type="url"
            id="link"
            name="link"
            value={formData.link}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        <p className="text-sm text-gray-600">
          Após o envio, seu anúncio será revisado pela nossa equipe antes de ser publicado.
        </p>

        <button
          type="submit"
          className="w-full polyglot-gradient text-white py-2 px-4 rounded-md hover:opacity-90 font-semibold"
        >
          Enviar para Aprovação
        </button>
      </form>
    </div>
  )
}

export default CreateAd
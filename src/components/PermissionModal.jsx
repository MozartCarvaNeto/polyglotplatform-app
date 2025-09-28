import React from 'react'

const PermissionModal = ({ open, message, onClose, onGrant }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm mx-auto">
        <h2 className="text-xl font-bold mb-4">Permissão Necessária</h2>
        <p className="mb-4">{message}</p>
        <div className="flex justify-end space-x-2">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Negar
          </button>
          <button 
            onClick={onGrant}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Conceder
          </button>
        </div>
      </div>
    </div>
  )
}

export default PermissionModal
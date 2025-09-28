import React from 'react'

const Toast = ({ open, message, type, onClose }) => {
  if (!open) return null

  const typeConfig = {
    success: { color: 'bg-green-500', icon: 'fa-check-circle' },
    error: { color: 'bg-red-500', icon: 'fa-exclamation-circle' },
    warning: { color: 'bg-yellow-500', icon: 'fa-exclamation-triangle' },
    info: { color: 'bg-blue-500', icon: 'fa-info-circle' }
  }

  const config = typeConfig[type] || typeConfig.info

  return (
    <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${config.color} text-white`}>
      <div className="flex items-center">
        <i className={`fas ${config.icon} mr-2`}></i>
        <span>{message}</span>
        <button 
          onClick={onClose}
          className="ml-4 text-white hover:text-gray-200"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  )
}

export default Toast
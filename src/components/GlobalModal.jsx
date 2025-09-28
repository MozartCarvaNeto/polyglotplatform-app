import React from 'react'

const GlobalModal = ({ open, content, onClose }) => {
  if (!open) return null

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-transparent p-4 max-w-full max-h-full overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  )
}

export default GlobalModal
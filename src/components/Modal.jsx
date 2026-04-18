function Modal({ message, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full mx-4">
        <p className="text-gray-700 text-sm mb-4">{message}</p>
        <button
          onClick={onClose}
          className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-700 text-sm"
        >
          OK
        </button>
      </div>
    </div>
  );
}

export default Modal;
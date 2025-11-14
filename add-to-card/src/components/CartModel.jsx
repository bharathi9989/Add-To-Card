function CartModal({ isOpen, closeModel, cart, removeItem }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start pt-20 px-4 z-20">
      <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-lg relative animate-fadeIn">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

        <button
          onClick={closeModel}
          className="absolute top-4 right-4 text-xl font-bold"
        >
          ✖
        </button>

        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-14 object-contain"
                  />
                  <p className="font-medium text-sm">{item.title}</p>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CartModal;

export default function CartModal({ cart, removeFromCart, closeModal }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white w-11/12 md:w-2/3 lg:w-1/2 p-6 rounded shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <button
            onClick={closeModal}
            className="text-red-500 font-bold"
          >
            X
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500">Cart is empty</p>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cart.map(item => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-12"
                  />
                  <div>
                    <p className="text-sm font-medium">
                      {item.title.substring(0, 30)}...
                    </p>
                    <p className="text-blue-600 font-bold">
                      ${item.price}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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
function Navbar({ cartCount, openModel }) {
  return (
    <nav className="bg-purple-400 shadow-md p-4 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-purple-950">
          🛍️ FakeStore Cart
        </h1>

        <button
          onClick={openModel}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-800 transition relative"
        >
          Cart
          <span className="ml-2 bg-white text-blue-600 font-bold px-2 pt-1 pb-1 rounded">
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

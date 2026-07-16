function Header({ totalBooks }) {
  return (
    <header className="bg-blue-600 text-white py-12 text-center">
      <h1 className="text-4xl font-bold mb-2">Buranok Library</h1>
      <p className="text-xl italic mb-4">Best books to borrow!</p>
      <blockquote className="mb-6 font-light">
        "Bad libraries build collections, good libraries build services, great libraries build communities."
      </blockquote>
      <div className="inline-block bg-white text-blue-600 px-4 py-2 rounded-full font-bold shadow">
        Total Books Count: {totalBooks}
      </div>
    </header>
  );
}

export default Header;
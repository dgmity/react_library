function BookCard({ book, index, onToggleAvailability }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <img
        src={book.image}
        alt={book.title}
        className="w-full h-48 object-cover bg-gray-200"
      />
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{book.title}</h3>
        <p className="text-gray-600 mb-4 text-sm">by {book.author}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {book.categories.map((cat, i) => (
            <span
              key={i}
              className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <span
            className={`font-semibold ${
              book.available ? "text-green-600" : "text-red-600"
            }`}
          >
            {book.available ? "Available" : "Borrowed"}
          </span>
          
          <button
            onClick={() => onToggleAvailability(index)}
            className={`px-4 py-2 rounded text-white text-sm transition ${
              book.available
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {book.available ? "Borrow" : "Return"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
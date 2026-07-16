import BookCard from "./BookCard";

function BookList({ books, onToggleAvailability }) {
  if (books.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 text-xl">
        No books found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map((book, index) => (
        <BookCard
          key={index}
          book={book}
          index={index}
          onToggleAvailability={onToggleAvailability}
        />
      ))}
    </div>
  );
}

export default BookList;
import { useState } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import AddBookForm from "./components/AddBookForm";
import CategoryFilter from "./components/CategoryFilter";
import BookList from "./components/BookList";
import Footer from "./components/Footer";

function App() {
  const categories = [
    "Fiction",
    "Non-Fiction",
    "Science",
    "Bestseller",
    "Children",
  ]; // [cite: 49-56]

  const [books, setBooks] = useState([
    {
      title: "Atomic Habits",
      author: "James Clear",
      categories: ["Non-Fiction", "Bestseller"],
      available: true,
      image: "https://img.wook.pt/images/atomic-habits-james-clear/MXwyMTg2NTQxOHwxNzcyMDUzMXwxNzc3MDMzNzQ0MDAw/500x",
    },
    {
      title: "Harry Potter",
      author: "J.K. Rowling",
      categories: ["Fiction", "Children", "Bestseller"],
      available: false,
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/Harry_Potter_and_the_Philosopher%27s_Stone_Book_Cover.jpg/250px-Harry_Potter_and_the_Philosopher%27s_Stone_Book_Cover.jpg",
    },
    {
      title: "A Brief History of Time",
      author: "Stephen Hawking",
      categories: ["Science", "Non-Fiction"],
      available: true,
      image: "https://static.fnac-static.com/multimedia/Images/PT/NR/f7/9a/48/4758263/1507-1.jpg",
    },
  ]); // [cite: 201-222]

  const [selectedCategory, setSelectedCategory] = useState("All"); // [cite: 224]
  const [search, setSearch] = useState(""); 
  const [showForm, setShowForm] = useState(false); 

  const filteredBooks = books
    .filter(
      (b) =>
        selectedCategory === "All" || b.categories.includes(selectedCategory)
    )
    .filter((b) => b.title.toLowerCase().includes(search.toLowerCase()));

  const addBook = (newBook) => {
    setBooks([...books, newBook]); // [cite: 233]
    setShowForm(false); // [cite: 234]
  };

  const toggleAvailability = (index) => {
    // Находим правильный индекс в оригинальном массиве books
    const bookToToggle = filteredBooks[index];
    const originalIndex = books.findIndex(b => b.title === bookToToggle.title);
    
    const updated = [...books];
    updated[originalIndex].available = !updated[originalIndex].available; // [cite: 237]
    setBooks(updated); // [cite: 238]
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />
      <Header totalBooks={books.length} />

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search books... (e.g. harry)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Library Collection</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {showForm ? "Hide Add Book Form" : "Show Add Book Form"} 
          </button>
        </div>
        
        {/* Условный рендеринг формы [cite: 144, 258] */}
        {showForm && (
          <AddBookForm categories={categories} onAddBook={addBook} />
        )}

        <BookList
          books={filteredBooks}
          onToggleAvailability={toggleAvailability}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
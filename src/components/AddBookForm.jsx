import { useState } from "react";

function AddBookForm({ categories, onAddBook }) {
  const [title, setTitle] = useState(""); // [cite: 128]
  const [author, setAuthor] = useState(""); // [cite: 129]
  const [selectedCategories, setSelectedCategories] = useState([]); // [cite: 130]

  const handleCheckboxChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author || selectedCategories.length === 0) return;

    const newBook = {
      title,
      author,
      categories: selectedCategories,
      available: true,
      image: "https://via.placeholder.com/150", 
    };

    onAddBook(newBook);
    
    // Сброс формы
    setTitle("");
    setAuthor("");
    setSelectedCategories([]);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold mb-4">Add a New Book</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 mb-2">Categories</label>
        <div className="flex flex-wrap gap-4">
          {categories.map((category) => (
            <label key={category} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCheckboxChange(category)}
                className="w-4 h-4 text-blue-600"
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
      >
        Submit
      </button>
    </form>
  );
}

export default AddBookForm;
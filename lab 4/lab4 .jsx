const { useState } = React;

function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(1);

  function handleAddMovie(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const newMovie = {
      id: Date.now(),
      title: title,
      review: review,
      rating: Number(rating),
    };

    setMovies([...movies, newMovie]);
    setTitle("");
    setReview("");
    setRating(1);
  }

  function handleRemoveMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  return (
    <div>
      <h1>🎬 Movies Watch List</h1>

      {/* Form to add movies, reviews, and ratings */}
      <form onSubmit={handleAddMovie} style={{ marginBottom: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Movie title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: "8px", width: "250px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Write a review..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            style={{ padding: "8px", width: "250px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label style={{ marginRight: "10px" }}>Rating:</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>

          <button type="submit" style={{ padding: "8px 15px", cursor: "pointer" }}>
            Add Movie
          </button>
        </div>
      </form>

      <hr />

      <h2>Watch List ({movies.length})</h2>

      {/* Displaying list items */}
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {movies.map((movie) => (
          <li
            key={movie.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
              background: "#f9f9f9",
            }}
          >
            <h3>{movie.title}</h3>
            <p>
              <strong>Review:</strong> {movie.review || "No review provided"}
            </p>
            <p>
              <strong>Rating:</strong> {"⭐".repeat(movie.rating)} ({movie.rating}/5)
            </p>
            <button
              onClick={() => handleRemoveMovie(movie.id)}
              style={{
                backgroundColor: "tomato",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "3px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Render the App component into the root div
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
import { useState } from "react";

const ObjectState = () => {
  // Simple object state example
  const [movie, setMovie] = useState({
    title: "Equalizer 3",
    rating: 7,
    director: "Antoine Fuqua"
  });

  // An array of objects example
  const [movies, setMovies] = useState([
    { id: 1, title: "Equalizer 3", rating: 7, director: "Antoine Fuqua" },
    { id: 2, title: "Inception", rating: 9, director: "Christopher Nolan" }
  ]);

  const style = {
    border: "1px solid black",
    padding: "10px",
    borderRadius: "8px"
  };

  // TIP: For increments, use the functional form of setState to ensure you get the latest state value
  // setMovie((prevMovie) => ({ ...prevMovie, rating: prevMovie.rating + 1 }));

  const handleRatingIncrease = () => setMovie({ ...movie, rating: 5 });

  const handleChangeName = () => {
    setMovies(
      movies.map((m) =>
        // FACT: It's the current object in the array that we're checking
        m.id === 1 ? { ...m, title: "Equalizer 3: Reloaded", rating: 8 } : m
      )
    );
  };

  return (
    <div style={style}>
      <h3>{movie.title}</h3>
      <p>Rating: {movie.rating}</p>
      <p>Director: {movie.director}</p>
      <button onClick={handleRatingIncrease}>Increase Rating</button>
      <hr />

      {movies.map((m) => (
        <div key={m.id}>
          <h4>{m.title}</h4>
          <p>Rating: {m.rating}</p>
          <p>Director: {m.director}</p>
        </div>
      ))}
      <button onClick={handleChangeName}>Change Movie Title</button>
    </div>
  );
};

export default ObjectState;

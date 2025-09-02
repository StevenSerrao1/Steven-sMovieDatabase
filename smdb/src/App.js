import axios from "axios";
import React, { useEffect, useState } from "react";
import Header from "./Additional Components/Header";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImdb } from '@fortawesome/free-brands-svg-icons';


function App() { 
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [totalResults, setTotalResults] = useState(null);
  const [imdbRating, setImdbRating] = useState(null);

  const searchMovies = async () => {
  if (!query) return; // PRevent unnecessary API calls on empty query

  try {
    // Search for movies using the 's=' endpoint (no ratings here, only for search)
    const queryResponse = await axios.get(`http://www.omdbapi.com/?apikey=47321f1c&s=${query}`);
    
    if (queryResponse.data.Response === "True") {
      console.log(queryResponse.data);
      const moviesWithRatings = await Promise.all(
        queryResponse.data.Search.map(async (movie) => {
          // For each movie, fetch full details using 'i=' to get imdbRating
          const detailsResponse = await axios.get(`http://www.omdbapi.com/?apikey=47321f1c&i=${movie.imdbID}`);
          return {
            ...movie, // ... is the spread operator, it spreads the properties of the movie object
            imdbRating: detailsResponse.data.imdbRating || "N/A" // Add imdbRating to each movie object
          };
        })
      );

      setMovies(moviesWithRatings); // Set movies state with ratings included
      setTotalResults(queryResponse.data.totalResults);
      setError("");
    } else {
      setMovies([]);
      setError("No movies found.");
    }
  } catch (err) {
    setMovies([]);
    setError("An error occurred while fetching data.");
  }
  };

  return (
    <>
      <Header setMovies={setMovies} setQuery={setQuery} />

      <div className="container mt-5">
        <div className="mb-3">
          <input 
            type="text" 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} // Ensures that the input actually searches OMDb
            placeholder="Search for a film..."
            className="form-control mb-2"
          />
          <button onClick={searchMovies} className="btn btn-primary">Search</button>
          {/* The search button triggers the searchMovies function */}
          {/*Add a section that renders the totalResults IF movies[] isn't empty*/}
        </div>

        {error && <p>{error}</p>}

        <div className="row">
          {movies.length > 0 && (
            <div className='mb-3'><h6>Total Results: {totalResults}</h6></div>
          )}
          {movies.map(movie => (
            <div key={movie.imdbID} className="col-md-3 mb-3">
              <div className="card card-formatter">
                <img src={movie.Poster} className="card-img-top img-formatter" alt={movie.Title} />
                <div className="card-body">
                  <h5 className="card-title movie-title">{movie.Title}</h5>
                  <p className="card-text">{movie.Year}  || <FontAwesomeIcon icon={faImdb} style={{ marginRight: "4px" }} />{movie.imdbRating}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
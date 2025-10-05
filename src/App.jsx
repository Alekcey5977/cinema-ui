import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    genres: '',
    release: '',
    rating: '',
    country: '',
    adult: false,
    poster: ''
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = () => {
    axios.get('http://localhost:9091/movie')
      .then(response => {
        const moviesArray = Array.isArray(response.data) 
          ? response.data 
          : Object.values(response.data);
        setMovies(moviesArray);
      })
      .catch(error => console.log(error));
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewMovie(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const movieData = {
      ...newMovie,
      genres: newMovie.genres.split(',').map(genre => genre.trim()),
      rating: parseInt(newMovie.rating),
      release: parseInt(newMovie.release)
    };

    axios.post('http://localhost:9091/movie', movieData)
      .then(response => {
        console.log('Фильм добавлен:', response.data);
        setNewMovie({
          title: '',
          description: '',
          genres: '',
          release: '',
          rating: '',
          country: '',
          adult: false,
          poster: ''
        });
        setShowForm(false);
        fetchMovies(); // Обновляем список фильмов
      })
      .catch(error => console.log('Ошибка:', error));
  };

  const getRatingClass = (rating) => {
    if (rating >= 7) return 'high';
    if (rating >= 4) return 'medium';
    return 'low';
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Кинотеатр</h1>
        <button 
          className="add-movie-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Отмена' : '+ Добавить фильм'}
        </button>
      </div>

      {/* Форма добавления фильма */}
      {showForm && (
        <div className="movie-form-overlay">
          <form className="movie-form" onSubmit={handleSubmit}>
            <h2>Добавить новый фильм</h2>
            
            <div className="form-row">
              <input
                type="text"
                name="title"
                placeholder="Название фильма"
                value={newMovie.title}
                onChange={handleInputChange}
                required
              />
              <input
                type="number"
                name="release"
                placeholder="Год выпуска"
                value={newMovie.release}
                onChange={handleInputChange}
                min="1900"
                max="2030"
                required
              />
            </div>

            <textarea
              name="description"
              placeholder="Описание фильма"
              value={newMovie.description}
              onChange={handleInputChange}
              required
            />

            <div className="form-row">
              <input
                type="text"
                name="genres"
                placeholder="Жанры (через запятую)"
                value={newMovie.genres}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="country"
                placeholder="Страна"
                value={newMovie.country}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <input
                type="number"
                name="rating"
                placeholder="Рейтинг (0-10)"
                value={newMovie.rating}
                onChange={handleInputChange}
                min="0"
                max="10"
                step="0.1"
                required
              />
              <input
                type="text"
                name="poster"
                placeholder="URL постера"
                value={newMovie.poster}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-checkbox">
              <label>
                <input
                  type="checkbox"
                  name="adult"
                  checked={newMovie.adult}
                  onChange={handleInputChange}
                />
                Только для взрослых (18+)
              </label>
            </div>

            <div className="form-buttons">
              <button type="submit" className="submit-btn">
                Добавить фильм
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="movies-container">
        {movies.length > 0 ? (
          movies.map(movie => (
            <div className="movie-card" key={movie.title}>
              <img 
                className="movie-poster" 
                src={movie.poster || 'https://via.placeholder.com/300x400/333/fff?text=No+Image'} 
                alt={movie.title} 
              />
              <div className="movie-info">
                <h2>{movie.title}</h2>
                <p><strong>Описание:</strong> {movie.description}</p>
                <p><strong>Жанры:</strong> {movie.genres.join(', ')}</p>
                <p><strong>Год:</strong> {movie.release}</p>
                <p>
                  <strong>Рейтинг:</strong> 
                  <span className={`rating ${getRatingClass(movie.rating)}`}> {movie.rating}/10</span>
                </p>
                <p><strong>Страна:</strong> {movie.country}</p>
                <p><strong>Возрастное ограничение:</strong> {movie.adult ? 'Только с 18 лет' : 'Для всех'}</p>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: '#aaa', gridColumn: '1/-1', textAlign: 'center' }}>Фильмы не найдены...</p>
        )}
      </div>
    </div>
  );
}

export default App;
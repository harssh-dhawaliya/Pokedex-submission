import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const searchPokemon = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setError('');
    setPokemon(null);

    try {
      const response = await axios.get(`http://localhost:3000/api/pokemon/${query}`);
      setPokemon(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="app-container">
        <h1>Pokedex</h1>
        <form onSubmit={searchPokemon} className="search-form">
          <input
              type="text"
              placeholder="Enter Pokemon name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {loading && <p className="status-text">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {pokemon && (
            <div className="pokemon-card">
              <img src={pokemon.image} alt={pokemon.name} />
              <h2>{pokemon.name.toUpperCase()} (# {pokemon.id})</h2>

              <div className="type-container">
                {pokemon.types.map((type) => (
                    <span key={type} className={`type-badge ${type}`}>
                {type}
              </span>
                ))}
              </div>

              <div className="attributes">
                <p><strong>Height</strong> {pokemon.height / 10} m</p>
                <p><strong>Weight</strong> {pokemon.weight / 10} kg</p>
              </div>
            </div>
        )}
      </div>
  );
}

export default App;
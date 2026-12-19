import { useState } from 'react';
import '../css/Catalog.css';
import useCatalog from '../hooks/useCatalog';

export default function Catalog({ saved, onSave }) {
  const { data, loading, error, loadManga } = useCatalog();
  const [query, setQuery] = useState('');

  if (loading || error || data.length === 0) {
    return (
      <section className="catalog" aria-label="Manga catalog">
        <div className="catalog-message" role={error ? 'alert' : 'status'}>
          {loading && <span className="catalog-spinner" aria-hidden="true" />}
          {loading && <p>Loading manga...</p>}
          {error && <p>{error}</p>}
          {!loading && !error && <p>No titles were returned.</p>}
          {!loading && (
            <button type="button" onClick={loadManga}>
              {error ? 'Retry' : 'Reload'}
            </button>
          )}
        </div>
      </section>
    );
  }

  function getCover(item) {
    if (!item.images || !item.images.jpg) return '';
    return item.images.jpg.image_url;
  }

  function isSaved(item) {
    const id = 'mal:' + item.mal_id;

    for (const savedBook of saved) {
      if (savedBook.id === id) {
        return true;
      }
    }

    return false;
  }

  const term = query.trim().toLowerCase();
  const matches = data.filter(item => item.title.toLowerCase().includes(term));

  return (
    <section className="catalog">
      <div className="catalog-filter">
        <label>
          Filter catalog by title
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <p role="status">{matches.length} of {data.length} {data.length === 1 ? 'title' : 'titles'}</p>
      </div>
      {matches.length === 0 && <p>No matches. Try another title.</p>}
      <ul aria-label="Manga from MyAnimeList">
        {matches.map(item => (
          <li key={item.mal_id}>
            <div className="catalog-cover" aria-hidden="true">
              {item.title}
              {getCover(item) && (
                <img src={getCover(item)} alt="" onError={event => { event.target.hidden = true; }} />
              )}
            </div>
            <div>
              <strong>{item.title}</strong>
              <p>{(item.authors || []).map(author => author.name).join(' · ') || 'Author unknown'}</p>
            </div>
            {isSaved(item)
              ? <span>In my list</span>
              : <button type="button" onClick={() => onSave(item)}>Plan to read</button>}
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useEffect, useState } from 'react';

const url = 'https://api.tenrai.org/v1/top/manga?type=manga&filter=bypopularity&limit=12&sfw=true';

export default function Catalog() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    loadManga();
  }, []);

  async function loadManga() {
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Request failed');

      const result = await response.json();
      setData(result.data);
    } catch {
      setError('Could not load manga. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p role="status">Loading manga...</p>;
  if (error) return <p role="alert">{error} <button onClick={loadManga}>Retry</button></p>;
  if (data.length === 0) return <p role="status">No titles were returned.</p>;

  const term = query.trim().toLowerCase();
  const matches = data.filter(item => item.title.toLowerCase().includes(term));

  return (
    <>
      <label>
        Filter catalog by title
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <p role="status">{matches.length} of {data.length} titles</p>
      {matches.length === 0 && <p>No matches. Try another title.</p>}
      <ul aria-label="Manga from MyAnimeList">
        {matches.map(item => (
          <li key={item.mal_id}>{item.title} by {item.authors?.map(author => author.name).join(' · ') || 'Author unknown'}</li>
        ))}
      </ul>
    </>
  );
}

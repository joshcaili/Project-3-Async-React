import { useEffect, useState } from 'react';

const url = 'https://api.tenrai.org/v1/top/manga?type=manga&filter=bypopularity&limit=12&sfw=true';

export default function Catalog() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return (
    <ul aria-label="Manga from MyAnimeList">
      {data.map(item => <li key={item.mal_id}>{item.title}</li>)}
    </ul>
  );
}

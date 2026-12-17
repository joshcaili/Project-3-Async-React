import { useEffect, useState } from 'react';

const url = 'https://api.tenrai.org/v1/top/manga?type=manga&filter=bypopularity&limit=12&sfw=true';

function isManga(item) {
  if (!item || !Number.isInteger(item.mal_id) || item.mal_id < 1) return false;
  if (typeof item.title !== 'string' || !item.title.trim()) return false;
  if (item.authors == null) return true;
  if (!Array.isArray(item.authors)) return false;

  for (const author of item.authors) {
    if (!author) return false;
    if (typeof author.name !== 'string') return false;
  }

  return true;
}

export default function useCatalog() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  function loadManga() {
    setError(null);
    setLoading(true);
    setAttempt(current => current + 1);
  }

  useEffect(() => {
    let ignore = false;

    async function getManga() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Could not load manga. Please retry.');

        const result = await response.json();
        if (!result || !Array.isArray(result.data) || !result.data.every(isManga)) {
          throw new Error('Invalid catalog data. Please retry.');
        }
        if (!ignore) setData(result.data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    getManga();
    return () => {
      ignore = true;
    };
  }, [attempt]);

  return { data, loading, error, loadManga };
}

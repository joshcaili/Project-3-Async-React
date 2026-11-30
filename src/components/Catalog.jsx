import { useEffect, useState } from 'react';

export default function Catalog({ simulateError = false }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (simulateError) {
        setError('Could not load manga.');
      } else {
        setData([{ id: 1, name: 'Naruto' }]);
      }
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [simulateError]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
    <ul>
      {data.map(item => <li key={item.id}>{item.name}</li>)}
    </ul>
  );
}

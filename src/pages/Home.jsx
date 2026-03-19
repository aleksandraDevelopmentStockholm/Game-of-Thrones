import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Fuse from 'fuse.js';
import { fetchCharacters } from 'constants/apiRoutes';
import { stripHouse } from 'utils/stripHouse';
import { CardLayout } from 'components/ui/CardLayout';
import { Spinner } from 'components/ui/Spinner';
import { Search } from 'components/Search';
import styles from './Home.module.css';

export const Home = () => {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  useEffect(() => { document.title = 'Characters - Game of Thrones'; }, []);

  const { data, isPending, isError } = useQuery({
    queryKey: ['characters'],
    queryFn: fetchCharacters,
  });

  const families = useMemo(() => {
    if (!data) return [];
    const unique = [...new Set(data.map(c => c.family).filter(Boolean).map(stripHouse))];
    return unique.sort();
  }, [data]);

  const fuse = useMemo(
    () => data ? new Fuse(data, {
      keys: ['family'],
      threshold: 0.2,
      getFn: (obj, path) => {
        const val = Fuse.config.getFn(obj, path);
        return typeof val === 'string' ? stripHouse(val) : val;
      },
    }) : null,
    [data]
  );

  const filteredData = useMemo(() => {
    if (!deferredQuery || !data) return data;
    const sanitized = stripHouse(deferredQuery);
    if (!sanitized || !fuse) return data;
    return fuse.search(sanitized).map(r => r.item);
  }, [data, deferredQuery, fuse]);

  if (isPending) {
    return <Spinner label="Loading characters..." />
  }

  if (isError) {
    return <div role="alert"><p>Failed to load characters. Please try again.</p></div>
  }

  return (
    <div className={styles.container}>
      <div className={styles.containerInner}>
        <div className={styles.filters}>
          <Search value={query} onChange={setQuery} suggestions={families} />
        </div>
        <div aria-live="polite" className="sr-only">
          {filteredData ? `Showing ${filteredData.length} characters` : ''}
        </div>
        {filteredData && <CardLayout data={filteredData} />}
      </div>
    </div>
  );
}

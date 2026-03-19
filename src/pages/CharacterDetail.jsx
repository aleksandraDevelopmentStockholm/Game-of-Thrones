import { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useQuery } from '@tanstack/react-query';
import Fuse from 'fuse.js';
import { fetchCharacter, fetchCharacters } from 'constants/apiRoutes';
import { stripHouse } from 'utils/stripHouse';
import { Spinner } from 'components/ui/Spinner';
import { Card } from 'components/ui/Card';
import styles from './CharacterDetail.module.css';
import { Carousel } from 'components/ui/Carousel';

export const CharacterDetail = () => {
  const { id } = useParams();

  const { data: character, isPending, isError } = useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacter(id),
  });

  const { data: allCharacters } = useQuery({
    queryKey: ['characters'],
    queryFn: fetchCharacters,
  });

  const fuse = useMemo(
    () => allCharacters ? new Fuse(allCharacters, {
      keys: ['family'],
      threshold: 0.2,
      getFn: (obj, path) => {
        const val = Fuse.config.getFn(obj, path);
        return typeof val === 'string' ? stripHouse(val) : val;
      },
    }) : null,
    [allCharacters]
  );

  const familyMembers = useMemo(() => {
    if (!character?.family || !fuse) return [];
    return fuse.search(stripHouse(character.family)).map(r => r.item).filter(c => c.id !== Number(id));
  }, [character?.family, fuse, id]);

  useEffect(() => {
    if (character) document.title = `${character.firstName} ${character.lastName} - Game of Thrones`;
  }, [character]);

  if (isError) return <div role="alert"><p>Character not found</p></div>;
  if (isPending) return <Spinner label="Loading character..." />;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img className={styles.image} src={character.imageUrl} alt={`${character.firstName} ${character.lastName}`} />
        <div className={styles.info}>
          <h1>{character.firstName} {character.lastName}</h1>
          <dl>
            <dt className={styles.fieldLabel}>Title</dt>
            <dd>{character.title}</dd>
            <dt className={styles.fieldLabel}>Family</dt>
            <dd>{character.family}</dd>
          </dl>
        </div>
        <Link to="/" className={styles.backLink}><FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" /> Back to all characters</Link>
      </div>
      {familyMembers.length > 0 && (
        <Carousel>
          {familyMembers.map(member => (
            <Card key={member.id} data={member} />
          ))}
        </Carousel>
      )}
    </div>
  );
}

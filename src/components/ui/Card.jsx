import { memo } from 'react';
import { Link } from 'react-router-dom';
import styles from './Card.module.css';

export const Card = memo(({data, priority}) => (
  <Link to={`/character/${data.id}`} className={styles.link}>
    <div className={styles.card}>
      <img
        src={data.imageUrl}
        alt={`${data.firstName} ${data.lastName}`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </div>
  </Link>
));

Card.displayName = 'Card';

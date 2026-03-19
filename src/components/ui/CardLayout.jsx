import { Card } from 'components/ui/Card';
import styles from './CardLayout.module.css';

export const CardLayout = ({data}) => {
  return <div className={styles.container}>{data.map((item, i) => <Card key={item.id} data={item} priority={i < 6}/>)}</div>
}

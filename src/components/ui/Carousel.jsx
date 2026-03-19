import { Children, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import styles from './Carousel.module.css';

export const Carousel = ({ children, label = 'Family members', options = {} }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', slidesToScroll: 'auto', containScroll: 'trimSnaps', ...options });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container}>
          {Children.map(children, (child, index) => (
            <div className={styles.slide} key={index}>
              {child}
            </div>
          ))}
        </div>
      </div>
      <button className={`${styles.button} ${styles.buttonPrev}`} onClick={scrollPrev} aria-label="Previous slide">
        <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
      </button>
      <button className={`${styles.button} ${styles.buttonNext}`} onClick={scrollNext} aria-label="Next slide">
        <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
      </button>
    </div>
  );
};

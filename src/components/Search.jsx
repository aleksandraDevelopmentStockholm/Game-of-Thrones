import { useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import styles from './Search.module.css';

const listboxId = 'search-suggestions';
const optionId = (i) => `search-option-${i}`;

export const Search = ({ value, onChange, suggestions = [] }) => {
  const [activeIndex, setActiveIndex] = useState(-1);

  const fuse = useMemo(
    () => new Fuse(suggestions, { threshold: 0.2 }),
    [suggestions]
  );

  const filtered = value
    ? fuse.search(value).slice(0, 8).map(r => r.item)
    : [];

  const showList = filtered.length > 0;

  const handleSubmit = (e) => e.preventDefault();

  const handleChange = (e) => {
    onChange(e.target.value);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showList) return;

    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActiveIndex(i => (i + 1) % filtered.length); break;
      case 'ArrowUp':   e.preventDefault(); setActiveIndex(i => (i - 1 + filtered.length) % filtered.length); break;
      case 'Enter':     if (activeIndex >= 0) { e.preventDefault(); onChange(filtered[activeIndex]); } break;
      case 'Escape':    onChange(''); break;
      default: break;
    }
  };

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <label htmlFor="character-search">Search</label>
      <div className={styles.wrapper}>
        <div className={styles.inputWrapper}>
          <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
          <input
            id="character-search"
            type="search"
            placeholder="Search families..."
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            role="combobox"
            aria-expanded={showList}
            aria-controls={showList ? listboxId : undefined}
            aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
          />
        </div>
        {showList && (
          <ul className={styles.suggestions} role="listbox" id={listboxId}>
            {filtered.map((name, i) => (
              <li
                key={name}
                id={optionId(i)}
                className={`${styles.suggestion} ${i === activeIndex ? styles.active : ''}`}
                role="option"
                aria-selected={i === activeIndex}
                onMouseDown={() => onChange(name)}
              >
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
};

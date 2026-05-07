import clsx from 'clsx';
import { FilterType } from '@/types';
import styles from './TodoFooter.module.css';

type TodoFooterProps = {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFooter({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <div className={styles.footer}>
      <span className={styles.count}>
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>

      <div className={styles.filters}>
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={clsx(styles.filterBtn, filter === f.value && styles.active)}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        className={clsx(styles.clearBtn, completedCount === 0 && styles.hidden)}
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Clear completed ({completedCount})
      </button>
    </div>
  );
}

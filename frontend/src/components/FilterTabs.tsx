import { clsx } from 'clsx';
import type { TodoFilter } from '../types/todo';

interface FilterTabsProps {
  currentFilter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  counts: {
    all: number;
    done: number;
    notDone: number;
  };
}

export function FilterTabs({
  currentFilter,
  onFilterChange,
  counts,
}: FilterTabsProps) {
  const filters: { key: TodoFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'not-done', label: 'Active', count: counts.notDone },
    { key: 'done', label: 'Completed', count: counts.done },
  ];

  return (
    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={clsx(
            'flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors',
            currentFilter === filter.key
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          )}
        >
          {filter.label}
          <span
            className={clsx(
              'ml-2 px-2 py-0.5 text-xs rounded-full',
              currentFilter === filter.key
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-200 text-gray-600'
            )}
          >
            {filter.count}
          </span>
        </button>
      ))}
    </div>
  );
}

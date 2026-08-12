import type { Category, Condition, SortOption } from '../../types';
import { CONDITIONS, MARKETPLACE_CATEGORIES } from '../../types';
import { SparkleIcon } from '../common/Icons';

interface FilterBarProps {
  category: Category | 'all';
  condition: Condition | 'all';
  sort: SortOption;
  onCategoryChange: (value: Category | 'all') => void;
  onConditionChange: (value: Condition | 'all') => void;
  onSortChange: (value: SortOption) => void;
  resultCount: number;
  isActive: boolean;
  onReset: () => void;
}

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}

function FilterSelect<T extends string>({ label, value, options, onChange }: SelectProps<T>) {
  return (
    <label className="filter-select">
      <span className="visually-hidden">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        aria-label={label}
        className="filter-select__control"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function FilterBar({
  category,
  condition,
  sort,
  onCategoryChange,
  onConditionChange,
  onSortChange,
  resultCount,
  isActive,
  onReset,
}: FilterBarProps) {
  return (
    <div className="filterbar">
      <FilterSelect
        label="Filter by category"
        value={category}
        onChange={onCategoryChange}
        options={[{ value: 'all', label: 'All categories' }, ...MARKETPLACE_CATEGORIES.map((c) => ({ value: c, label: c }))]}
      />
      <FilterSelect
        label="Filter by condition"
        value={condition}
        onChange={onConditionChange}
        options={[{ value: 'all', label: 'Any condition' }, ...CONDITIONS.map((c) => ({ value: c, label: c }))]}
      />
      <FilterSelect
        label="Sort results"
        value={sort}
        onChange={onSortChange}
        options={[
          { value: 'newest', label: 'Newest first' },
          { value: 'price-asc', label: 'Price: low to high' },
          { value: 'price-desc', label: 'Price: high to low' },
          { value: 'title-asc', label: 'Title: A to Z' },
        ]}
      />
      <span className="filterbar__count" role="status">
        {resultCount} listing{resultCount === 1 ? '' : 's'}
      </span>
      {isActive && (
        <button type="button" className="filterbar__reset" onClick={onReset}>
          <SparkleIcon size={14} />
          Reset filters
        </button>
      )}
    </div>
  );
}
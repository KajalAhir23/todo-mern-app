import { FILTER } from "../constants/appConstants";
import {
  FILTER_ALL,
  PRIORITIES,
  STATUSES,
} from "../constants/taskConstants";

function FilterBar({ filters, onChange, onClear, hasActiveFilters, sortByDue, onSortToggle }) {
  // if any input changes, update the corresponding key
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="filters">
      <input
        name="search"
        type="search"
        className="form-control filter-search"
        placeholder={FILTER.searchPlaceholder}
        value={filters.search}
        onChange={handleChange}
      />

      <label className="filter-group">
        {FILTER.status}
        <select
          name="status"
          className="form-control"
          value={filters.status}
          onChange={handleChange}
        >
          <option value={FILTER_ALL}>{FILTER_ALL}</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-group">
        {FILTER.priority}
        <select
          name="priority"
          className="form-control"
          value={filters.priority}
          onChange={handleChange}
        >

          <option value={FILTER_ALL}>{FILTER_ALL}</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label className="filter-check">
        <input type="checkbox" checked={sortByDue} onChange={onSortToggle} />
        {FILTER.sortByDue}
      </label>

      {hasActiveFilters && (
        <button className="btn btn-outline" onClick={onClear}>
          {FILTER.clear}
        </button>
      )}
    </div>
  );
}

export default FilterBar;
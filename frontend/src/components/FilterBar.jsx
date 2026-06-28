import { useState } from "react";

export default function FilterBar({ filters, onChange }) {
  const [search, setSearch] = useState(filters.search || "");

  const handleSearch = (e) => {
    setSearch(e.target.value);
    onChange({ ...filters, search: e.target.value });
  };

  const handleFilter = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const clearAll = () => {
    setSearch("");
    onChange({ status: "", priority: "", sortBy: "newest", search: "" });
  };

  const hasFilters = filters.status || filters.priority || filters.search;

  return (
    <div className="filter-bar">
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks…"
          value={search}
          onChange={handleSearch}
          aria-label="Search tasks"
        />
        {search && (
          <button className="clear-search" onClick={() => { setSearch(""); onChange({ ...filters, search: "" }); }}>✕</button>
        )}
      </div>

      <div className="filter-controls">
        <select
          value={filters.status || ""}
          onChange={(e) => handleFilter("status", e.target.value)}
          className="filter-select"
          aria-label="Filter by status"
        >
          <option value="">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={filters.priority || ""}
          onChange={(e) => handleFilter("priority", e.target.value)}
          className="filter-select"
          aria-label="Filter by priority"
        >
          <option value="">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          value={filters.sortBy || "newest"}
          onChange={(e) => handleFilter("sortBy", e.target.value)}
          className="filter-select"
          aria-label="Sort by"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="due-asc">Due Date ↑</option>
          <option value="due-desc">Due Date ↓</option>
          <option value="priority">Priority</option>
          <option value="title">Title A–Z</option>
        </select>

        {hasFilters && (
          <button className="btn-clear-filters" onClick={clearAll}>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}

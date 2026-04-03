import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const FilterBar = () => {
  const { filter, setFilter, search, setSearch } = useContext(AppContext);

  return (
    <div className="flex gap-4 mt-6">

      <input
        type="text"
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-1/2"
      />

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

    </div>
  );
};

export default FilterBar;
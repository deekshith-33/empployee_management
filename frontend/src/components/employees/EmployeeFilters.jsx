import { useDispatch, useSelector } from "react-redux";
import { Search, RotateCcw } from "lucide-react";
import { setFilter, resetFilters } from "../../store/employeeSlice";

export default function EmployeeFilters() {
  const dispatch = useDispatch();
  const { filters } = useSelector((state) => state.employees);

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
      {/* 1. Search by name or email */}
      <div className="relative lg:col-span-2">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Search name or email..."
          value={filters.search}
          onChange={(e) => dispatch(setFilter({ search: e.target.value }))}
          className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* 2. Department ID Filter */}
      <input
        type="number"
        min="1"
        placeholder="Dept ID"
        value={filters.department_id}
        onChange={(e) => dispatch(setFilter({ department_id: e.target.value }))}
        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* 3. Min & Max Salary Range */}
      <div className="flex gap-2">
        <input
          type="number"
          min="0"
          placeholder="Min ₹"
          value={filters.min_salary}
          onChange={(e) => dispatch(setFilter({ min_salary: e.target.value }))}
          className="w-1/2 px-2.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="number"
          min="0"
          placeholder="Max ₹"
          value={filters.max_salary}
          onChange={(e) => dispatch(setFilter({ max_salary: e.target.value }))}
          className="w-1/2 px-2.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* 4. Sort Field & Direction */}
      <div className="flex gap-2">
        <select
          value={filters.sort_by}
          onChange={(e) => dispatch(setFilter({ sort_by: e.target.value }))}
          className="w-2/3 px-2.5 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="id">Sort: ID</option>
          <option value="first_name">First Name</option>
          <option value="last_name">Last Name</option>
          <option value="salary">Salary</option>
          <option value="created_at">Created At</option>
        </select>

        <select
          value={filters.order}
          onChange={(e) => dispatch(setFilter({ order: e.target.value }))}
          className="w-1/3 px-2 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="asc">ASC</option>
          <option value="desc">DESC</option>
        </select>
      </div>

      {/* 5. Reset Filters Button */}
      <button
        onClick={() => dispatch(resetFilters())}
        className="flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Reset</span>
      </button>
    </div>
  );
}
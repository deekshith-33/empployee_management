import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UserPlus } from "lucide-react";
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  setPage,
} from "../store/employeeSlice";
import Navbar from "../components/common/Navbar";
import EmployeeFilters from "../components/employees/EmployeeFilters";
import EmployeeTable from "../components/employees/EmployeeTable";
import Pagination from "../components/common/Pagination";
import EmployeeFormModal from "../components/employees/EmployeeFormModal";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, total, totalPages, filters, loading, error } = useSelector(
    (state) => state.employees
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch, filters]);

  const handleOpenCreate = () => {
    setEditingEmployee(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (emp) => {
    setEditingEmployee(emp);
    setModalOpen(true);
  };

  const handleFormSubmit = async (payload) => {
    if (editingEmployee) {
      const res = await dispatch(updateEmployee({ id: editingEmployee.id, data: payload }));
      if (updateEmployee.fulfilled.match(res)) setModalOpen(false);
    } else {
      const res = await dispatch(createEmployee(payload));
      if (createEmployee.fulfilled.match(res)) setModalOpen(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm(`Delete employee #${id}?`)) {
      dispatch(deleteEmployee(id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Employee Directory</h1>
            <p className="text-sm text-slate-500">
            </p>
          </div>

          {isAdmin && (
            <button
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm transition cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
          )}
        </div>

        {error && (
          <div className="mb-4 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        <EmployeeFilters />

        <EmployeeTable
          employees={items}
          isAdmin={isAdmin}
          loading={loading}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />

        <Pagination
          page={filters.page}
          totalPages={totalPages}
          total={total}
          onPageChange={(newPage) => dispatch(setPage(newPage))}
        />

        <EmployeeFormModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={handleFormSubmit}
          initialData={editingEmployee}
        />
      </main>
    </div>
  );
}
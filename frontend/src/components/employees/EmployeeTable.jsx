import { useState } from "react";
import { Pencil, Trash2, AlertTriangle, X } from "lucide-react";

export default function EmployeeTable({ employees, isAdmin, loading, onEdit, onDelete }) {
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const handleConfirmDelete = () => {
    if (employeeToDelete) {
      onDelete(employeeToDelete.id);
      setEmployeeToDelete(null);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-12 text-center text-slate-500 rounded-t-xl border border-slate-200">
        Loading employees...
      </div>
    );
  }

  if (!employees?.length) {
    return (
      <div className="bg-white p-12 text-center text-slate-500 rounded-t-xl border border-slate-200">
        No employees found matching your filters.
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto bg-white rounded-t-xl border border-b-0 border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-slate-600 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3.5 text-left">ID</th>
              <th className="px-6 py-3.5 text-left">Name</th>
              <th className="px-6 py-3.5 text-left">Email</th>
              <th className="px-6 py-3.5 text-left">Department</th>
              <th className="px-6 py-3.5 text-right">Salary</th>
              {isAdmin && <th className="px-6 py-3.5 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-50/80 transition">
                <td className="px-6 py-4 font-medium text-slate-900">{emp.id}</td>
                <td className="px-6 py-4 font-medium text-slate-800">
                  {emp.first_name} {emp.last_name}
                </td>
                <td className="px-6 py-4 text-slate-600">{emp.email}</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700">
                    {emp.department_name}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-semibold text-slate-900">
                  ₹{emp.salary.toLocaleString("en-IN")}
                </td>
                {isAdmin && (
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => onEdit(emp)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-md cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => setEmployeeToDelete(emp)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Dialog */}
      {employeeToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          onClick={() => setEmployeeToDelete(null)}
        >
          <div
            className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-red-100 text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Delete Employee</h3>
              </div>
              <button
                onClick={() => setEmployeeToDelete(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 text-sm text-slate-600">
              <p>Are you sure you want to delete this employee? This action cannot be undone.</p>

              {/* Selected Employee Details Card */}
              <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <p className="font-semibold text-slate-900">
                  {employeeToDelete.first_name} {employeeToDelete.last_name}{" "}
                  <span className="text-slate-500 font-normal">(#{employeeToDelete.id})</span>
                </p>
                <p className="text-xs text-slate-500">{employeeToDelete.email}</p>
                <p className="text-xs text-slate-500">
                  Department: {employeeToDelete.department_name}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEmployeeToDelete(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
              >
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

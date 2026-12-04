import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Users, UserCircle } from "lucide-react";
import { logout } from "../../store/authSlice";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <Users className="w-6 h-6 text-indigo-400" />
          <span>EmpManage</span>
        </Link>

        {user && (
          <div className="flex items-center gap-4">
            <Link
              to="/profile"
              className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition"
            >
              <UserCircle className="w-4 h-4" />
              <span>{user.email}</span>
            </Link>

            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                user.role === "admin"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              }`}
            >
              {user.role}
            </span>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-red-600 px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
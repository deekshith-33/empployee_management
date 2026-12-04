import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/common/Navbar";

export default function ProfilePage() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h1 className="text-xl font-bold text-slate-900 mb-4">My User Profile</h1>
          {user ? (
            <dl className="divide-y divide-slate-100 text-sm">
              <div className="py-3 flex justify-between">
                <dt className="text-slate-500">User ID</dt>
                <dd className="font-semibold text-slate-900">#{user.id}</dd>
              </div>
              <div className="py-3 flex justify-between">
                <dt className="text-slate-500">Email</dt>
                <dd className="font-semibold text-slate-900">{user.email}</dd>
              </div>
              <div className="py-3 flex justify-between">
                <dt className="text-slate-500">Role</dt>
                <dd className="font-semibold uppercase text-indigo-600">{user.role}</dd>
              </div>
              <div className="py-3 flex justify-between">
                <dt className="text-slate-500">Joined</dt>
                <dd className="text-slate-700">
                  {new Date(user.created_at).toLocaleDateString()}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-slate-500">Loading profile...</p>
          )}
        </div>
      </main>
    </div>
  );
}
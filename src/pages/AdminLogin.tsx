
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Mail,
  Lock,
  ArrowLeft,
  Sparkles,
  Settings,
} from 'lucide-react'

function AdminLogin() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 p-5">
      <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-8 shadow-2xl">

        <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mt-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 text-white shadow-lg">
            <ShieldCheck size={42} />
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-indigo-600">
            <Sparkles size={18} />
            Administrator Portal
          </div>

          <h1 className="mt-3 text-3xl font-extrabold text-gray-800">
            Welcome Admin!
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your campus event management system.
          </p>
        </div>

        <form className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Admin Email
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4">
              <Mail className="text-indigo-500" size={20} />
              <input
                type="email"
                placeholder="Enter admin email"
                className="w-full bg-transparent py-4 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Password
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4">
              <Lock className="text-indigo-500" size={20} />
              <input
                type="password"
                placeholder="Enter admin password"
                className="w-full bg-transparent py-4 outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 py-4 font-bold text-white shadow-lg transition hover:scale-[1.02]"
          >
            <Settings size={19} />
            Login as Administrator
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          College Event Management System 💗
        </p>
      </div>
    </div>
  )
}

export default AdminLogin

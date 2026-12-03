
import { Link } from 'react-router-dom'
import {
  Users,
  Mail,
  Lock,
  ArrowLeft,
  Sparkles,
} from 'lucide-react'

function StaffLogin() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-200 p-5">
      <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-8 shadow-2xl">

        <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-purple-600">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mt-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg">
            <Users size={40} />
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-purple-600">
            <Sparkles size={18} />
            Staff Portal
          </div>

          <h1 className="mt-3 text-3xl font-extrabold text-gray-800">
            Welcome Back!
          </h1>

          <p className="mt-2 text-gray-500">
            Manage campus events and student activities.
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Staff Email
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4">
              <Mail className="text-purple-500" size={20} />
              <input
                type="email"
                placeholder="Enter your staff email"
                className="w-full bg-transparent py-4 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Password
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4">
              <Lock className="text-purple-500" size={20} />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full bg-transparent py-4 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-4 font-bold text-white shadow-lg transition hover:scale-[1.02]"
          >
            Login to Staff Portal
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          College Event Management System 💗
        </p>
      </div>
    </div>
  )
}

export default StaffLogin

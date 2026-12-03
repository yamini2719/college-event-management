import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Mail,
  Lock,
  ArrowLeft,
  Sparkles,
} from 'lucide-react'

function StudentLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-200 via-pink-100 to-blue-100 p-5">

      <div className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-8 shadow-2xl">

        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold text-purple-600"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mt-8 text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-lg">
            <GraduationCap size={42} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-800">
            Student Login
          </h1>

          <p className="mt-2 text-gray-500">
            Welcome back! Let's explore campus life.
          </p>

          <div className="mt-3 flex justify-center text-purple-500">
            <Sparkles size={22} />
          </div>
        </div>

        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >

          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Student Email
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-purple-200 bg-purple-50 px-4 py-3">
              <Mail className="text-purple-500" size={20} />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-purple-200 bg-purple-50 px-4 py-3">
              <Lock className="text-purple-500" size={20} />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 py-3.5 font-bold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl"
          >
            Login as Student →
          </button>

        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          CampusConnect | Student Portal 💗
        </p>

      </div>
    </div>
  )
}

export default StudentLogin

import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Users,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CalendarDays,
  PartyPopper,
} from 'lucide-react'

function Login() {
  const roles = [
    {
      title: 'Student',
      subtitle: 'Your campus journey starts here!',
      description: 'Explore events, join activities and manage your requests.',
      icon: GraduationCap,
      path: '/student-login',
      gradient: 'from-violet-500 to-purple-700',
      light: 'bg-violet-50',
    },
    {
      title: 'Staff / HOD',
      subtitle: 'Manage your department!',
      description: 'Manage events and view student activities.',
      icon: Users,
      path: '/staff-login',
      gradient: 'from-pink-500 to-rose-600',
      light: 'bg-pink-50',
    },
    {
      title: 'Administrator',
      subtitle: 'Your control center!',
      description: 'Manage the college event management system.',
      icon: ShieldCheck,
      path: '/admin-login',
      gradient: 'from-blue-500 to-indigo-700',
      light: 'bg-blue-50',
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 px-5 py-8">

      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-pink-300/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        <header className="flex items-center justify-between rounded-2xl border border-white/70 bg-white/70 px-6 py-4 shadow-sm backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 p-3 text-white">
              <GraduationCap size={28} />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">CampusConnect</h2>
              <p className="text-xs text-gray-500">College Event Portal</p>
            </div>
          </div>

          <div className="hidden items-center gap-2 text-sm font-medium text-purple-700 sm:flex">
            <CalendarDays size={18} />
            Campus Life Made Better
          </div>
        </header>

        <section className="py-14 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-purple-700 shadow-sm">
            <Sparkles size={17} />
            Welcome to CampusConnect
          </div>

          <h1 className="text-4xl font-extrabold leading-tight text-gray-800 md:text-6xl">
            Make Every Campus
            <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 bg-clip-text text-transparent">
              Moment Special!
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            Discover events, connect with your college community
            and make unforgettable memories.
          </p>

          <div className="mt-5 flex justify-center gap-3 text-purple-600">
            <PartyPopper size={25} />
            <GraduationCap size={25} />
            <Sparkles size={25} />
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Choose Your Login
          </h2>

          <div className="grid gap-7 md:grid-cols-3">
            {roles.map((role) => {
              const Icon = role.icon

              return (
                <div
                  key={role.title}
                  className="group rounded-3xl border border-white bg-white/90 p-7 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${role.gradient} text-white shadow-lg transition duration-300 group-hover:rotate-6 group-hover:scale-110`}>
                    <Icon size={42} />
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-gray-800">
                    {role.title}
                  </h3>

                  <p className="mt-2 font-semibold text-purple-600">
                    {role.subtitle}
                  </p>

                  <p className="mt-4 min-h-14 leading-6 text-gray-500">
                    {role.description}
                  </p>

                  <Link
                    to={role.path}
                    className={`mt-7 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${role.gradient} px-5 py-3.5 font-semibold text-white shadow-md transition hover:brightness-110`}
                  >
                    Login Now
                    <ArrowRight size={19} />
                  </Link>
                </div>
              )
            })}
          </div>
        </section>

        <footer className="mt-14 pb-5 text-center text-sm text-gray-500">
          © 2026 CampusConnect | College Event Management System
          <p className="mt-2 font-medium text-purple-600">
            Learn • Connect • Celebrate
          </p>
        </footer>

      </div>
    </div>
  )
}

export default Login

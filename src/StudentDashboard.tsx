import {
  Home,
  CalendarDays,
  ClipboardList,
  Bell,
  UserRound,
  LogOut,
  Search,
  Clock,
  MapPin,
  Sparkles,
  Ticket,
} from 'lucide-react'

function StudentDashboard() {
  const events = [
    {
      title: 'Tech Fest 2026',
      category: 'Technology',
      date: 'December 10, 2026',
      time: '10:00 AM',
      venue: 'Main Auditorium',
      color: 'from-purple-500 to-indigo-500',
      emoji: '💻',
    },
    {
      title: 'Cultural Celebration',
      category: 'Cultural',
      date: 'December 15, 2026',
      time: '11:00 AM',
      venue: 'College Ground',
      color: 'from-pink-500 to-rose-500',
      emoji: '🎭',
    },
    {
      title: 'Creative Art Workshop',
      category: 'Workshop',
      date: 'December 20, 2026',
      time: '09:30 AM',
      venue: 'Seminar Hall',
      color: 'from-orange-400 to-amber-500',
      emoji: '🎨',
    },
  ]

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col bg-gradient-to-b from-indigo-700 to-purple-800 p-6 text-white md:flex">
        <h1 className="text-2xl font-extrabold">CampusConnect</h1>
        <p className="mt-1 text-sm text-indigo-200">Student Portal</p>

        <nav className="mt-12 space-y-3">
          <a className="flex items-center gap-3 rounded-xl bg-white/20 p-3 font-semibold">
            <Home size={20} /> Dashboard
          </a>
          <a className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/10">
            <CalendarDays size={20} /> Upcoming Events
          </a>
          <a className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/10">
            <ClipboardList size={20} /> My Registrations
          </a>
          <a className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/10">
            <Bell size={20} /> Notifications
          </a>
          <a className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/10">
            <UserRound size={20} /> My Profile
          </a>
        </nav>

        <button className="mt-auto flex items-center gap-3 rounded-xl p-3 hover:bg-white/10">
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 md:p-9">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-indigo-600">Student Portal</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-800 md:text-3xl">
              Welcome Back, Student! 👋
            </h2>
            <p className="mt-2 text-slate-500">
              Discover events, explore activities and enjoy campus life.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl bg-white p-3 text-slate-600 shadow-sm">
              <Bell size={21} />
            </button>
            <div className="flex items-center gap-3 rounded-xl bg-white p-2 pr-4 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-xl">
                🎓
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Student</p>
                <p className="text-xs text-slate-500">College Member</p>
              </div>
            </div>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-8 text-white shadow-lg">
          <div className="relative z-10 max-w-xl">
            <div className="flex items-center gap-2 text-sm font-medium text-purple-100">
              <Sparkles size={18} /> CAMPUS LIFE STARTS HERE
            </div>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Make Every Moment Count!
            </h2>
            <p className="mt-3 text-sm leading-6 text-purple-100">
              Join exciting events, meet new people and create unforgettable college memories.
            </p>
            <button className="mt-6 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 shadow-md transition hover:scale-105">
              Explore Events
            </button>
          </div>
          <div className="pointer-events-none absolute -right-5 -top-12 text-[180px] opacity-20">
            🎉
          </div>
        </section>

        {/* Statistics */}
        <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-3xl">🎪</div>
            <p className="mt-3 text-sm text-slate-500">Available Events</p>
            <h3 className="mt-1 text-3xl font-extrabold text-slate-800">12</h3>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-3xl">🎟️</div>
            <p className="mt-3 text-sm text-slate-500">My Registrations</p>
            <h3 className="mt-1 text-3xl font-extrabold text-slate-800">03</h3>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-3xl">⏳</div>
            <p className="mt-3 text-sm text-slate-500">Pending Requests</p>
            <h3 className="mt-1 text-3xl font-extrabold text-slate-800">02</h3>
          </div>
        </section>

        {/* Events Heading */}
        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800">
                Upcoming Events ✨
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Find something exciting to participate in.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
              <Search size={18} className="text-slate-400" />
              <input
                placeholder="Search events..."
                className="w-36 text-sm outline-none"
              />
            </div>
          </div>

          {/* Event Cards */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.title}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`flex h-36 items-center justify-center bg-gradient-to-r ${event.color}`}>
                  <span className="text-7xl">{event.emoji}</span>
                </div>

                <div className="p-5">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
                    {event.category}
                  </span>

                  <h3 className="mt-4 text-xl font-extrabold text-slate-800">
                    {event.title}
                  </h3>

                  <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={17} /> {event.date}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <Clock size={17} /> {event.time}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={17} /> {event.venue}
                  </p>

                  <button className="mt-5 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 font-bold text-white transition hover:opacity-90">
                    <span className="inline-flex items-center gap-2">
                      <Ticket size={18} /> View Event
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 text-center text-sm text-slate-400">
          © 2026 CampusConnect · College Event Management System
        </p>

      </main>
    </div>
  )
}

export default StudentDashboard
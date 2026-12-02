function Dashboard() {
  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-pink-700">
        College Event Management
      </h1>

      <p className="mt-3 text-gray-600">
        Welcome to the College Event Management Dashboard!
      </p>

      <a
        href="/create-event"
        className="mt-5 inline-block rounded-lg bg-pink-600 px-5 py-3 text-white"
      >
        Create Event
      </a>
    </div>
  )
}

export default Dashboard
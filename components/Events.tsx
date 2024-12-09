export default function Events() {
  const events = [
    {
      title: "Startup Weekend",
      date: "June 15-17, 2024",
      description: "54-hour event where attendees pitch ideas, form teams, and launch startups."
    },
    {
      title: "E-Summit 2024",
      date: "September 5-7, 2024",
      description: "Annual entrepreneurship summit featuring keynotes, panel discussions, and networking opportunities."
    },
    {
      title: "Pitch Perfect Competition",
      date: "November 20, 2024",
      description: "Elevator pitch competition for aspiring entrepreneurs to win seed funding."
    }
  ]

  return (
    <section id="events" className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Events</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Upcoming E-Cell Events
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Join us for exciting events that will inspire and educate you on your entrepreneurial journey.
          </p>
        </div>

        <div className="mt-10">
          <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
            {events.map((event, index) => (
              <div key={index} className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">{event.title}</h3>
                  <p className="mt-1 max-w-2xl text-sm text-gray-500">{event.date}</p>
                </div>
                <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                  <dl className="sm:divide-y sm:divide-gray-200">
                    <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">Description</dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{event.description}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


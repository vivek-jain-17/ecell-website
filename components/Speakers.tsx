export default function Speakers() {
  const speakers = [
    {
      name: "Jane Doe",
      role: "Founder & CEO, TechStart",
      image: "/placeholder.svg?height=400&width=400"
    },
    {
      name: "John Smith",
      role: "Venture Capitalist, InnoFund",
      image: "/placeholder.svg?height=400&width=400"
    },
    {
      name: "Emily Johnson",
      role: "Serial Entrepreneur",
      image: "/placeholder.svg?height=400&width=400"
    }
  ]

  return (
    <section id="speakers" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Speakers</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Meet Our Inspiring Speakers
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Learn from industry leaders and successful entrepreneurs who share their insights and experiences.
          </p>
        </div>

        <div className="mt-10">
          <ul role="list" className="space-y-4 sm:grid sm:grid-cols-2 sm:gap-6 sm:space-y-0 lg:grid-cols-3 lg:gap-8">
            {speakers.map((speaker) => (
              <li key={speaker.name} className="py-10 px-6 bg-gray-50 text-center rounded-lg xl:px-10 xl:text-left">
                <div className="space-y-6 xl:space-y-10">
                  <img className="mx-auto h-40 w-40 rounded-full xl:w-56 xl:h-56" src={speaker.image} alt="" />
                  <div className="space-y-2 xl:flex xl:items-center xl:justify-between">
                    <div className="font-medium text-lg leading-6 space-y-1">
                      <h3 className="text-blue-600">{speaker.name}</h3>
                      <p className="text-gray-400">{speaker.role}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}


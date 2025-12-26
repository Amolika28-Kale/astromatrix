export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">

      {/* HEADER */}
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow-sm sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-purple-700">Astromatrix</h1>
        <nav className="flex gap-6 font-medium">
          <a href="#about" className="hover:text-purple-600">About</a>
          <a href="#services" className="hover:text-purple-600">Services</a>
          <a href="#astrologers" className="hover:text-purple-600">Astrologers</a>
          <a href="#contact" className="hover:text-purple-600">Contact</a>
        </nav>
        <button className="bg-yellow-400 px-5 py-2 rounded-full font-semibold">
          Consult Now
        </button>
      </header>

      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-10 px-8 py-20 items-center">
        <div>
          <h2 className="text-4xl font-extrabold mb-4">
            Talk to Expert Astrologers Anytime
          </h2>
          <p className="text-gray-600 mb-6">
            Chat or call experienced astrologers for love, career, marriage,
            health & life guidance — anytime, anywhere.
          </p>
          <div className="flex gap-4">
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg">
              Chat Now
            </button>
            <button className="border border-purple-600 text-purple-600 px-6 py-3 rounded-lg">
              Call Astrologer
            </button>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src="https://media.istockphoto.com/id/2223039897/photo/man-looking-at-digital-zodiac-horoscope-in-night-sky.webp?a=1&b=1&s=612x612&w=0&k=20&c=oHwWsZddTeHqo5_5BhDrMRtp2m18-CTLq-IJpvZSEv8="
            className="rounded-xl shadow-lg w-full max-w-md"
          />
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="px-8 py-16 bg-white">
        <h3 className="text-3xl font-bold text-center mb-10">
          Why Choose Astromatrix?
        </h3>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            "Verified Astrologers",
            "100% Privacy",
            "Instant Chat & Call",
            "Affordable Pricing"
          ].map((item) => (
            <div key={item} className="p-6 rounded-xl shadow">
              <h4 className="font-semibold text-lg">{item}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-8 py-16">
        <h3 className="text-3xl font-bold text-center mb-6">About Astromatrix</h3>
        <p className="max-w-3xl mx-auto text-center text-gray-600">
          Astromatrix connects you with India’s top astrologers for personalized
          guidance using Vedic astrology, numerology, tarot, and KP astrology.
          Millions trust us for clarity in life’s most important decisions.
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-8 py-16 bg-white">
        <h3 className="text-3xl font-bold text-center mb-10">
          Astrology Services
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Love & Relationship",
            "Career & Business",
            "Marriage & Kundli",
            "Health Astrology",
            "Numerology",
            "Tarot Reading"
          ].map((service) => (
            <div key={service} className="p-6 rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2">{service}</h4>
              <p className="text-gray-500">
                Accurate predictions and remedies from expert astrologers.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-8 py-16">
        <h3 className="text-3xl font-bold text-center mb-10">
          How Astromatrix Works
        </h3>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          {[
            "Choose Astrologer",
            "Chat or Call Instantly",
            "Get Accurate Guidance"
          ].map((step, i) => (
            <div key={step} className="p-6 bg-white rounded-xl shadow">
              <h4 className="font-semibold text-lg mb-2">
                Step {i + 1}
              </h4>
              <p className="text-gray-500">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ASTROLOGERS */}
      <section id="astrologers" className="px-8 py-16 bg-white">
        <h3 className="text-3xl font-bold text-center mb-10">
          Our Top Astrologers
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {["Astro Rahul", "Astro Neha", "Astro Amit"].map((name) => (
            <div key={name} className="p-6 rounded-xl shadow text-center">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h4 className="font-semibold">{name}</h4>
              <p className="text-gray-500">Vedic Astrology</p>
              <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded">
                Consult
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-8 py-16">
        <h3 className="text-3xl font-bold text-center mb-10">
          What Our Users Say
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Very accurate predictions!",
            "Helped me with my career decision.",
            "Best astrology platform."
          ].map((review, i) => (
            <div key={i} className="p-6 bg-white rounded-xl shadow">
              ⭐⭐⭐⭐⭐
              <p className="mt-2 text-gray-600">{review}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-8 py-16 bg-white">
        <h3 className="text-3xl font-bold text-center mb-10">Contact Us</h3>
        <div className="max-w-xl mx-auto">
          <form className="grid gap-4">
            <input className="border px-4 py-3 rounded-lg" placeholder="Name" />
            <input className="border px-4 py-3 rounded-lg" placeholder="Email" />
            <textarea className="border px-4 py-3 rounded-lg" rows="4" placeholder="Message"></textarea>
            <button className="bg-purple-600 text-white py-3 rounded-lg font-semibold">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500">
        © 2025 Astromatrix. All rights reserved.
      </footer>

    </div>
  );
}

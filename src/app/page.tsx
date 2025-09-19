export default function Page() {
  return (
    <main className="flex flex-col items-center justify-center">
      {/* Navbar */}
      <nav className="w-full flex justify-center gap-6 p-4 bg-gray-800 text-white sticky top-0">
        <a href="#home" className="hover:text-yellow-300">Home</a>
        <a href="#about" className="hover:text-yellow-300">About</a>
        <a href="#contact" className="hover:text-yellow-300">Contact</a>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center p-10">
        <h1 className="text-4xl font-bold mb-4">Explore The World With Us</h1>
        <p className="mb-6 text-lg text-center">Discover breathtaking destinations, unique cultures, and unforgettable adventures. Whether you dream of relaxing on tropical beaches, hiking in the mountains, or exploring vibrant cities, we make your travel dreams come true.</p>
        <img
          src="car.jpeg"
          alt="Home"
          className="rounded-xl shadow-lg"
        />
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center p-10 bg-green-100">
        <h2 className="text-3xl font-semibold mb-4">About Our Travel Agency</h2>
        <p className="mb-6 text-center max-w-xl">
        We are passionate travelers helping you create unforgettable journeys. With years of experience, our team provides personalized travel plans, affordable packages, and the best travel tips. From flights to hotels and guided tours, we take care of everything so you can focus on making memories.
        </p>
        <img
          src="road.jpeg"
          alt="About"
          className="rounded-x5 shadow-lg"
        />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center p-10">
        <h2 className="text-3xl font-semibold mb-4">Get In Touch</h2>
        <p className="mb-6 text-center">Ready to start your next adventure? Contact us today to plan your dream trip. Our team is available 24/7 to assist you with bookings, itineraries, and travel guidance.</p>
        <img
          src="stok.jpeg"
          alt="Contact"
          className="rounded-xl shadow-lg"
        />
      </section>
    </main>
  );
}

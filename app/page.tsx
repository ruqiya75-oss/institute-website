"use client";

import { useState } from "react";



export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const handleSubmit = async () => {
    try {
      

      alert("Application Submitted Successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="bg-black text-white overflow-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">

  <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

    <h1 className="text-2xl font-bold text-blue-400">
      FutureEdge
    </h1>

    <div className="hidden md:flex gap-8 text-gray-300">

      <a href="#home" className="hover:text-blue-400 transition">
        Home
      </a>

      <a href="#courses" className="hover:text-blue-400 transition">
        Courses
      </a>

      <a href="#placements" className="hover:text-blue-400 transition">
        Placements
      </a>

      <a href="#campus" className="hover:text-blue-400 transition">
        Campus
      </a>

      <a href="#admission" className="hover:text-blue-400 transition">
        Admission
      </a>

    </div>

    <a
      href="#admission"
      className="bg-blue-600 px-6 py-3 rounded-full"
    >
      Apply Now
    </a>

  </div>
</nav>
      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center text-center px-6">

        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
            alt="campus"
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-black/80 to-purple-900/70"></div>

        <div className="relative z-10 max-w-5xl">

          <div className="inline-block px-6 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-8">
            Future Focused Education
          </div>

          <h1 className="text-5xl md:text-8xl font-black leading-tight mb-8">
            Build Your Future
            <br />
            With Industry Skills
          </h1>

          <p className="text-xl text-gray-300 mb-10">
            Learn from experts, build real-world projects, and become placement-ready
            for top global companies.
          </p>

          <div className="flex flex-wrap justify-center gap-5">

            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full text-lg font-semibold">
              Apply Now
            </button>

            <button className="border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 px-8 py-4 rounded-full text-lg">
              Download Brochure
            </button>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10">
              <h2 className="text-4xl font-bold text-blue-400">10K+</h2>
              <p className="text-gray-300 mt-2">Students</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10">
              <h2 className="text-4xl font-bold text-blue-400">95%</h2>
              <p className="text-gray-300 mt-2">Placements</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10">
              <h2 className="text-4xl font-bold text-blue-400">500+</h2>
              <p className="text-gray-300 mt-2">Recruiters</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10">
              <h2 className="text-4xl font-bold text-blue-400">50+</h2>
              <p className="text-gray-300 mt-2">Courses</p>
            </div>

          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-16">
            Trending Courses
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-blue-500 transition">
              <h3 className="text-2xl font-bold mb-4">AI & Data Science</h3>
              <p className="text-gray-400 mb-6">
                Learn Machine Learning, Python, AI tools, and real-world projects.
              </p>
              <button className="bg-blue-600 px-6 py-3 rounded-full">
                Explore
              </button>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-blue-500 transition">
              <h3 className="text-2xl font-bold mb-4">Full Stack Development</h3>
              <p className="text-gray-400 mb-6">
                Build modern websites and apps using React, Next.js, and Node.js.
              </p>
              <button className="bg-blue-600 px-6 py-3 rounded-full">
                Explore
              </button>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-blue-500 transition">
              <h3 className="text-2xl font-bold mb-4">Cyber Security</h3>
              <p className="text-gray-400 mb-6">
                Master ethical hacking, cyber defense, and network security.
              </p>
              <button className="bg-blue-600 px-6 py-3 rounded-full">
                Explore
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* PLACEMENTS */}
      <section id="placements" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-5xl font-bold mb-16">
            Placement Success
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h2 className="text-5xl font-bold text-blue-400">₹32LPA</h2>
              <p className="text-gray-400 mt-3">Highest Package</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h2 className="text-5xl font-bold text-blue-400">₹8LPA</h2>
              <p className="text-gray-400 mt-3">Average Package</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h2 className="text-5xl font-bold text-blue-400">500+</h2>
              <p className="text-gray-400 mt-3">Recruiters</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h2 className="text-5xl font-bold text-blue-400">95%</h2>
              <p className="text-gray-400 mt-3">Placement Rate</p>
            </div>

          </div>
        </div>
      </section>

<section className="py-20 bg-zinc-950">

  <h2 className="text-5xl font-bold text-center mb-14">
    Top Recruiters
  </h2>

  <div className="flex flex-wrap justify-center gap-10 text-3xl font-bold text-gray-400">

    <h1>Google</h1>
    <h1>Microsoft</h1>
    <h1>Amazon</h1>
    <h1>Infosys</h1>
    <h1>TCS</h1>
    <h1>Adobe</h1>

  </div>

</section>

<section className="py-24 px-6 bg-black">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-16">
      Scholarships & Financial Aid
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-zinc-900 p-8 rounded-3xl">
        <h3 className="text-2xl font-bold mb-4">
          Merit Scholarship
        </h3>

        <p className="text-gray-400">
          Up to 50% fee waiver for top-performing students.
        </p>
      </div>

      <div className="bg-zinc-900 p-8 rounded-3xl">
        <h3 className="text-2xl font-bold mb-4">
          EMI Support
        </h3>

        <p className="text-gray-400">
          Easy monthly installment options available.
        </p>
      </div>

      <div className="bg-zinc-900 p-8 rounded-3xl">
        <h3 className="text-2xl font-bold mb-4">
          Financial Assistance
        </h3>

        <p className="text-gray-400">
          Special support for deserving students.
        </p>
      </div>

    </div>

  </div>

</section>


      {/* WHY CHOOSE US */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-16">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Industry Mentorship</h3>
              <p className="text-gray-400">
                Learn directly from industry professionals and mentors.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Live Projects</h3>
              <p className="text-gray-400">
                Gain practical experience with real-world projects.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4">Smart Classrooms</h3>
              <p className="text-gray-400">
                Modern classrooms powered by AI learning systems.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-16">
            Student Success Stories
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <p className="text-gray-300 mb-6">
                “The placement support and live projects completely transformed my career.”
              </p>
              <h3 className="font-bold">Aman Sharma</h3>
              <p className="text-blue-400">Placed at Google</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <p className="text-gray-300 mb-6">
                “The mentors helped me become industry-ready with real skills.”
              </p>
              <h3 className="font-bold">Priya Verma</h3>
              <p className="text-blue-400">Placed at Microsoft</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl">
              <p className="text-gray-300 mb-6">
                “Best campus experience and amazing faculty support.”
              </p>
              <h3 className="font-bold">Rahul Mehta</h3>
              <p className="text-blue-400">Placed at Amazon</p>
            </div>

          </div>
        </div>
      </section>

      {/* CAMPUS LIFE */}
      <section id="campus" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-16">
            Campus Life
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
              className="rounded-3xl h-80 object-cover w-full"
              alt="campus"
            />

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              className="rounded-3xl h-80 object-cover w-full"
              alt="students"
            />

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              className="rounded-3xl h-80 object-cover w-full"
              alt="lab"
            />

          </div>
        </div>
      </section>

      {/* ADMISSION FORM */}
      <section id="admission" className="py-24 px-6 bg-black">
        <div className="max-w-3xl mx-auto bg-zinc-900 p-10 rounded-3xl border border-zinc-800">

          <h2 className="text-4xl font-bold text-center mb-10">
            Apply For Admission
          </h2>

          <div className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full p-4 rounded-xl bg-zinc-800 text-white outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full p-4 rounded-xl bg-zinc-800 text-white outline-none"
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full p-4 rounded-xl bg-zinc-800 text-white outline-none"
            />

            <input
              type="text"
              placeholder="Interested Course"
              value={formData.course}
              onChange={(e) =>
                setFormData({ ...formData, course: e.target.value })
              }
              className="w-full p-4 rounded-xl bg-zinc-800 text-white outline-none"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl text-lg font-semibold transition"
            >
              Apply Now
            </button>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 py-10 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-blue-400 mb-4">
            FutureEdge Institute
          </h2>

          <p className="text-gray-400 mb-6">
            Empowering students with future-ready skills and global career opportunities.
          </p>

          <div className="flex justify-center gap-6 text-gray-400">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">YouTube</a>
            <a href="#">Facebook</a>
          </div>

        </div>
      </footer>
      <a
  href="https://wa.me/919999999999"
  target="_blank"
  className="fixed bottom-6 right-6 bg-green-500 px-5 py-4 rounded-full text-white font-bold shadow-2xl"
>
  WhatsApp
</a>

    </main>
  );
}
"use client";
import React, { useState, useEffect } from "react";
import {
  Heart,
  Calendar,
  MapPin,
  Clock,
  Music,
  Send,
  Check,
  Utensils,
} from "lucide-react";
const headerName = " K.Duy & T.Vân";

// --- Custom SVGs for Traditional Motifs ---

const DoubleHappiness = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor">
    <path
      d="M15,20 h10 v20 h20 v-20 h10 v20 h20 v-20 h10 v60 h-10 v-20 h-20 v20 h-10 v-20 h-20 v20 h-10 z M30,45 h30 M30,55 h30"
      stroke="currentColor"
      strokeWidth="5"
      fill="none"
    />
  </svg>
);

const Lantern = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    stroke="none"
  >
    <path d="M12 2C8 2 6 5 6 9C6 11 7 13 9 14V20C9 21.1 9.9 22 11 22H13C14.1 22 15 21.1 15 20V14C17 13 18 11 18 9C18 5 16 2 12 2ZM11 20H13V15H11V20ZM12 4C14.5 4 16 6.5 16 9C16 10.5 15.2 12 14.2 13H9.8C8.8 12 8 10.5 8 9C8 6.5 9.5 4 12 4Z" />
  </svg>
);

// --- Components ---

const Navigation = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-red-900/95 backdrop-blur-md shadow-lg py-4 border-b border-amber-500/30">
    <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
      <div className="font-serif text-2xl text-amber-400 tracking-widest font-bold flex items-center gap-2">
        <span className="border-2 border-amber-400 p-1 rounded-sm text-xs px-2">
          囍
        </span>
        {headerName}
      </div>
      <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-amber-100/80 font-medium">
        <a href="#home" className="hover:text-amber-400 transition-colors">
          Home
        </a>
        <a href="#story" className="hover:text-amber-400 transition-colors">
          Our Journey
        </a>
        <a href="#details" className="hover:text-amber-400 transition-colors">
          Details
        </a>
        <a
          href="#rsvp"
          className="hover:text-amber-400 transition-colors font-semibold"
        >
          RSVP
        </a>
      </div>
      <a
        href="#rsvp"
        className="md:hidden bg-amber-500 text-red-900 px-4 py-2 rounded text-xs uppercase tracking-widest font-bold"
      >
        RSVP
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section
    id="home"
    className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20 bg-red-900 relative overflow-hidden"
  >
    {/* Decorative background pattern */}
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: "radial-gradient(#fbbf24 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }}
    ></div>

    <div className="absolute top-0 left-0 w-96 h-96 bg-red-800 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-950 rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>

    <div className="z-10 animate-fade-in-up border-4 border-double border-amber-500/50 p-8 md:p-12 relative max-w-4xl bg-red-900/50 backdrop-blur-sm">
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-amber-500 -mt-2 -ml-2"></div>
      <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-amber-500 -mt-2 -mr-2"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-amber-500 -mb-2 -ml-2"></div>
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-amber-500 -mb-2 -mr-2"></div>

      <p className="text-amber-200 uppercase tracking-[0.4em] text-sm mb-4">
        The Wedding Of
      </p>

      <div className="mb-6">
        <span className="text-6xl md:text-8xl text-amber-500 block mb-2">
          囍
        </span>
      </div>

      <h2 className="font-serif text-5xl md:text-3xl text-amber-50 mb-6 leading-tight">
        Đào Khánh Duy <br />
        <span className="text-amber-500 mx-2">&</span> <br /> Quách Tiểu Vân
      </h2>

      <div className="flex items-center justify-center gap-4 text-amber-200 mb-10 font-light text-lg">
        <span className="w-12 h-[1px] bg-amber-500"></span>
        <p className="tracking-widest uppercase">December 07th, 2025</p>
        <span className="w-12 h-[1px] bg-amber-500"></span>
      </div>

      <Countdown targetDate={new Date("2025-12-07T18:00:00")} />
    </div>

    <div className="absolute bottom-10 animate-bounce text-amber-500/50">
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M19 14l-7 7m0 0l-7-7m7 7V3"
        ></path>
      </svg>
    </div>
  </section>
);

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const TimeBox = ({ value, label }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <div className="w-16 h-16 md:w-20 md:h-20 border-2 border-amber-500/30 bg-red-950/50 rounded flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
        <span className="text-2xl md:text-3xl font-serif text-amber-50">
          {value}
        </span>
      </div>
      <span className="text-xs uppercase tracking-widest text-amber-500/80">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex justify-center flex-wrap">
      <TimeBox value={timeLeft.days} label="Days" />
      <TimeBox value={timeLeft.hours} label="Hours" />
      <TimeBox value={timeLeft.minutes} label="Mins" />
      <TimeBox value={timeLeft.seconds} label="Secs" />
    </div>
  );
};

const Story = () => (
  <section id="story" className="py-24 bg-amber-50 px-4 relative">
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <div className="w-16 h-16 mx-auto mb-6 text-red-800 bg-amber-100 rounded-full flex items-center justify-center border-2 border-red-800">
        <Heart className="w-8 h-8" />
      </div>
      <h2 className="font-serif text-4xl text-red-900 mb-8">Our Journey</h2>
      <p className="text-red-950/80 leading-relaxed text-lg mb-12 font-serif italic max-w-2xl mx-auto">
        "Fate brings people together from a thousand miles away."
      </p>
      <p className="text-red-900/70 leading-relaxed mb-12">
        It started with a coffee shop mix-up in 2024. What began as an
        accidental exchange of lattes turned into a conversation that never
        really ended. Five years, three apartments, and one golden retriever
        later, we are ready to start our greatest adventure yet.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 px-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-80 bg-red-100 rounded-sm p-2 shadow-lg rotate-1 hover:rotate-0 transition-transform duration-500"
          >
            <div className="w-full h-full border border-red-200 relative overflow-hidden bg-white">
              <img
                src={`https://images.unsplash.com/photo-${
                  i === 1
                    ? "1606800052052-a08af7148866"
                    : i === 2
                    ? "1519741497674-611481863552"
                    : "1519225421980-715cb0215aed"
                }?q=80&w=800&auto=format&fit=crop`}
                alt="Couple"
                className="w-full h-full object-cover filter sepia-[0.3] hover:sepia-0 transition-all duration-700"
              />
              <div className="absolute inset-0 border-2 border-amber-500/20 m-2"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Details = () => (
  <section
    id="details"
    className="py-24 bg-red-900 px-4 relative overflow-hidden"
  >
    {/* Background Pattern */}
    <div
      className="absolute inset-0 opacity-5"
      style={{
        backgroundImage: "radial-gradient(#fbbf24 2px, transparent 2px)",
        backgroundSize: "40px 40px",
      }}
    ></div>

    <div className="max-w-5xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl text-amber-50 mb-4">
          Celebration Details
        </h2>
        <div className="flex justify-center items-center gap-4 text-amber-500/60">
          <span className="h-[1px] w-12 bg-current"></span>
          <span className="text-xl">囍</span>
          <span className="h-[1px] w-12 bg-current"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: Clock,
            title: "Đón Khách",
            time: "6:00 PM",
            desc: "Tại Sảnh Hapus",
          },
          {
            icon: MapPin,
            title: "Địa Điểm",
            time: "6:00 PM",
            desc: "Asiana Plaza\n284-286, 30/4 Đ. Vườn Lài, Phú Thọ Hoà, Tân Phú, HCM",
            featured: true,
          },
          {
            icon: Utensils,
            title: "Làm Lễ",
            time: "7:30 PM",
            desc: "Mời khách lên tiệc",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className={`${
              item.featured
                ? "md:-mt-8 bg-red-800 border-amber-500"
                : "bg-red-950 border-red-900"
            } p-8 rounded shadow-xl text-center border-2 hover:border-amber-500 transition-colors group relative overflow-hidden`}
          >
            {/* Corner frames */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-500/30 group-hover:border-amber-500 transition-colors"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-500/30 group-hover:border-amber-500 transition-colors"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-amber-500/30 group-hover:border-amber-500 transition-colors"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-amber-500/30 group-hover:border-amber-500 transition-colors"></div>

            <div className="w-12 h-12 bg-red-900 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-500 border border-amber-500/30 group-hover:scale-110 transition-transform">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-amber-50 mb-2">
              {item.title}
            </h3>
            <p className="text-amber-500 font-semibold mb-4 tracking-widest text-sm">
              {item.time}
            </p>
            <p className="text-amber-100/70 text-sm leading-relaxed whitespace-pre-line">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const RSVP = () => {
  const [formState, setFormState] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState("submitting");
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  if (formState === "success") {
    return (
      <section id="rsvp" className="py-24 bg-amber-50 px-4 text-center">
        <div className="max-w-md mx-auto py-12 border-4 border-double border-red-200 p-8 rounded bg-white">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce text-amber-50">
            <span className="text-2xl font-bold">囍</span>
          </div>
          <h2 className="font-serif text-3xl mb-4 text-red-900">Thank You!</h2>
          <p className="text-red-800/70 mb-8">
            We look forward to celebrating our special day with you.
          </p>
          <button
            onClick={() => setFormState("idle")}
            className="text-sm underline text-red-600 hover:text-red-800"
          >
            Submit another response
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="py-24 bg-amber-50 px-4">
      {/* Red Envelope Style Container */}
      <div className="max-w-lg mx-auto bg-red-700 rounded-lg shadow-2xl overflow-hidden relative">
        <div className="h-4 bg-amber-500 opacity-20"></div>
        <div className="p-8 md:p-12 border-t-8 border-red-800">
          <div className="text-center mb-10">
            <div className="inline-block border-2 border-amber-500/50 p-3 rounded-full mb-4">
              <Send className="w-6 h-6 text-amber-500" />
            </div>
            <h2 className="font-serif text-3xl text-amber-50 mb-2">RSVP</h2>
            <p className="text-amber-200/80 text-sm tracking-wide">
              Please respond by September 1st
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-amber-200 mb-2">
                Honored Guest
              </label>
              <input
                required
                type="text"
                className="w-full bg-red-800/50 border border-red-600 rounded px-4 py-3 text-amber-50 placeholder-red-400 focus:outline-none focus:border-amber-500 transition-colors"
                placeholder="Your Full Name"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-amber-200 mb-2">
                  Attendance
                </label>
                <select className="w-full bg-red-800/50 border border-red-600 rounded px-4 py-3 text-amber-50 focus:outline-none focus:border-amber-500">
                  <option>Joyfully Accepts</option>
                  <option>Regretfully Declines</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-amber-200 mb-2">
                  Guests
                </label>
                <select className="w-full bg-red-800/50 border border-red-600 rounded px-4 py-3 text-amber-50 focus:outline-none focus:border-amber-500">
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={formState === "submitting"}
              className="w-full bg-amber-500 text-red-900 py-4 rounded font-bold uppercase tracking-widest text-xs hover:bg-amber-400 transition-colors duration-300 mt-6 shadow-lg flex justify-center items-center gap-2"
            >
              {formState === "submitting" ? "Sending..." : "Confirm Attendance"}
            </button>
          </form>
        </div>
        <div className="h-4 bg-red-800 absolute bottom-0 left-0 right-0"></div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-red-950 text-amber-500/60 py-12 text-center text-sm border-t border-red-900">
    <div className="font-serif text-2xl text-amber-500 mb-6 tracking-widest font-bold">
      {headerName}
    </div>
    <div className="flex justify-center gap-4 mb-8">
      <span className="text-2xl">囍</span>
    </div>
    <p className="mb-2">Wishing you double happiness and prosperity.</p>
    <p className="text-xs opacity-50">
      © 2025 Đào Khánh Duy & Quách Tiểu Vân's Wedding
    </p>
  </footer>
);

// --- Main App Component ---

export default function App() {
  return (
    <div className="font-sans antialiased text-stone-800 selection:bg-amber-200 selection:text-red-900 scroll-smooth bg-red-900">
      {/* Inject Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
        
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Lato', sans-serif; }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #450a0a;
        }
        ::-webkit-scrollbar-thumb {
          background: #78350f;
          border-radius: 5px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #d97706;
        }

        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        html { scroll-behavior: smooth; }
      `}</style>

      <Navigation />
      <Hero />
      <Story />
      <Details />
      <RSVP />
      <Footer />
    </div>
  );
}

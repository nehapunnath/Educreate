import React from 'react';
import {
  GraduationCap, Gift, Backpack, BookOpen, Pencil, BookMarked, Laptop,
  CheckCircle2, FileText, User, CreditCard, Check,
  Sparkles, ArrowRight, Star, QrCode,
} from 'lucide-react';

const FORM_URL = 'https://forms.gle/cMPKHFgn7tcqgGyi9';

/* 👉 Put your payment QR image in /public (e.g. /public/payment-qr.png)
   and set the path below. While it is empty, a placeholder box is shown. */
const QR_SRC = ''; // e.g. '/payment-qr.png'

const chunky = 'border-4 border-purple-900 shadow-[0_8px_0_0_#581c87]';

/* EDUCREATE as colourful alphabet blocks */
const BRAND = [
  ['E', 'bg-yellow-300'], ['D', 'bg-pink-400 text-white'], ['U', 'bg-sky-400 text-white'],
  ['C', 'bg-green-400'], ['R', 'bg-orange-400 text-white'], ['E', 'bg-purple-600 text-white'],
  ['A', 'bg-yellow-300'], ['T', 'bg-pink-400 text-white'], ['E', 'bg-sky-400 text-white'],
];

const Wave = ({ className = '', fill = '#fff' }) => (
  <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block w-full h-12 md:h-20 ${className}`}>
    <path fill={fill} d="M0 40 Q 90 0 180 40 T 360 40 T 540 40 T 720 40 T 900 40 T 1080 40 T 1260 40 T 1440 40 V80 H0 Z" />
  </svg>
);

const Cloud = ({ className = '' }) => (
  <div className={`absolute flex items-end ${className}`} aria-hidden="true">
    <span className="w-10 h-10 bg-white rounded-full" />
    <span className="w-16 h-16 bg-white rounded-full -ml-3" />
    <span className="w-12 h-12 bg-white rounded-full -ml-4" />
  </div>
);

const Home = () => (
  <div className="min-h-screen font-body text-purple-950 bg-white selection:bg-yellow-300">

    {/* HERO */}
    <div className="relative overflow-hidden bg-sky-200">
      <Cloud className="top-8 left-[6%] opacity-90 animate-bob" />
      <Cloud className="top-40 right-[8%] scale-125 opacity-90 animate-bob [animation-delay:1.5s]" />
      <Star className="absolute bottom-32 left-[8%] text-yellow-400 fill-yellow-300 animate-bob [animation-delay:.5s]" size={36} />
      <Star className="absolute top-24 right-[28%] text-yellow-400 fill-yellow-300 animate-bob [animation-delay:.5s]" size={36} />
      <Star className="absolute top-60 left-[24%] text-pink-400 fill-pink-300 animate-bob [animation-delay:2s]" size={28} />
      <Star className="absolute bottom-32 right-[18%] text-purple-500 fill-purple-300 animate-bob [animation-delay:1s]" size={32} />

      <header className="relative text-center pt-10 px-4">
        {/* Highlighted brand name: alphabet blocks */}
        <h1 aria-label="EDUCREATE" className="flex justify-center gap-1 sm:gap-2 md:gap-3 mb-8">
          {BRAND.map(([ch, color], i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`${color} w-8 h-11 sm:w-12 sm:h-16 md:w-20 md:h-28 flex items-center justify-center rounded-xl md:rounded-3xl border-[3px] md:border-4 border-purple-900 shadow-[0_5px_0_0_#581c87] md:shadow-[0_10px_0_0_#581c87] font-display font-bold text-2xl sm:text-4xl md:text-7xl animate-bob`}
              style={{ animationDelay: `${i * 0.18}s` }}
            >
              {ch}
            </span>
          ))}
        </h1>
        <p className="inline-block bg-white rounded-full border-[3px] border-purple-900 PT-3 px-5 py-1.5 font-bold text-sm md:text-base">
         <span className='text-xl font-bold text-pink-600'>Student Scholarship Program 2026–27 </span>  <br/>
          An Independent Educational Initiative
        </p>
       
      </header>

      <div className="relative text-center px-4 pt-12 pb-10 space-y-8">
        <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
          Rewarding <br className="md:hidden" />
          <span className={`inline-block bg-yellow-300 rounded-[2rem] px-5 py-1 ${chunky} text-purple-900`}>
            Academic Excellence
          </span>
        </h2>
        <p className={`inline-flex items-center gap-3 bg-pink-400 text-white rounded-full px-6 py-3 text-base md:text-xl font-bold ${chunky}`}>
          Supporting Your Child's Learning Journey
        </p>
      </div>
      <Wave fill="#fff" />
    </div>

    <main className="max-w-6xl mx-auto px-4 space-y-24 pb-24 pt-6">

      {/* ELIGIBILITY */}
      <section className={`max-w-3xl mx-auto bg-purple-100 rounded-[2.5rem] p-7 md:p-10 flex flex-col md:flex-row items-center gap-6 ${chunky}`}>
        
        <div className="text-center md:text-left">
          <h3 className="font-display text-3xl md:text-4xl font-bold mb-2">Eligibility Check</h3>
          <p className="text-lg md:text-xl leading-relaxed font-semibold">
            Students who have secured{' '}
            <span className="inline-block bg-yellow-300 border-4 border-purple-900 rounded-2xl px-3 font-display text-2xl md:text-3xl">
              80% or above
            </span>{' '}
            in their previous academic year's examination are eligible to apply.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section>
        <h2 className="font-display text-4xl md:text-6xl font-bold text-center flex items-center justify-center gap-3 mb-12">
          <Gift className="text-pink-500" size={46} />
          Scholarship Benefits
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          <Benefit icon={<Backpack size={46} />} title="School Bag" bg="bg-sky-300" />
          <Benefit icon={<BookOpen size={46} />} title="Notebooks" bg="bg-orange-300" />
          <Benefit icon={<Pencil size={46} />} title="Stationery Kit" bg="bg-pink-300" />
          <Benefit icon={<BookMarked size={46} />} title="Study Materials" bg="bg-green-300" />
          <Benefit icon={<Laptop size={46} />} title="LMS Portal" bg="bg-purple-300" />
        </div>
      </section>

      {/* FEE + COVERAGE */}
      <section className="grid lg:grid-cols-[auto_1fr] gap-10 items-center">
        <div className="mx-auto">
          <div className={`w-72 h-72 md:w-80 md:h-80 rounded-full bg-yellow-300 flex flex-col items-center justify-center text-center ${chunky} animate-bob`}>
            <h3 className="font-bold text-lg text-purple-800">Registration Fee</h3>
            <div className="font-display text-8xl font-bold text-purple-900 leading-none my-1">₹780</div>
            <p className="font-bold bg-white border-4 border-purple-900 rounded-full px-5 py-0.5 text-lg">per student</p>
          </div>
        </div>

        <div className={`bg-green-100 rounded-[2.5rem] p-7 md:p-10 ${chunky}`}>
          <h3 className="font-display text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
            <span className="bg-green-400 border-4 border-purple-900 rounded-full p-1.5"><Check size={24} strokeWidth={4} /></span>
            What Does the ₹780 Cover?
          </h3>
          <ul className="space-y-3">
            <Cover text="Student registration, processing and eligibility verification" />
            <Cover text="Educational benefit kit (school bag, notebooks and stationery)" />
            <Cover text="Special study materials for better learning and exam preparation" />
            <Cover text="Access to the EDUCATE LMS portal with online study resources, practice activities and learning support" />
          </ul>
        </div>
      </section>

      {/* PAYMENT QR */}
      
      {/* STEPS */}
      <section>
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-6xl font-bold">How to Register?</h2>
          <p className="mt-3 text-lg font-semibold text-purple-700">Follow these simple steps to secure your scholarship.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Step n="1" bg="bg-sky-300" icon={<FileText size={34} />} title="Fill the Form" desc="Complete the EDUCATE Google Form." />
          <Step n="2" bg="bg-orange-300" icon={<User size={34} />} title="Enter Details" desc="Provide student and parent details." />
          <Step n="3" bg="bg-pink-300" icon={<CreditCard size={34} />} title="Payment" desc="Complete the registration fee payment." />
          <Step n="4" bg="bg-green-300" icon={<CheckCircle2 size={34} />} title="Confirmation" desc="Receive the registration confirmation." />
        </div>
      </section>

      <section className={`max-w-3xl mx-auto bg-pink-100 rounded-[2.5rem] p-7 md:p-10 flex flex-col md:flex-row items-center gap-8 ${chunky}`}>
        <div className="relative shrink-0 bg-white rounded-3xl border-4 border-purple-900 p-4">
          <div className="w-56 h-56 md:w-64 md:h-64 flex items-center justify-center rounded-2xl overflow-hidden">
            {QR_SRC ? (
              <img src={QR_SRC} alt="Payment QR code" className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-center border-4 border-dashed border-purple-300 rounded-2xl p-4 text-purple-400">
                <QrCode size={72} strokeWidth={1.5} />
                <span className="font-bold text-sm">Place your payment QR code here</span>
              </div>
            )}
          </div>
        </div>
        <div className="text-center md:text-left space-y-4">
          <h3 className="font-display text-4xl md:text-5xl font-bold flex items-center justify-center md:justify-start gap-3">
            <CreditCard className="text-pink-500" size={40} />
            Scan to Pay
          </h3>
          <p className="inline-block bg-yellow-300 border-4 border-purple-900 rounded-full px-6 py-1.5 font-display text-2xl font-bold">
            ₹780 per student
          </p>
        </div>
      </section>


      {/* CTA */}
      <section className={`relative overflow-hidden bg-purple-700 text-white rounded-[3rem] text-center px-6 py-14 md:py-20 ${chunky}`}>
        <h3 className="font-display text-4xl md:text-6xl font-bold mb-9">Ready to take the next step?</h3>
        <a
          href={FORM_URL}
          className="inline-flex items-center gap-3 bg-yellow-300 text-purple-900 rounded-full border-4 border-purple-900 text-2xl md:text-3xl font-display font-bold py-5 px-10 md:px-14 shadow-[0_8px_0_0_#581c87] hover:scale-105 active:translate-y-2 active:shadow-none transition-all focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-yellow-300"
        >
          <FileText size={30} />
          Register Now
          <ArrowRight size={30} />
        </a>
        <p className="mt-9 inline-flex items-center gap-2 bg-white/15 rounded-full px-6 py-3 font-bold">
          Fill out the EDUCATE Google Registration Form
        </p>
      </section>
    </main>

    <footer className="bg-purple-950 text-purple-200 text-center py-10 px-4 text-sm font-semibold">
      <div className="max-w-4xl mx-auto space-y-4">
        <p>Scholarship benefits are subject to eligibility verification and program terms.</p>
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-white font-bold">
          <span>EDUCATE</span><span className="text-yellow-300">-</span>
          <span>Recognizing Talent</span><span className="text-pink-300">•</span>
          <span>Rewarding Excellence</span><span className="text-sky-300">•</span>
          <span>Empowering Futures</span>
        </p>
      </div>
    </footer>
  </div>
);

const Benefit = ({ icon, title, bg }) => (
  <div className={`w-44 md:w-48 ${bg} rounded-[2rem] ${chunky} p-6 flex flex-col items-center text-center gap-4 hover:scale-105 transition-transform`}>
    <div className="bg-white border-4 border-purple-900 rounded-full p-4">{icon}</div>
    <h4 className="font-display text-xl font-bold leading-tight">{title}</h4>
  </div>
);

const Cover = ({ text }) => (
  <li className="flex items-start gap-3 bg-white border-4 border-purple-900 rounded-2xl p-4">
    <CheckCircle2 className="text-green-600 shrink-0 mt-0.5" size={26} strokeWidth={3} />
    <span className="text-lg font-semibold leading-relaxed">{text}</span>
  </li>
);

const Step = ({ n, bg, icon, title, desc }) => (
  <div className={`relative ${bg} rounded-[2rem] ${chunky} pt-12 pb-8 px-6 text-center mt-6 hover:scale-105 transition-transform`}>
    <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-yellow-300 border-4 border-purple-900 flex items-center justify-center font-display text-3xl font-bold">{n}</div>
    <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-white border-4 border-purple-900 flex items-center justify-center">{icon}</div>
    <h4 className="font-display text-2xl font-bold mb-2">{title}</h4>
    <p className="font-semibold">{desc}</p>
  </div>
);

export default Home;
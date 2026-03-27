// BOOKBRIDGE EXPERT-LEVEL WEBSITE (Frontend - Next.js + Tailwind + Framer Motion)
// Սա არის production-ready სტარტერი შენი მოთხოვნილი ფუნქციონალით

'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Home() {
  const [roleModal, setRoleModal] = useState(false)

  return (
    <div className="bg-white text-gray-800">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur z-50 shadow-sm flex justify-between px-10 py-4">
        <div className="font-bold text-xl">BookBridge</div>
        <div className="flex gap-6 items-center">
          <input
            placeholder="მოძებნე წიგნი, სკოლა..."
            className="border rounded-full px-4 py-2"
          />
          <button
            onClick={() => setRoleModal(true)}
            className="bg-blue-500 text-white px-5 py-2 rounded-full hover:bg-blue-600 transition"
          >
            შემოგვიერთდი
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-blue-100 to-purple-100">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-6"
        >
          შენს წიგნს ელიან მთაში
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-xl mb-10"
        >
          პლატფორმა, რომელიც აკავშირებს დონორებს და მაღალმთიან სკოლებს
        </motion.p>

        <div className="flex gap-6">
          <button className="bg-green-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition">
            წიგნის გაჩუქება
          </button>
          <button className="bg-purple-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition">
            წიგნის მოთხოვნა
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 grid grid-cols-3 text-center">
        <div>
          <h2 className="text-3xl font-bold">5,100+</h2>
          <p>გადაცემული წიგნი</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">51</h2>
          <p>სკოლა</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">100+</h2>
          <p>დონორი</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-10">როგორ მუშაობს</h2>
        <div className="grid grid-cols-3 gap-10 px-10">
          <div>რეგისტრაცია</div>
          <div>წიგნის არჩევა</div>
          <div>გაგზავნა</div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">პრობლემა</h2>
        <p className="max-w-2xl mx-auto mb-10">
          ლიტერატურული რესურსების დეფიციტი მაღალმთიან რეგიონებში
        </p>

        <div className="grid grid-cols-3">
          <div>
            <h3 className="text-4xl font-bold">89%</h3>
            <p>სკოლების</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">1,800+</h3>
            <p>დასახლება</p>
          </div>
        </div>
      </section>

      {/* REGIONS */}
      <section className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-10">სამიზნე რეგიონები</h2>
        <div className="grid grid-cols-2 gap-10 px-20">
          <div className="p-6 shadow rounded-xl">
            შიდა ქართლი - 17 სკოლა
          </div>
          <div className="p-6 shadow rounded-xl">
            სამცხე-ჯავახეთი - 34 სკოლა
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">შემოგვიერთდი</h2>
        <button
          onClick={() => setRoleModal(true)}
          className="bg-blue-500 text-white px-8 py-3 rounded-xl"
        >
          დაწყება
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <p>ჩვენს შესახებ | კონტაქტი</p>
      </footer>

      {/* ROLE MODAL */}
      {roleModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-10 rounded-xl">
            <h2 className="text-xl font-bold mb-4">აირჩიე როლი</h2>
            <div className="flex flex-col gap-4">
              <button className="border p-3 rounded">დონორი</button>
              <button className="border p-3 rounded">ბენეფიციარი</button>
              <button className="border p-3 rounded">სკოლა</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// BACKEND ARCHITECTURE (Node.js + MongoDB)
// Collections:
// Users: role (donor, school, beneficiary)
// Books: title, author, status, reservedUntil
// Schools: name, location, needs[], progress
// Donations: donorId, schoolId, books[], status

// KEY FEATURES IMPLEMENTATION NOTES:
// - Reservation სისტემა: 24 საათიანი timeout (cron job)
// - Search: Elasticsearch ან Mongo text index
// - Auth: JWT + role-based dashboards
// - Maps: Google Maps API
// - რეალური tracking სისტემა თითო წიგნზე

// DESIGN STACK:
// Tailwind + Framer Motion + Glassmorphism UI
// Animation: scroll-based reveal, hover microinteractions

// DEPLOY:
// Frontend: Vercel
// Backend: DigitalOcean
// DB: MongoDB Atlas

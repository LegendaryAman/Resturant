import React from 'react'
import { MdLocalPhone } from "react-icons/md";
import { IoMdMail } from "react-icons/io";
import { IoLocation } from "react-icons/io5";

const Contactus = () => {
  return (
    <section className="py-16 px-4 bg-orange-700">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 id="contactus" className="font-bold text-4xl text-white">
          Contact Us
        </h1>

        <p className="font-medium text-white mt-3">
          Your next delicious meal is only one contact away!!
        </p>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 justify-center">

        {/* Contact Form */}
        <form className="flex flex-col gap-5 bg-white p-8 rounded-2xl shadow-md w-full md:w-1/2">

          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-none"
          ></textarea>

          <button
            className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition duration-300"
           id="book">
            Book Online
          </button>

        </form>

        {/* Contact Info */}
        <div className="flex flex-col gap-6 bg-orange-100 p-8 rounded-2xl shadow-md w-full md:w-1/2">

          <h1 className="text-3xl font-bold text-gray-800">
            Contact Information
          </h1>

          <div className="flex flex-col gap-5 text-gray-700">

            <p className="flex items-center gap-3">
              <IoLocation className="text-orange-500 text-2xl" />
              Shabari Restaurant, Navapur Road, Boisar
            </p>

            <p className="flex items-center gap-3">
              <MdLocalPhone className="text-orange-500 text-2xl" />
              +91 123456789
            </p>

            <p className="flex items-center gap-3">
              <IoMdMail className="text-orange-500 text-2xl" />
              shabari123@gmail.com
            </p>

          </div>

          {/* Opening Hours */}
          <div className="border-t border-gray-300 pt-5">

            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Opening Hours
            </h2>

            <div className="flex flex-col gap-3 text-gray-700">

              <p className="flex justify-between">
                <span>Mon - Fri : 10 AM - 9 PM</span>
              </p>

              <p className="flex justify-between">
                <span>Sat - Sun : 9 AM - 10 PM</span>
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Contactus
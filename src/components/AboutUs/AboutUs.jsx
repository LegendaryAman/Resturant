import React from "react";
import Restaurant from "../../assets/restaurant01.jpg";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <section id="about" className="py-16 px-6 bg-orange-600 text-white">
      
      {/* Main Container */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Image Section */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative group">

            {/* Background Glow */}
            <div className="absolute -inset-2 bg-white/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 duration-500"></div>

            {/* Image */}
            <img
              src={Restaurant}
              alt="Restaurant Interior"
              className="
                relative
                w-full
                max-w-[500px]
                h-[350px]
                object-cover
                rounded-3xl
                border-4
                border-black/30
                shadow-2xl
                transition-all
                duration-500
                group-hover:scale-105
                group-hover:rotate-1"/>
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 space-y-6">
          
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            About Us
          </h2>

          <p className="text-lg leading-8 text-orange-100">
            Welcome to our restaurant, where delicious food meets a warm and
            comfortable atmosphere. We are passionate about serving fresh,
            high-quality meals prepared with love and authentic flavors.
          </p>

          <p className="text-lg leading-8 text-orange-100">
            Whether you are here for a family dinner, a casual lunch, or a
            special celebration, we promise an unforgettable dining experience
            filled with taste and happiness.
          </p>

          {/* Button */}
          <Link to="/menu">
          <button className="bg-white text-orange-600 px-6 py-3 rounded-full m-auto font-semibold hover:bg-orange-100 transition duration-300 shadow-lg">
            Explore Menu
          </button>
          </Link>
         

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
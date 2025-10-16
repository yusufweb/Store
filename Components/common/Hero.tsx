import React from "react";
import Image from "next/image";

const Hero: React.FC = () => {
  return (
    <section className="w-full bg-white flex flex-col items-center justify-between h-[100vh] pt-10 relative overflow-hidden">
      {/* Faded Gradient Top Left */}
      <div
        className="absolute top-15 left-15 w-72 h-72 pointer-events-none rounded-full"
        style={{
          background: "radial-gradient(circle at top left, #6366f1 0%, transparent 80%)",
          opacity: 0.15,
          zIndex: 0,
        }}
      />
        {/* Faded Gradient Top Left */}
      <div
        className="absolute top-15 right-15 w-72 h-72 pointer-events-none rounded-full"
        style={{
          background: "radial-gradient(circle at top left, #6366f1 0%, transparent 80%)",
          opacity: 0.15,
          zIndex: 0,
        }}
      />
      {/* Faded Gradient Bottom Right */}
      <div
        className="absolute bottom-0 right-100 w-120 h-120 pointer-events-none rounded-full"
        style={{
          background: "radial-gradient(circle at bottom right, #6366f1 0%, transparent 80%)",
          opacity: 0.15,
          zIndex: 0,
        }}
      />
      <div className="w-full flex flex-col justify-center items-center mb-8 md:mb-0 text-center relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Discover Amazing Deals!
        </h1>
        <p className="text-sm md:text-xl mb-6">
          Shop the latest products at unbeatable prices. Your one-stop store for
          everything!
        </p>
        <button className="px-6 py-2 bg-white text-indigo-600 font-semibold rounded shadow hover:bg-indigo-100 transition">
          Shop Now
        </button>
      </div>
      <div className="md:w-1/2 w-full flex justify-center items-center relative z-10">
        <Image
          src="/images/hero-img-1.png"
          alt="Shoppings"
          className="w-full max-w-md object-cover"
          width={500}
          height={500} 
          priority
        />
      </div>
    </section>
  );
};

export default Hero;

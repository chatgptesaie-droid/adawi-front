import { useState, useEffect } from "react";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const testimonials = [
    {
      text: "Service exceptionnel et produits de qualité. Je recommande vivement cette boutique.",
      author: "Marie Dubois",
    },
    {
      text: "Des vêtements élégants et durables. L'équipe est très à l'écoute.",
      author: "Jean Martin",
    },
    {
      text: "Des vêtements élégants et résistants. L'équipe est très professionnelle.",
      author: "Jean Marc",
    },
  ];

  const changeIndex = (offset: number) => {
    setIndex((prev) => (prev + offset + testimonials.length) % testimonials.length);
  };

  // Défilement automatique toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="bg-gray-100 px-4 py-12 text-center text-black">
      <h2 className="text-2xl font-bold mb-8">Avis Clients</h2>

      <div className="max-w-2xl mx-auto">

        {/* Guillemet ouvrant */}
        <div className="text-5xl leading-none text-adawi-gold font-serif mb-4">&ldquo;</div>

        {/* Texte du témoignage */}
        <p className="text-base text-gray-700 leading-relaxed mb-4 min-h-[72px] transition-opacity duration-300">
          {testimonials[index].text}
        </p>

        {/* Auteur */}
        <p className="font-semibold text-adawi-brown mb-4">
           {testimonials[index].author}
        </p>

        {/* Guillemet fermant */}
        <div className="text-5xl leading-none text-adawi-gold font-serif mb-6">&rdquo;</div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-4">
          <button onClick={() => changeIndex(-1)} className="hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === index ? "bg-adawi-gold w-6" : "bg-black/30"
                }`}
              />
            ))}
          </div>

          <button onClick={() => changeIndex(1)} className="hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quotes = [
  { text: "All of our guests said it was the most memorable wedding they had been to.", author: "A Grove Bride" },
  { text: "Amazing! Beautiful! That's all we heard all night long.", author: "A Grove Couple" },
  { text: "One of the most memorable moments of our wedding was definitely the sunset over the lake.", author: "A Grove Bride" },
  { text: "It was just absolutely flawless. We couldn't have asked for more.", author: "A Grove Couple" },
  { text: "The owners are so nice — they help you with anything and everything.", author: "A Grove Guest" },
  { text: "I didn't hear one bad comment about the place. Everyone was so happy.", author: "A Grove Bride" },
];

// Notes from Grove couples and families, as sent to Christy (Dec 2026). Kept word for word.
const notes = [
  { text: "Everyone absolutely loved it! I truly appreciate you guys more than you know. Everyone has said that is the most beautiful venue and wedding they have ever been to ❤️", author: "Kayla N" },
  { text: "Thank you again for being such a gracious host. I felt like I was an honored guest in your home. It was the best event and most beautiful day! Thank you again for all of your attention to detail.", author: "Karen L" },
  { text: "I can’t begin to tell you just how many people have reached out to me by text or call to tell me that it was the best wedding they ever attended. They commented on the beauty of the venue, the love surrounding the kids and how personalized it was. The cowboy hats and cigar bar were the biggest hit of all along with the food and the band. A momma can’t be more happy than I am right now !", author: "Catherine H" },
  { text: "Thank you again for such an amazing day! Everything was just perfect! 💕", author: "Amy F" },
  { text: "Hi Christy! I just wanted to say thank you for everything from last night! It was an amazing night, your venue if absolutely beautiful and we were so lucky to be able to get married there❤️", author: "Emma W" },
  { text: "Thank y’all for such a beautiful wedding. Y’all were so kind to us from beginning to end. We absolutely adore y’all and your venue. Thank y’all again! 🤍", author: "Kyler P" },
  { text: "I just wanted to drop you a note to tell you thank you again for all your kindness on Lauren’s wedding day. It was absolutely beautiful and everyone commented to me about what a beautiful venue it was. Thank you again for all you did and for all your kindness, we definitely made the right decision by booking your venue!!!", author: "Linda" },
  { text: "I wanted to tell you and Jimmy thank you so much for making this weekend so special! I got so many compliments about you and Jimmy and how nice everyone thought you guys were. My mom and dad went on and on about two being the nicest people. I appreciate everything.", author: "Kristy N" },
];

const videos = [
  { id: "Fky-TpVZhxM", title: "The Grove at DeFoor Farm Testimony" },
  { id: "PH4Htda5wPk", title: "The Huff's Dream Venue" },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-bark">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-gold tracking-[0.3em] text-xs font-bold uppercase mb-4">Testimonials</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-white">
            What Our Clients<br />
            <em className="text-gold">Are Saying</em>
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </motion.div>

        {/* Rotating single quote */}
        <div className="max-w-3xl mx-auto text-center mb-20 min-h-[180px] flex flex-col items-center justify-center">
          <div className="text-gold font-serif text-6xl leading-none mb-4 opacity-40">"</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Reserve the height of the tallest quote at each breakpoint so the
                  page doesn't jump as the carousel rotates. Measured: narrow phones
                  wrap the longest quote to 3 lines (39px each); from ~480px up it's
                  2 lines; at lg the font grows so 2 lines = 97.6px. */}
              <p className="font-serif text-2xl lg:text-3xl text-white/90 italic leading-relaxed mb-6 min-h-[7.3125rem] min-[480px]:min-h-[4.875rem] lg:min-h-[6.1rem] flex items-center justify-center">
                {quotes[current].text}
              </p>
              <p className="text-gold tracking-[0.25em] text-xs font-bold uppercase">
                — {quotes[current].author}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex gap-2 mt-8">
            {quotes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === current ? "bg-gold w-6" : "bg-white/30"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Notes from couples and families — every one shown in full */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-20">
          {notes.map((note, idx) => (
            <motion.figure
              key={note.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 2) * 0.15 }}
              className="flex flex-col p-8 lg:p-10 ring-1 ring-white/10 bg-white/[0.04]"
            >
              <div className="text-gold font-serif text-5xl leading-none mb-2 opacity-40" aria-hidden="true">&quot;</div>
              <blockquote className="font-serif text-lg lg:text-xl text-white/90 italic leading-relaxed flex-1">
                {note.text}
              </blockquote>
              <figcaption className="text-gold tracking-[0.25em] text-xs font-bold uppercase mt-6">
                — {note.author}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Videos */}
        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative aspect-video ring-1 ring-white/10 overflow-hidden bg-black"
            >
              {activeVideo === video.id ? (
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveVideo(video.id)}
                  aria-label={`Play video: ${video.title}`}
                  className="group absolute inset-0 w-full h-full cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                    }}
                  />
                  <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex items-center justify-center w-20 h-20 rounded-full bg-black/55 ring-1 ring-white/30 transition-all group-hover:bg-gold group-hover:scale-105">
                      <svg viewBox="0 0 24 24" className="w-8 h-8 ml-1 fill-white" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                  <span className="absolute bottom-0 left-0 right-0 p-5 text-left bg-gradient-to-t from-black/70 to-transparent">
                    <span className="block font-serif text-lg text-white">{video.title}</span>
                  </span>
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

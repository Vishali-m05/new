"use client";

import { useState } from "react";

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const correctPin = "1432";

  // STORIES
  const stories = Array.from({ length: 32 }, (_, i) => ({
    image: `/images/stories/${i + 1}.jpg`,
    note: "",
  }));

  // WHATSAPP
  const whatsappImages = [
    { image: "/images/chats/a.jpg" },
    { image: "/images/chats/b.jpg" },
    { image: "/images/chats/c.jpg" },
    { image: "/images/chats/d.jpg" },
    { image: "/images/chats/e.jpg" },
    { image: "/images/chats/f.png" },
    { image: "/images/chats/g.png" },
    { image: "/images/chats/h.png" },
    { image: "/images/chats/i.png" },
    { image: "/images/chats/j.png" },

    { image: "/images/chats/k.jpg" },
    { image: "/images/chats/l.jpg" },
    { image: "/images/chats/m.jpg" },
    { image: "/images/chats/n.jpg" },
    { image: "/images/chats/o.jpg" },
    { image: "/images/chats/p.jpg" },
    { image: "/images/chats/q.jpg" },
    { image: "/images/chats/r.jpg" },
    { image: "/images/chats/s.jpg" },
    { image: "/images/chats/t.jpg" },

    { image: "/images/chats/u.jpg" },
    { image: "/images/chats/v.png" },
    { image: "/images/chats/w.png" },
    { image: "/images/chats/x.png" },
    { image: "/images/chats/y.png" },
    { image: "/images/chats/z.jpg" },

    { image: "/images/chats/a1.jpg" },
    { image: "/images/chats/a2.jpg" },
    { image: "/images/chats/a3.jpg" },
    { image: "/images/chats/a4.jpg" },
  ];

  // RANDOM STUFF
  const randomStuff = [
    { image: "/images/randomstuff/1.jpg" },
    { image: "/images/randomstuff/2.jpg" },
    { image: "/images/randomstuff/3.jpg" },
    { image: "/images/randomstuff/4.jpg" },
    { image: "/images/randomstuff/5.jpg" },
    { image: "/images/randomstuff/6.jpg" },
    { image: "/images/randomstuff/7.jpg" },
    { image: "/images/randomstuff/8.png" },
    { image: "/images/randomstuff/9.png" },
  ];

  // BDAY
  const bdayWishes = [
    { image: "/images/bdays/1.png" },
    { image: "/images/bdays/2.png" },
    { image: "/images/bdays/3.jpeg" },
    { image: "/images/bdays/4.jpeg" },
    { image: "/images/bdays/5.jpeg" },
    { image: "/images/bdays/6.jpeg" },
    { image: "/images/bdays/7.jpeg" },
    { image: "/images/bdays/8.jpeg" },
    { image: "/images/bdays/9.jpeg" },
    { image: "/images/bdays/10.jpeg" },
    { image: "/images/bdays/11.png" },
  ];

  // VIDEOS
  const videosGallery = [
    { video: "/videos/1.mp4" },
    { video: "/videos/2.mp4" },
    { video: "/videos/3.mp4" },
    { video: "/videos/4.mp4" },
    { video: "/videos/5.mp4" },
    { video: "/videos/6.mp4" },
    { video: "/videos/7.mp4" },
    { video: "/videos/8.mp4" },
    { video: "/videos/9.mp4" },
    { video: "/videos/10.mp4" },
    { video: "/videos/11.mp4" },

    { video: "/videos/a.mp4" },
    { video: "/videos/b.mp4" },
    { video: "/videos/c.mp4" },
  ];

  // PDFS
  const pdfFiles = [
    {
      title: "Magazine",
      file: "/pdfs/final.pdf",
    },
    {
      title: "For Fun",
      file: "/pdfs/offer.pdf",
    },
    {
      title: "Bday @ 2024",
      file: "/pdfs/Read me.pdf",
    },
  ];

  const handleUnlock = () => {
    if (pin === correctPin) {
      setUnlocked(true);
    } else {
      alert("Wrong Password");
    }
  };

  // CURRENT GALLERY
  const currentGallery =
    activeSection === "stories"
      ? stories
      : activeSection === "whatsapp"
      ? whatsappImages
      : activeSection === "random"
      ? randomStuff
      : activeSection === "bdays"
      ? bdayWishes
      : activeSection === "videos"
      ? videosGallery
      : activeSection === "pdfs"
      ? pdfFiles
      : [];

  // PASSWORD SCREEN
  if (!unlocked) {
    return (
      <main className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="bg-[#171717] border border-[#2a2a2a] rounded-3xl p-8">
            <h1 className="text-white text-3xl font-semibold text-center mb-3">
              Memory Archive
            </h1>

            <p className="text-gray-400 text-sm text-center mb-10">
              Enter passcode
            </p>

            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="••••"
              className="w-full bg-[#222222] border border-[#333333] rounded-2xl py-4 text-center text-white text-2xl tracking-[10px] outline-none"
            />

            <button
              onClick={handleUnlock}
              className="w-full bg-pink-300 text-black font-medium py-4 rounded-2xl mt-6"
            >
              Unlock
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white flex justify-center">
      <div className="w-full max-w-[430px]">

        {/* HEADER */}
        <section className="px-5 pt-10 pb-6">
          <h1 className="text-3xl font-semibold mb-2">
            Memory Archive
          </h1>

          
          
        </section>

        {/* HOME */}
        {!activeSection && (
          <section className="px-5 space-y-5 pb-10">

            {/* STORIES */}
            <div
              onClick={() => setActiveSection("stories")}
              className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer"
            >
              <img
                src="/images/stories/1.jpg"
                alt="stories"
                className="w-full h-44 object-cover opacity-70"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-5">
                <h2 className="text-2xl font-semibold">
                  Insta Stories
                </h2>
              </div>
            </div>

            {/* WHATSAPP */}
            <div
              onClick={() => setActiveSection("whatsapp")}
              className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer"
            >
              <img
                src="/images/chats/a.jpg"
                alt="whatsapp"
                className="w-full h-44 object-cover opacity-70"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-5">
                <h2 className="text-2xl font-semibold">
                  WhatsApp Backup
                </h2>
              </div>
            </div>

            {/* RANDOM */}
            <div
              onClick={() => setActiveSection("random")}
              className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer"
            >
              <img
                src="/images/randomstuff/1.jpg"
                alt="random"
                className="w-full h-44 object-cover opacity-70"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-5">
                <h2 className="text-2xl font-semibold">
                  Random Stuff
                </h2>
              </div>
            </div>

            {/* BDAY */}
            <div
              onClick={() => setActiveSection("bdays")}
              className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer"
            >
              <img
                src="/images/bdays/1.png"
                alt="bdays"
                className="w-full h-44 object-cover opacity-70"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-5">
                <h2 className="text-2xl font-semibold">
                  Bday Wishes
                </h2>
              </div>
            </div>

            {/* VIDEOS */}
            <div
              onClick={() => setActiveSection("videos")}
              className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer"
            >
              <video
                src="/videos/1.mp4"
                className="w-full h-44 object-cover opacity-70"
                muted
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-5">
                <h2 className="text-2xl font-semibold">
                  Videos
                </h2>
              </div>
            </div>

            {/* PDFS */}
            <div
              onClick={() => setActiveSection("pdfs")}
              className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer h-44 flex items-center justify-center"
            >
              <div className="text-center">
                <h2 className="text-2xl font-semibold">
                  PDFs
                </h2>

                <p className="text-sm text-gray-300 mt-2">
                  3 documents
                </p>
              </div>
            </div>

          </section>
        )}

        {/* GALLERY */}
        {activeSection && (
          <section className="px-4 pb-10">

            <button
              onClick={() => setActiveSection(null)}
              className="mb-6 bg-[#1c1c1c] border border-[#333333] px-5 py-3 rounded-2xl"
            >
              ← Back
            </button>

            <div className="grid grid-cols-4 gap-2">

              {currentGallery.map((item: any, index: number) => (
                <div
                  key={index}
                  className="bg-[#171717] border border-[#262626] rounded-2xl overflow-hidden"
                >

                  {activeSection === "videos" ? (
                    <video
                      src={item.video}
                      onClick={() => setSelectedItem(item)}
                      className="w-full aspect-[9/16] object-cover bg-black cursor-pointer hover:scale-[1.02] transition"
                      muted
                    />
                  ) : activeSection === "pdfs" ? (
                    <div
                      onClick={() => window.open(item.file, "_blank")}
                      className="w-full aspect-[9/16] bg-[#202020] flex flex-col items-center justify-center cursor-pointer hover:bg-[#2a2a2a] transition"
                    >
                      <div className="text-5xl mb-3">
                        📄
                      </div>

                      <p className="text-xs text-center px-2 text-gray-300">
                        {item.title}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={`img-${index}`}
                      onClick={() => setSelectedItem(item)}
                      className="w-full aspect-[9/16] object-contain bg-black cursor-pointer hover:scale-[1.02] transition"
                    />
                  )}

                </div>
              ))}

            </div>

          </section>
        )}

        {/* FULLSCREEN */}
        {selectedItem && (
          <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4">

            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 text-white text-3xl"
            >
              ×
            </button>

            {(() => {
              const currentIndex = currentGallery.findIndex((item: any) =>
                activeSection === "videos"
                  ? item.video === selectedItem.video
                  : item.image === selectedItem.image
              );

              const prevItem =
                currentIndex > 0
                  ? currentGallery[currentIndex - 1]
                  : null;

              const nextItem =
                currentIndex < currentGallery.length - 1
                  ? currentGallery[currentIndex + 1]
                  : null;

              return (
                <>
                  {activeSection === "videos" ? (
                    <video
                      src={selectedItem.video}
                      controls
                      autoPlay
                      className="max-h-[80vh] rounded-3xl"
                    />
                  ) : (
                    <img
                      src={selectedItem.image}
                      alt="preview"
                      className="max-h-[80vh] rounded-3xl"
                    />
                  )}

                  {selectedItem.note && (
                    <div className="mt-5 bg-white/10 border border-white/10 rounded-2xl px-5 py-4 max-w-[90%]">
                      <p className="text-gray-200 text-sm leading-7 text-center italic">
                        {selectedItem.note}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-4 mt-6">

                    <button
                      disabled={!prevItem}
                      onClick={() =>
                        prevItem && setSelectedItem(prevItem)
                      }
                      className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl text-white disabled:opacity-30"
                    >
                      Previous
                    </button>

                    <button
                      disabled={!nextItem}
                      onClick={() =>
                        nextItem && setSelectedItem(nextItem)
                      }
                      className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl text-white disabled:opacity-30"
                    >
                      Next
                    </button>

                  </div>
                </>
              );
            })()}

          </div>
        )}

      </div>
    </main>
  );
}
"use client";

import { useState } from "react";

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const correctPin = "1432";

  // STORIES
  const stories = Array.from({ length: 32 }, (_, i) => ({
    type: "image",
    src: `/images/stories/${i + 1}.jpg`,
    note: "",
  }));

  // WHATSAPP
  const whatsappImages = [
    "a","b","c","d","e","f","g","h","i","j",
    "k","l","m","n","o","p","q","r","s","t",
    "u","v","w","x","y","z",
    "a1","a2","a3","a4"
  ].map((name) => ({
    type: "image",
    src: `/images/chats/${name}.${["f","g","h","i","j","v","w","x","y"].includes(name) ? "png" : "jpg"}`,
  }));

  // RANDOM
  const randomStuff = [
    { type: "image", src: "/images/randomstuff/1.jpg" },
    { type: "image", src: "/images/randomstuff/2.jpg" },
    { type: "image", src: "/images/randomstuff/3.jpg" },
    { type: "image", src: "/images/randomstuff/4.jpg" },
    { type: "image", src: "/images/randomstuff/5.jpg" },
    { type: "image", src: "/images/randomstuff/6.jpg" },
    { type: "image", src: "/images/randomstuff/7.jpg" },
    { type: "image", src: "/images/randomstuff/8.png" },
    { type: "image", src: "/images/randomstuff/9.png" },
  ];

  // BDAY
  const bdayWishes = [
    { type: "image", src: "/images/bdays/1.png" },
    { type: "image", src: "/images/bdays/2.png" },
    { type: "image", src: "/images/bdays/3.jpeg" },
    { type: "image", src: "/images/bdays/4.jpeg" },
    { type: "image", src: "/images/bdays/5.jpeg" },
    { type: "image", src: "/images/bdays/6.jpeg" },
    { type: "image", src: "/images/bdays/7.jpeg" },
    { type: "image", src: "/images/bdays/8.jpeg" },
    { type: "image", src: "/images/bdays/9.jpeg" },
    { type: "image", src: "/images/bdays/10.jpeg" },
    { type: "image", src: "/images/bdays/11.png" },
  ];

  // VIDEOS
  const videosGallery = [
    "1","2","3","4","5","6","7","8","9","10","11","a","b","c"
  ].map((name) => ({
    type: "video",
    src: `/videos/${name}.mp4`,
  }));

  // PDFS
  const pdfFiles = [
    {
      type: "pdf",
      title: "Magazine",
      src: "/pdfs/final.pdf",
    },
    {
      type: "pdf",
      title: "For Fun",
      src: "/pdfs/offer.pdf",
    },
    {
      type: "pdf",
      title: "Bday @ 2024",
      src: "/pdfs/read-me.pdf",
    },
  ];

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

  const handleUnlock = () => {
    if (pin === correctPin) {
      setUnlocked(true);
    } else {
      alert("Wrong Password");
    }
  };

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-6">
        <div className="bg-[#171717] border border-[#2a2a2a] rounded-3xl p-8 w-full max-w-sm">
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
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white flex justify-center">
      <div className="w-full max-w-[430px] px-5 pb-10">

        <section className="pt-10 pb-6">
          <h1 className="text-3xl font-semibold">
            Memory Archive
          </h1>
        </section>

        {!activeSection && (
          <section className="space-y-5">

            {[
              {
                key: "stories",
                title: "Insta Stories",
                image: "/images/stories/1.jpg",
              },
              {
                key: "whatsapp",
                title: "WhatsApp Backup",
                image: "/images/chats/a.jpg",
              },
              {
                key: "random",
                title: "Random Stuff",
                image: "/images/randomstuff/1.jpg",
              },
              {
                key: "bdays",
                title: "Bday Wishes",
                image: "/images/bdays/1.png",
              },
            ].map((card) => (
              <div
                key={card.key}
                onClick={() => setActiveSection(card.key)}
                className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer"
              >
                <img
                  src={card.image}
                  className="w-full h-44 object-cover opacity-70"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

                <div className="absolute bottom-0 left-0 p-5">
                  <h2 className="text-2xl font-semibold">
                    {card.title}
                  </h2>
                </div>
              </div>
            ))}

            {/* VIDEOS */}
            <div
              onClick={() => setActiveSection("videos")}
              className="relative overflow-hidden rounded-3xl border border-[#262626] bg-[#171717] cursor-pointer"
            >
              <video
                src="/videos/1.mp4"
                muted
                className="w-full h-44 object-cover opacity-70"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

              <div className="absolute bottom-0 left-0 p-5">
                <h2 className="text-2xl font-semibold">
                  Videos
                </h2>
              </div>
            </div>

            {/* PDFS */}
            <div
              onClick={() => setActiveSection("pdfs")}
              className="h-44 rounded-3xl border border-[#262626] bg-[#171717] flex items-center justify-center cursor-pointer"
            >
              <div className="text-center">
                <h2 className="text-2xl font-semibold">
                  PDFs
                </h2>

                <p className="text-sm text-gray-400 mt-2">
                  3 documents
                </p>
              </div>
            </div>

          </section>
        )}

        {activeSection && (
          <section>

            <button
              onClick={() => setActiveSection(null)}
              className="mb-6 mt-2 bg-[#1c1c1c] border border-[#333333] px-5 py-3 rounded-2xl"
            >
              ← Back
            </button>

            <div className="grid grid-cols-4 gap-2">

              {currentGallery.map((item: any, index: number) => (
                <div
                  key={index}
                  className="bg-[#171717] border border-[#262626] rounded-2xl overflow-hidden"
                >

                  {item.type === "image" && (
                    <img
                      src={item.src}
                      onClick={() => setSelectedItem(item)}
                      className="w-full aspect-[9/16] object-contain bg-black cursor-pointer"
                    />
                  )}

                  {item.type === "video" && (
                    <video
                      src={item.src}
                      onClick={() => setSelectedItem(item)}
                      className="w-full aspect-[9/16] object-cover bg-black cursor-pointer"
                      muted
                    />
                  )}

                  {item.type === "pdf" && (
                    <div
                      onClick={() => window.open(item.src, "_blank")}
                      className="w-full aspect-[9/16] flex flex-col items-center justify-center bg-[#202020] cursor-pointer"
                    >
                      <div className="text-5xl mb-3">
                        📄
                      </div>

                      <p className="text-xs text-center px-2">
                        {item.title}
                      </p>
                    </div>
                  )}

                </div>
              ))}

            </div>

          </section>
        )}

        {selectedItem && (
          <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4">

            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 text-white text-3xl"
            >
              ×
            </button>

            {selectedItem.type === "image" && (
              <img
                src={selectedItem.src}
                className="max-h-[85vh] rounded-3xl"
              />
            )}

            {selectedItem.type === "video" && (
              <video
                src={selectedItem.src}
                controls
                autoPlay
                className="max-h-[85vh] rounded-3xl"
              />
            )}

          </div>
        )}

      </div>
    </main>
  );
}
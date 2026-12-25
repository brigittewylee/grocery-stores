"use client";

import { useState } from "react";
import { StoreCard } from "./card";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

const STORES = [
  { name: "BTrust", logo: "/btrust.webp", link: "https://www.btrustsupermarket.com/products/richmond-hill-store-flyer" },
  { name: "FreshWay", logo: "/freshway.png", link: "https://freshwayfoodmart.com/en/weekly-flyer/" },
  { name: "FreshPro", logo: "/freshpro.jpeg", link: "https://freshprofoodmart.com/richmondhillspecial.html" },
  { name: "HMart", logo: "/hmart.jpeg", link: "https://www.hmartca.com/1-2-3-4" },
  { name: "Longos", logo: "/longos.png", link: "https://www.longos.com/flyers" },
  { name: "Sobeys", logo: "/sobeys.svg", link: "https://www.sobeys.com/flyer" },
  { name: "T&T", logo: "/tnt.png", link: "https://www.tntsupermarket.com/eng/store-flyer" },
  { name: "Winco", logo: "/winco.png", link: "https://wincofoodmart.com/" },
]

export default function Home() {
  const [query, setQuery] = useState("");
  const filteredStores = STORES.filter((store) =>
    store.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const normalize = (text: string) =>
    text
      .toLowerCase()
      .replace(/&/g, "n")
      .replace(/[^a-z0-9]/g, "");
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans justify-between">
      <main className="flex flex-1 w-full flex-col items-center pt-12 pb-4 px-8 bg-[#F4F1F3]">
        <div className="flex flex-col items-start justify-center gap-3 text-center w-full">
          <div>
            <h1 className="text-3xl text-left font-semibold leading-10 tracking-tight text-black">
              Grocery Flyers!
            </h1>
            <p className="text-left text-xs italic text-zinc-400 bg-[#F4F1F3] w-full h-full">
              Made with 🩷 for my mom {":>"}
            </p>
          </div>
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              id="search-store"
              name="q"
              placeholder="Search stores..."
              onChange={(e) => setQuery(e.target.value)}
              value={query}
              className="w-full h-11 pl-11 appearance-none rounded-full bg-white px-4 text-base" /></div>


          <div className="flex flex-col justify-center items-center gap-3 w-full h-full pt-2">
            <AnimatePresence mode="popLayout">
              {filteredStores
                .filter((store) => normalize(store.name).toLowerCase().includes(query.trim().toLowerCase()))
                .map((store) => (
                  <motion.div
                    key={store.name}
                    layout="position"
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="flex justify-center w-full"
                  >
                    <StoreCard
                      key={store.name}
                      storeName={store.name}
                      storeIcon={store.logo}
                      storeLink={store.link} /></motion.div>
                ))}
            </AnimatePresence>
          </div>
        </div>

      </main >
      <p className="text-[10px] text-center text-zinc-300 bg-[#F4F1F3] w-full h-full px-8 pb-3">
        All flyers, store names, logos, and icons are the property of their
        respective owners and are used for informational purposes only. This app is
        not affiliated with or endorsed by any listed store. Store owner? {" "}
        <a
          href="https://forms.gle/ccdYC1mhuiTaNWww5"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-zinc-600"
        >
          Request removal or updates here.
        </a>
      </p>

    </div >
  );
}

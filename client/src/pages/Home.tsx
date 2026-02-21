import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useCharacters, useLore } from "@/hooks/use-content";
import { CharacterCard } from "@/components/CharacterCard";
import { LoreSection } from "@/components/LoreSection";
import { Newsletter } from "@/components/Newsletter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChevronDown, Skull } from "lucide-react";
import heroImage from "@assets/Ghoulish_Games_-_SH_vs_RE__The_Dark_Legacy_Landing_Page_1771052096052.png";

export default function Home() {
  const { data: characters, isLoading: loadingChars } = useCharacters();
  const { data: lore, isLoading: loadingLore } = useLore();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToContent = () => {
    document.getElementById("content")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white selection:bg-red-900 selection:text-white">
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-10" />
          <img 
            src={heroImage} 
            alt="Dark Atmospheric Background" 
            className="h-full w-full object-cover object-center scale-105"
          />
        </motion.div>

        <div className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <h1 className="font-cinzel text-5xl font-black uppercase tracking-widest text-white md:text-7xl lg:text-9xl text-glow">
              <span className="text-zinc-300">SH</span>
              <span className="mx-4 text-red-600">VS</span>
              <span className="text-zinc-300">RE</span>
            </h1>
            <h2 className="mt-4 font-cinzel text-2xl font-bold tracking-[0.5em] text-red-600 md:text-3xl">
              The Dark Legacy
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-12 max-w-2xl text-lg font-light text-zinc-300 md:text-xl"
          >
            Exploring the boundary between psychological terror and biological extinction.
            Where the mind breaks and the flesh mutates.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Button 
              size="lg" 
              onClick={scrollToContent}
              className="min-w-[200px] border border-red-600 bg-red-600/20 text-red-100 backdrop-blur-sm transition-all hover:bg-red-600 hover:text-white hover:shadow-[0_0_20px_rgba(220,38,38,0.5)]"
            >
              Begin Investigation
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="min-w-[200px] border-zinc-700 bg-black/50 text-zinc-300 backdrop-blur-sm hover:border-zinc-500 hover:bg-black/80 hover:text-white"
            >
              View Bestiary
            </Button>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer text-zinc-500 hover:text-white"
            onClick={scrollToContent}
          >
            <ChevronDown className="h-10 w-10" />
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div id="content" className="relative z-20 bg-black">
        <div className="container mx-auto px-4 py-24">
          
          {/* Lore Section */}
          <section className="mb-32">
            <div className="mb-16 text-center">
              <Skull className="mx-auto mb-4 h-8 w-8 text-red-600" />
              <h2 className="mb-4 font-cinzel text-4xl font-bold uppercase tracking-wider text-white">
                Classified Intelligence
              </h2>
              <Separator className="mx-auto h-1 w-24 bg-red-900" />
            </div>
            {loadingLore ? (
              <div className="grid gap-8 md:grid-cols-2">
                {[1, 2].map(i => (
                  <div key={i} className="h-[400px] animate-pulse rounded-xl border border-zinc-800 bg-zinc-900/30" />
                ))}
              </div>
            ) : (
              <LoreSection entries={lore || []} />
            )}
          </section>

          {/* Characters Grid */}
          <section className="mb-32">
            <div className="mb-16 text-center">
              <h2 className="mb-4 font-cinzel text-4xl font-bold uppercase tracking-wider text-white">
                Key Subjects
              </h2>
              <p className="text-zinc-400">Survivors of the nightmare.</p>
            </div>
            
            {loadingChars ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-[500px] animate-pulse rounded-xl border border-zinc-800 bg-zinc-900/30" />
                ))}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {characters?.map((char, i) => (
                  <CharacterCard key={char.id} character={char} index={i} />
                ))}
              </div>
            )}
          </section>

          {/* Newsletter */}
          <section className="mb-12">
            <Newsletter />
          </section>

          {/* Footer */}
          <footer className="border-t border-zinc-900 pt-12 text-center text-sm text-zinc-600">
            <div className="mb-8 flex justify-center gap-8 font-cinzel text-zinc-400">
              <a href="#" className="hover:text-red-500 transition-colors">The Library</a>
              <a href="#" className="hover:text-red-500 transition-colors">Abomination Index</a>
              <a href="#" className="hover:text-red-500 transition-colors">Dev Corner</a>
            </div>
            <p className="mb-2">© 2024 Dark Legacy Research. All rights reserved.</p>
            <p>Unauthorized access is punishable by... termination.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Brain, Dna, FileText } from "lucide-react";
import type { LoreEntry } from "@shared/schema";

interface LoreSectionProps {
  entries: LoreEntry[];
}

export function LoreSection({ entries }: LoreSectionProps) {
  const psychLore = entries.filter(e => e.category === "Psychological");
  const bioLore = entries.filter(e => e.category === "Biological");

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Psychological Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-xl border border-zinc-800 bg-gradient-to-b from-zinc-900/80 to-black p-8 backdrop-blur-sm"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-zinc-500/10 blur-3xl" />
        
        <div className="mb-6 flex items-center gap-4">
          <div className="rounded-full bg-zinc-800 p-3 text-zinc-400">
            <Brain className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-200">Psychological Decay</h3>
        </div>
        
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-6">
            {psychLore.map((entry) => (
              <div key={entry.id} className="group rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-4 transition-colors hover:border-zinc-700 hover:bg-zinc-900/50">
                <h4 className="mb-2 font-cinzel text-lg font-semibold text-zinc-300 group-hover:text-white">
                  {entry.title}
                </h4>
                <p className="text-sm leading-relaxed text-zinc-500 group-hover:text-zinc-400">
                  {entry.content}
                </p>
              </div>
            ))}
            {psychLore.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-zinc-600">
                <FileText className="mb-4 h-12 w-12 opacity-20" />
                <p>No psychological records found.</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </motion.div>

      {/* Biological Section */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-xl border border-red-900/30 bg-gradient-to-b from-red-950/20 to-black p-8 backdrop-blur-sm"
      >
        <div className="absolute top-0 left-0 -ml-16 -mt-16 h-64 w-64 rounded-full bg-red-600/10 blur-3xl" />
        
        <div className="mb-6 flex items-center gap-4">
          <div className="rounded-full bg-red-950/50 p-3 text-red-500">
            <Dna className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-bold text-red-100">Biological Extinction</h3>
        </div>

        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-6">
            {bioLore.map((entry) => (
              <div key={entry.id} className="group rounded-lg border border-red-900/20 bg-red-950/10 p-4 transition-colors hover:border-red-900/50 hover:bg-red-950/30">
                <h4 className="mb-2 font-cinzel text-lg font-semibold text-red-200 group-hover:text-red-100">
                  {entry.title}
                </h4>
                <p className="text-sm leading-relaxed text-red-400/70 group-hover:text-red-300/80">
                  {entry.content}
                </p>
              </div>
            ))}
            {bioLore.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-red-900/40">
                <FileText className="mb-4 h-12 w-12 opacity-20" />
                <p>No biological data available.</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </motion.div>
    </div>
  );
}

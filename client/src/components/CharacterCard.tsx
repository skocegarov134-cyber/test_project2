import { motion } from "framer-motion";
import type { Character } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CharacterCardProps {
  character: Character;
  index: number;
}

export function CharacterCard({ character, index }: CharacterCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group h-full overflow-hidden border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:bg-zinc-900 hover:shadow-[0_0_30px_-5px_rgba(220,38,38,0.3)]">
        <div className="relative aspect-[4/5] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 z-10" />
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
            src={character.imageUrl}
            alt={character.name}
            className="h-full w-full object-cover transition-transform duration-500"
          />
          <Badge 
            className={`absolute top-4 left-4 z-20 border-0 ${
              character.origin === "Silent Hill" 
                ? "bg-zinc-700/80 text-zinc-100 hover:bg-zinc-600" 
                : "bg-red-900/80 text-red-100 hover:bg-red-800"
            }`}
          >
            {character.origin}
          </Badge>
        </div>
        <CardHeader className="relative z-20 -mt-20 px-6 pb-2">
          <CardTitle className="text-2xl font-bold tracking-wider text-white drop-shadow-lg">
            {character.name}
          </CardTitle>
          <p className="text-sm font-medium text-zinc-300 drop-shadow-md">{character.role}</p>
        </CardHeader>
        <CardContent className="px-6 pb-6 pt-4">
          <p className="text-sm leading-relaxed text-zinc-400 group-hover:text-zinc-300 transition-colors">
            {character.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { characters, loreEntries } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.characters.list.path, async (req, res) => {
    const chars = await storage.getCharacters();
    res.json(chars);
  });

  app.get(api.characters.get.path, async (req, res) => {
    const char = await storage.getCharacter(Number(req.params.id));
    if (!char) {
      return res.status(404).json({ message: "Character not found" });
    }
    res.json(char);
  });

  app.get(api.lore.list.path, async (req, res) => {
    const lore = await storage.getLoreEntries();
    res.json(lore);
  });

  app.post(api.subscribers.create.path, async (req, res) => {
    try {
      const input = api.subscribers.create.input.parse(req.body);
      const sub = await storage.createSubscriber(input);
      res.status(201).json(sub);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      // Handle unique constraint violation for email
      if (err instanceof Error && 'code' in err && (err as any).code === '23505') {
        return res.status(400).json({ message: "Email already subscribed" });
      }
      throw err;
    }
  });

  return httpServer;
}

export async function seedDatabase() {
  const existingChars = await storage.getCharacters();
  if (existingChars.length === 0) {
    await db.insert(characters).values([
      {
        name: "Leon S. Kennedy",
        origin: "Resident Evil",
        role: "Federal Agent",
        description: "A federal agent for the D.S.O. known for his survival skills and expertise in biological outbreaks.",
        imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=500" // Placeholder
      },
      {
        name: "James Sunderland",
        origin: "Silent Hill",
        role: "Protagonist",
        description: "A man drawn to the foggy town by a letter from his deceased wife, facing his own inner demons.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=500" // Placeholder
      },
      {
        name: "Jill Valentine",
        origin: "Resident Evil",
        role: "S.T.A.R.S. Member",
        description: "One of the few surviving S.T.A.R.S. members, dedicated to stopping bioterrorism.",
        imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=500" // Placeholder
      },
      {
        name: "Heather Mason",
        origin: "Silent Hill",
        role: "Protagonist",
        description: "A teenager caught in a nightmare, discovering her connection to the town's cult and history.",
        imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=500" // Placeholder
      }
    ]);

    await db.insert(loreEntries).values([
      {
        title: "Psychological Decay",
        category: "Psychological",
        content: "Silent Hill represents the internal struggle—a manifestation of the subconscious where the town itself becomes a judge, jury, and executioner."
      },
      {
        title: "Biological Extinction",
        category: "Biological",
        content: "Resident Evil is the external threat—clinical, cold, and calculating. Where science meets greed, humanity is replaced by the T-Virus."
      }
    ]);
  }
}

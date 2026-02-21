import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type insertSubscriberSchema } from "@shared/routes";
import { z } from "zod";

// Characters
export function useCharacters() {
  return useQuery({
    queryKey: [api.characters.list.path],
    queryFn: async () => {
      const res = await fetch(api.characters.list.path);
      if (!res.ok) throw new Error("Failed to fetch characters");
      return api.characters.list.responses[200].parse(await res.json());
    },
  });
}

// Lore
export function useLore() {
  return useQuery({
    queryKey: [api.lore.list.path],
    queryFn: async () => {
      const res = await fetch(api.lore.list.path);
      if (!res.ok) throw new Error("Failed to fetch lore");
      return api.lore.list.responses[200].parse(await res.json());
    },
  });
}

// Subscribe
export function useSubscribe() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: z.infer<typeof insertSubscriberSchema>) => {
      const validated = api.subscribers.create.input.parse(data);
      const res = await fetch(api.subscribers.create.path, {
        method: api.subscribers.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.subscribers.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to subscribe');
      }
      return api.subscribers.create.responses[201].parse(await res.json());
    },
  });
}

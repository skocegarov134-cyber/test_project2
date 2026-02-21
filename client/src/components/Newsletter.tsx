import { useState } from "react";
import { useSubscribe } from "@/hooks/use-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Mail, Skull } from "lucide-react";
import { motion } from "framer-motion";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const subscribe = useSubscribe();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    subscribe.mutate({ email }, {
      onSuccess: () => {
        toast({
          title: "Access Granted",
          description: "Welcome to the nightmare. Check your inbox if you dare.",
          className: "bg-black border-red-900 text-white",
        });
        setEmail("");
      },
      onError: (error) => {
        toast({
          title: "Access Denied",
          description: error.message,
          variant: "destructive",
        });
      }
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative mx-auto max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-center shadow-2xl"
    >
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-full border border-zinc-800 bg-black p-3 text-red-600 shadow-lg">
        <Skull className="h-6 w-6" />
      </div>
      
      <h3 className="mb-2 font-cinzel text-2xl font-bold text-white">Join the Survivors</h3>
      <p className="mb-6 text-zinc-400">
        Receive classified intelligence on outbreak containment and psychological phenomena.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-3 h-5 w-5 text-zinc-500" />
          <Input 
            type="email" 
            placeholder="enter_your_email@umbrella.corp" 
            className="border-zinc-800 bg-zinc-900 pl-10 text-zinc-200 placeholder:text-zinc-600 focus:border-red-900 focus:ring-red-900/20"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={subscribe.isPending}
          />
        </div>
        <Button 
          type="submit" 
          disabled={subscribe.isPending}
          className="bg-red-900 text-red-100 hover:bg-red-800"
        >
          {subscribe.isPending ? "Authenticating..." : "Subscribe"}
        </Button>
      </form>
    </motion.div>
  );
}

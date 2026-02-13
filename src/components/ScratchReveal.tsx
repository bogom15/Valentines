import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, Gift } from "lucide-react";

interface LoveLetter {
  id: number;
  emoji: string;
  message: string;
  revealed: boolean;
}

const initialLetters: LoveLetter[] = [
  { id: 1, emoji: "💌", message: "You make every ordinary day feel extraordinary.", revealed: false },
  { id: 2, emoji: "🌹", message: "My heart chose you before my mind could catch up.", revealed: false },
  { id: 3, emoji: "✨", message: "You're the plot twist I never saw coming, and the happily ever after I always wanted.", revealed: false },
  { id: 4, emoji: "🦋", message: "With you, I found my favorite place in the world — right next to you.", revealed: false },
  { id: 5, emoji: "🎀", message: "You're my favorite notification, my best good morning, and my sweetest goodnight.", revealed: false },
  { id: 6, emoji: "💫", message: "If I could relive any moment, I'd choose every moment with you.", revealed: false },
  { id: 7, emoji: "🥰", message: "Thank you for loving the real me, messy parts and all.", revealed: false },
  { id: 8, emoji: "🌙", message: "You're my forever and always. Happy Valentine's Day, my love. ❤️", revealed: false },
];

const ScratchReveal = () => {
  const [letters, setLetters] = useState(initialLetters);
  const allRevealed = letters.every((l) => l.revealed);

  const reveal = (id: number) => {
    setLetters((prev) => prev.map((l) => (l.id === id ? { ...l, revealed: true } : l)));
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Love Letters <Gift className="inline text-primary" size={36} />
          </h2>
          <p className="text-xl font-script text-primary">Click each envelope to reveal a message 💌</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {letters.map((letter, index) => (
            <motion.div
              key={letter.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              onClick={() => reveal(letter.id)}
              className="cursor-pointer"
            >
              <motion.div
                whileHover={!letter.revealed ? { scale: 1.05, rotate: 2 } : {}}
                whileTap={!letter.revealed ? { scale: 0.95 } : {}}
                className={`h-48 rounded-xl flex items-center justify-center p-4 transition-all ${
                  letter.revealed
                    ? "bg-card shadow-lg border border-border"
                    : "scratch-card shadow-md hover:shadow-xl"
                }`}
              >
                {letter.revealed ? (
                  <motion.div
                    initial={{ opacity: 0, rotateY: 90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    className="text-center"
                  >
                    <span className="text-3xl mb-2 block">{letter.emoji}</span>
                    <p className="text-sm text-foreground leading-relaxed">{letter.message}</p>
                  </motion.div>
                ) : (
                  <div className="text-center text-primary-foreground">
                    <span className="text-4xl block mb-2">💝</span>
                    <p className="text-xs opacity-80">Tap to open</p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-12"
          >
            <Heart className="mx-auto text-primary animate-heartbeat mb-4" size={48} fill="currentColor" />
            <p className="text-2xl font-script text-primary">
              You've unlocked all my love letters! 💖
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ScratchReveal;

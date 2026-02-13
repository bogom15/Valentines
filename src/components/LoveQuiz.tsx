import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Check, X } from "lucide-react";

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  loveNote: string;
}

const questions: Question[] = [
  {
    question: "What's the first thing I noticed about you?",
    options: ["Your smile", "Your eyes", "Your laugh", "Your style"],
    correctIndex: 0,
    loveNote: "That smile lights up my whole world 😊",
  },
  {
    question: "What's our favorite thing to do together?",
    options: ["Watch movies", "Cook together", "Go on walks", "Just talk"],
    correctIndex: 3,
    loveNote: "I could talk to you forever and never get bored 💬",
  },
  {
    question: "What song reminds me of you?",
    options: ["Perfect - Ed Sheeran", "All of Me - John Legend", "A Thousand Years", "Can't Help Falling in Love"],
    correctIndex: 1,
    loveNote: "Because I love ALL of you, every curve and edge 🎵 Although Mirros is my fav",
  },
  {
    question: "What's my favorite feature about us?",
    options: ["How we laugh", "How we support each other", "Our inside jokes", "Everything"],
    correctIndex: 3,
    loveNote: "I literally can't choose, you're perfect in every way 💕",
  },
  {
    question: "How many times do I think about you daily?",
    options: ["10 times", "50 times", "100 times", "Every single second"],
    correctIndex: 3,
    loveNote: "You're always on my mind, no matter what I'm doing 🥰",
  },
];

const LoveQuiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showNote, setShowNote] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === questions[currentQ].correctIndex) {
      setScore((s) => s + 1);
    }
    setShowNote(true);
  };

  const nextQuestion = () => {
    if (currentQ + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowNote(false);
    }
  };

  return (
    <section className="py-20 px-4 bg-rose-soft">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Valentines Quiz
          </h2>
          <p className="text-xl font-script text-primary">How well do you know us?</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-card rounded-2xl shadow-xl p-8"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm text-muted-foreground">
                  Question {currentQ + 1} of {questions.length}
                </span>
                <div className="flex gap-1">
                  {Array.from({ length: questions.length }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        i <= currentQ ? "bg-primary" : "bg-border"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-2xl font-display font-semibold text-foreground mb-8">
                {questions[currentQ].question}
              </h3>

              <div className="space-y-3">
                {questions[currentQ].options.map((option, i) => (
                  <motion.button
                    key={i}
                    whileHover={selected === null ? { scale: 1.02 } : {}}
                    whileTap={selected === null ? { scale: 0.98 } : {}}
                    onClick={() => handleSelect(i)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
                      selected === null
                        ? "border-border hover:border-primary/50 bg-card"
                        : i === questions[currentQ].correctIndex
                        ? "border-green-400 bg-green-50"
                        : i === selected
                        ? "border-red-300 bg-red-50"
                        : "border-border opacity-50"
                    }`}
                  >
                    <span className="font-body">{option}</span>
                    {selected !== null && i === questions[currentQ].correctIndex && (
                      <Check className="text-green-500" size={20} />
                    )}
                    {selected !== null && i === selected && i !== questions[currentQ].correctIndex && (
                      <X className="text-red-400" size={20} />
                    )}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {showNote && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 rounded-xl bg-rose-soft border border-rose-medium text-center"
                  >
                    <p className="font-script text-xl text-primary">
                      {questions[currentQ].loveNote}
                    </p>
                    <button
                      onClick={nextQuestion}
                      className="mt-4 px-6 py-2 rounded-full bg-primary text-primary-foreground font-body hover:opacity-90 transition-opacity"
                    >
                      {currentQ + 1 < questions.length ? "Next ❤️" : "See Results 💕"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card rounded-2xl shadow-xl p-12 text-center"
            >
              <h3 className="text-3xl font-display font-bold text-foreground mb-4">
                You scored {score}/{questions.length}!
              </h3>
              <p className="text-xl font-script text-primary mb-4">
                {score === questions.length
                  ? "You know us perfectly! We're soulmates 💖"
                  : score >= 3
                  ? "So close! Our love story is still being written 💕"
                  : "Let's make more memories to remember 💝"}
              </p>
              <p className="text-muted-foreground">
                No matter the score, what matters is that we're together ❤️
              </p>
              <button
                onClick={() => {
                  setCurrentQ(0);
                  setScore(0);
                  setSelected(null);
                  setShowNote(false);
                  setFinished(false);
                }}
                className="mt-6 px-6 py-2 rounded-full bg-primary text-primary-foreground font-body hover:opacity-90 transition-opacity"
              >
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default LoveQuiz;

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const LoveNote = () => {
  return (
    <section className="py-24 px-4 gradient-valentine">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Heart className="mx-auto mb-8 text-primary-foreground/80" size={40} />
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-8">
            To My Valentine
          </h2>
          <div className="space-y-4 text-primary-foreground/90 text-lg leading-relaxed font-body">
            <p>
              Every day with you is a gift I never want to return.
              You are my favorite person, my best friend, and the love of my life.
            </p>
            <p>
              Thank you for every laugh, every adventure, every quiet moment,
              and every single memory we've created together.
            </p>
            <p className="font-script text-3xl pt-4 text-primary-foreground">
              Forever & Always ❤️
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LoveNote;

import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, Camera, MapPin, Calendar } from "lucide-react";

interface Memory {
  id: number;
  title: string;
  date: string;
  image: string;
  icon: "heart" | "camera" | "map" | "calendar";
  rotation: number;
}

const memories: Memory[] = [
  { id: 1, title: "", date: "", image: "/images/memory-1.JPG", icon: "heart", rotation: -3 },
  { id: 2, title: "", date: "", image: "/images/memory-2.JPG", icon: "map", rotation: 2 },
  { id: 3, title: "", date: "", image: "/images/memory-3.JPG", icon: "camera", rotation: -1 },
  { id: 4, title: "", date: "", image: "/images/memory-4.JPG", icon: "calendar", rotation: 3 },
  { id: 5, title: "", date: "", image: "/images/memory-5.JPG", icon: "heart", rotation: -2 },
];

const iconMap = {
  heart: Heart,
  camera: Camera,
  map: MapPin,
  calendar: Calendar,
};

const MemoryCard = ({ memory, index }: { memory: Memory; index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = iconMap[memory.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="perspective-1000"
    >
      <motion.div
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative cursor-pointer w-full h-72"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-xl bg-card shadow-lg border border-border p-6 flex flex-col items-center justify-center gap-4 hover:shadow-xl transition-shadow"
          style={{ backfaceVisibility: "hidden", transform: `rotate(${memory.rotation}deg)` }}
        >
          <div className="w-16 h-16 rounded-full bg-rose-soft flex items-center justify-center">
            <Icon className="text-primary" size={28} />
          </div>
          <h3 className="text-xl font-display font-semibold text-foreground">{memory.title}</h3>
          <p className="text-sm text-muted-foreground font-script text-lg">{memory.date}</p>
          <p className="text-xs text-muted-foreground mt-2">Tap to reveal ❤️</p>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden"
          style={{ backfaceVisibility: "hidden", transform: `rotateY(180deg) rotate(${memory.rotation}deg)` }}
        >
          <img
            src={memory.image}
            alt={memory.title}
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const MemoryGallery = () => {
  return (
    <section className="py-20 px-4 bg-cream">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Our Memories
          </h2>
          <p className="text-xl font-script text-primary">Tap each card to reveal a memory ✨</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {memories.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoryGallery;

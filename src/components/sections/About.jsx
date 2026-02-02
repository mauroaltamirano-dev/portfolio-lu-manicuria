import { content } from "../../data/content";
import { motion } from "framer-motion";

export default function About() {
  const { title, description, stats, image } = content.about;

  return (
    <section id="about" className="py-24 bg-rose-50/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-200 rounded-[2rem] transform rotate-3 z-0" />
              <img
                src={image}
                alt="Sobre mi"
                className="relative z-10 w-full h-[500px] object-cover rounded-[1.5rem] shadow-xl"
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6">
              {title}
            </h2>
            <p className="text-lg text-neutral-600 mb-10 leading-relaxed text-justify">
              {description}
            </p>

            <div className="grid grid-cols-3 gap-8 border-t border-neutral-200 pt-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <h4 className="text-3xl font-bold text-primary-500 mb-2">
                    {stat.value}
                  </h4>
                  <p className="text-sm text-neutral-500 uppercase tracking-wide font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

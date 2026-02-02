import { content } from "../../data/content";
import { Instagram, MessageCircle, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const { instagram, whatsapp, email, address } = content.contact;

  return (
    <footer id="contact" className="bg-neutral-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 mb-24">
          {/* Contact Info */}
          <div className="w-full lg:w-1/3">
            <h2 className="text-4xl font-bold mb-8 text-primary-200">
              Contactame
            </h2>
            <p className="text-neutral-400 mb-12">
              ¿Lista para transformar tus manos? Escribime para reservar un
              turno o sacarte cualquier duda.
            </p>

            <div className="flex flex-col gap-6">
              <a
                href="#"
                className="flex items-center gap-4 hover:text-primary-300 transition-colors"
              >
                <Instagram className="w-6 h-6 text-primary-400" />
                <span>{instagram}</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-4 hover:text-primary-300 transition-colors"
              >
                <MessageCircle className="w-6 h-6 text-primary-400" />
                <span>{whatsapp}</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-4 hover:text-primary-300 transition-colors"
              >
                <Mail className="w-6 h-6 text-primary-400" />
                <span>{email}</span>
              </a>
              <div className="flex items-center gap-4 text-neutral-300">
                <MapPin className="w-6 h-6 text-primary-400" />
                <span>{address}</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-2/3">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-800/50 p-8 rounded-3xl"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-neutral-400"
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="bg-neutral-800 border-none rounded-xl p-4 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-neutral-400"
                  >
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="bg-neutral-800 border-none rounded-xl p-4 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="Tu celular"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2 mb-8">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-neutral-400"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  rows="4"
                  className="bg-neutral-800 border-none rounded-xl p-4 text-white focus:ring-2 focus:ring-primary-500 outline-none"
                  placeholder="Hola, me gustaría reservar..."
                ></textarea>
              </div>
              <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 rounded-xl transition-colors">
                Enviar Mensaje
              </button>
            </motion.form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-neutral-800 pt-8 text-center text-neutral-500 text-sm">
          <p>© {new Date().getFullYear()} Lumina Nails. Derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

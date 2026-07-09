import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactSection() {
  return (
<section className="bg-transparent">

      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.6 }}
          className="text-center mb-16"
        >

          <h2 className="text-5xl font-bold">
            Contact Us
          </h2>

          <p className="mt-5 text-gray-400">
            We'd love to hear from you.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          <motion.div
            initial={{ opacity:0,x:-30 }}
            whileInView={{ opacity:1,x:0 }}
            viewport={{ once:true }}
            className="space-y-6"
          >

            <div className="flex items-center gap-5 rounded-2xl bg-white/5 p-6">

              <FaEnvelope
                size={28}
                className="text-indigo-400"
              />

              <div>

                <h3 className="font-bold">
                  Email
                </h3>

                <p className="text-gray-400">
                  support@xlchess.com
                </p>

              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white/5 p-6">

              <FaPhoneAlt
                size={28}
                className="text-indigo-400"
              />

              <div>

                <h3 className="font-bold">
                  Phone
                </h3>

                <p className="text-gray-400">
                  +91 98765 43210
                </p>

              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white/5 p-6">

              <FaMapMarkerAlt
                size={28}
                className="text-indigo-400"
              />

              <div>

                <h3 className="font-bold">
                  Address
                </h3>

                <p className="text-gray-400">
                  XLChess Headquarters
                </p>

              </div>

            </div>

          </motion.div>

          <motion.form
            initial={{ opacity:0,x:30 }}
            whileInView={{ opacity:1,x:0 }}
            viewport={{ once:true }}
            className="rounded-3xl bg-white/5 border border-white/10 p-8 space-y-5"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl bg-[#1A234E] p-4 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl bg-[#1A234E] p-4 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full rounded-xl bg-[#1A234E] p-4 outline-none resize-none"
            />

            <button
              className="w-full rounded-xl bg-indigo-600 py-4 hover:bg-indigo-700 transition flex justify-center items-center gap-3 font-semibold"
            >
              <FaPaperPlane />
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}
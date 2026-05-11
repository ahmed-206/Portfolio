"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaPhoneVolume, FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { FiSend, FiCheckCircle, FiAlertCircle, FiLoader } from "react-icons/fi";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type Status = "idle" | "loading" | "success" | "error";

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Full name is required.";
  else if (data.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";

  if (!data.email.trim()) errors.email = "Email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";

  if (!data.message.trim()) errors.message = "Message is required.";
  else if (data.message.trim().length < 10)
    errors.message = "Message must be at least 10 characters.";

  return errors;
}

export default function Contact() {
  const [focused, setFocused] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        ...validate({ ...form, [name]: value }),
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = e.target;
    setFocused(null);
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      ...validate({ ...form, [name]: e.target.value }),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTouched({});
      setErrors({});
    } catch (err: unknown) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "Failed to send. Please try again.",
      );
    }
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full bg-transparent border-b py-3 text-white outline-none transition-colors duration-300 placeholder:text-white/20 ${
      touched[field] && errors[field] ? "border-red-400" : "border-white/20"
    }`;

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Icon
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-fit mx-auto mb-3"
        >
          <Image src="/logoicon.png" alt="contact" width={124} height={124} priority className="object-contain" />
        </motion.div> */}

        {/* Title */}
        <p className="text-main text-sm tracking-widest mb-3 font-bold">
          CONTACT ME
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
          Drop me a line
        </h2>

        {/* Success Banner */}
        <AnimatePresence>
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mb-8 flex items-center gap-3 px-5 py-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium"
            >
              <FiCheckCircle className="text-xl shrink-0" />
              <span>Message sent! I&apos;ll get back to you soon.</span>
            </motion.div>
          )}
          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mb-8 flex items-center gap-3 px-5 py-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium"
            >
              <FiAlertCircle className="text-xl shrink-0" />
              <span>{serverError}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid md:grid-cols-2 gap-10 text-left"
        >
          {/* Name */}
          <div>
            <label className="text-white text-sm mb-1 block">Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              onFocus={() => setFocused("name")}
              onBlur={handleBlur}
              placeholder="your full name"
              className={inputClass("name")}
              disabled={status === "loading"}
            />
            <div
              className={`h-[2px] bg-main transition-all duration-500 ${focused === "name" ? "w-full" : "w-0"}`}
            />
            <AnimatePresence>
              {touched.name && errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                >
                  <FiAlertCircle /> {errors.name}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Email */}
          <div>
            <label className="text-white text-sm mb-1 block">E-mail</label>
            <input
              name="email"
              type="email"
              value={form.email}
              placeholder="your@email.com"
              onChange={handleChange}
              onFocus={() => setFocused("email")}
              onBlur={handleBlur}
              className={inputClass("email")}
              disabled={status === "loading"}
            />
            <div
              className={`h-[2px] bg-main transition-all duration-500 ${focused === "email" ? "w-full" : "w-0"}`}
            />
            <AnimatePresence>
              {touched.email && errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                >
                  <FiAlertCircle /> {errors.email}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Message */}
          <div className="md:col-span-2">
            <label className="text-white text-sm mb-1 block">
              Your Message
            </label>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              placeholder="Hey ahmed, let's work"
              onChange={handleChange}
              onFocus={() => setFocused("message")}
              onBlur={handleBlur}
              className={`${inputClass("message")} resize-none`}
              disabled={status === "loading"}
            />
            <div
              className={`h-[2px] bg-main transition-all duration-500 ${focused === "message" ? "w-full" : "w-0"}`}
            />
            <AnimatePresence>
              {touched.message && errors.message && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                >
                  <FiAlertCircle /> {errors.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </form>

        {/* Button */}
        <div className="mt-12 flex flex-col text-center mx-auto max-w-fit">
          <motion.button
            onClick={handleSubmit}
            whileHover={{ scale: status === "loading" ? 1 : 1.04 }}
            whileTap={{ scale: status === "loading" ? 1 : 0.97 }}
            disabled={status === "loading"}
            className="flex items-center gap-2 px-8 py-3 bg-main text-white font-medium hover:opacity-90 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "loading" ? (
              <>
                <FiLoader className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <FiSend />
                SEND NOW
              </>
            )}
          </motion.button>

          <a
            href="https://wa.me/201112590861?text=Hello Ahmed"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group mt-2 inline-flex items-center gap-2 px-6 py-3 text-white hover:text-main transition-all"
          >
            <FaWhatsapp />
            Chat on WhatsApp
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-main transition-all duration-300 group-hover:w-full" />
          </a>
        </div>

        {/* Footer Info */}
        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2 justify-center">
            <FaPhoneVolume className="text-main text-xl" />
            <p className="text-xl font-bold">+201112590861</p>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <SiGmail className="text-main text-xl" />
            <p className="text-xl font-bold">elgen9961@gmail.com</p>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <FaLocationDot className="text-main text-xl" />
            <p className="text-xl font-bold">CAIRO, EGYPT</p>
          </div>
        </div>
      </div>
    </section>
  );
}

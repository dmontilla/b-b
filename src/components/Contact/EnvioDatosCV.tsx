"use client";
import contact from "@/lang/contact.json";
import { useLang } from "@/contexts/LangContext";
import { useState } from "react";
import { Paperclip, Send } from "lucide-react";

const EnvioDatosCV = () => {
  const lang = useLang() as "es" | "en" | "por";
  const data = contact[lang];

  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const toBase64 = (f: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(f);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setStatus("idle");

    let base64File: string | null = null;
    if (file) {
      base64File = await toBase64(file);
    }

    try {
      const response = await fetch("/api/envioCV", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: `${name} ${lastName}`,
          email,
          phone,
          message,
          file:
            file && base64File && typeof base64File === "string"
              ? {
                  name: file.name,
                  type: file.type,
                  data: (base64File as string).split(",")[1],
                }
              : null,
          sendTo: process.env.INFO_EMAIL_TO,
        }),
      });

      if (!response.ok) {
        throw new Error("Error al enviar el mail");
      }

      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  const inputClass =
    "w-full bg-surface-container-low rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 border-0 outline-none focus:ring-2 focus:ring-secondary-fixed/50 transition";
  const labelClass =
    "block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2";

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero */}
      <div className="bg-primary-container py-20 px-8 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4">
          {data?.form.title}
        </h1>
        <p className="font-body text-on-primary-container text-lg max-w-xl mx-auto">
          {data?.form.subtitle}
        </p>
      </div>

      {/* Form card */}
      <div className="max-w-2xl mx-auto bg-surface-container-lowest rounded-2xl shadow-float p-10 my-16">
        <form
          className="flex flex-col gap-6"
          onSubmit={handleSubmit}
        >
          {/* Name + Last name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className={labelClass}>
                {data?.form.name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="lastName" className={labelClass}>
                {data?.form.lastName}
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelClass}>
              {data?.form.email}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className={labelClass}>
              {data?.form.phone}
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelClass}>
              {data?.form.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* File upload */}
          <div>
            <label className={labelClass}>
              {data?.form.company.split("(")[0].trim()}
            </label>
            <div className="flex items-center gap-3">
              <input
                id="fileBrowser"
                type="file"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    setFile(e.target.files[0]);
                  }
                }}
              />
              <button
                type="button"
                onClick={() =>
                  document.getElementById("fileBrowser")?.click()
                }
                className="inline-flex items-center gap-2 bg-primary-container text-white rounded-full px-6 py-2.5 font-bold text-sm hover:brightness-110 transition"
              >
                <Paperclip size={16} />
                {data?.form.attach}
              </button>
              {file && (
                <span className="text-sm text-on-surface-variant truncate max-w-xs">
                  {file.name}
                </span>
              )}
              {!file && (
                <span className="text-sm text-on-surface-variant/60">
                  {data?.form.upload}
                </span>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSending}
            className="w-full bg-secondary-fixed text-on-secondary-fixed rounded-full py-4 font-bold text-lg hover:brightness-95 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Send size={18} />
            {isSending ? "Enviando..." : data?.form.submit}
          </button>

          {/* Status messages */}
          {status === "success" && (
            <p className="text-secondary-fixed font-medium text-center">
              Tu mensaje fue enviado correctamente.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-600 font-medium text-center">
              Ocurrió un error al enviar el mensaje. Intenta nuevamente.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default EnvioDatosCV;

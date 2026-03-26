"use client";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  MenuItem,
  Select,
} from "@mui/material";
import styles from "./ContactMail.module.css";
import contact from "@/lang/contact.json";
import { useLang } from "@/contexts/LangContext";
import Image from "next/image";
import { useEffect } from "react";
import { useState } from "react";
import Link from "next/link";
import services from "@/lang/services.json";

const ContactMail = () => {
  const lang = useLang();
  const data = contact[lang];

  useEffect(() => {
    const form = document.querySelector("footerTop");
    if (form) {
      form.remove();
    }
  }, []);


  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();

  if (isSending) return;

  setIsSending(true);
  setStatus("idle");

   try { 

      const response = await fetch("/api/envioMail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: `${name} ${lastName}`,
        email,
        phone,
        message,
        company,
        sendTo:email
      }),
    });


      if (!response.ok) {
        throw new Error("Error al enviar el mail");
      }

      // Si todo salió bien, mostramos cartel y opcionalmente limpiamos el formulario
      setStatus("success");
      // Si querés limpiar:
      // setName(""); setLastName(""); setEmail(""); setPhone(""); setMessage(""); setCompany("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  
  };

  return (
    <Box className={styles.container}>
      <Box className={styles.header}>
        <Box position={"relative"} maxWidth={"648px"} flex={1}>
          
          <Box className={styles.formCard}>
            <Box display={"flex"} flexDirection={"column"} gap={"30px"}>
              <Box className={styles.formCardHeader}>
                <h6 className={styles.formTitle}>{data?.form.title}</h6>
                <p className={styles.formSubtitle}>{data?.form.subtitle}</p>
              </Box>
              <form className={styles.form}>
                <Box className={styles.form}>
                  <FormControl fullWidth className={styles.formControl}>
                    <FormLabel htmlFor="name" className={styles.formLabel}>
                      {data?.form.name}
                    </FormLabel>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={styles.input}
                    />
                  </FormControl>
                  <FormControl fullWidth className={styles.formControl}>
                    <FormLabel htmlFor="lastName" className={styles.formLabel}>
                      {data?.form.lastName}
                    </FormLabel>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className={styles.input}
                    />
                  </FormControl>
                  <FormControl fullWidth className={styles.formControl}>
                    <FormLabel htmlFor="email" className={styles.formLabel}>
                      {data?.form.email}
                    </FormLabel>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={styles.input}
                    />
                  </FormControl>
                  <FormControl fullWidth className={styles.formControl}>
                    <FormLabel htmlFor="phone" className={styles.formLabel}>
                      {data?.form.phone}
                    </FormLabel>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={styles.input}
                    />
                  </FormControl>
                  <Box width={"100%"}>
                    <FormControl
                      fullWidth
                      className={styles.formControl}
                      id="message"
                      style={{
                        maxWidth: "100% !important",
                        minHeight: "118px",
                      }}
                    >
                      <FormLabel htmlFor="message" className={styles.formLabel}>
                        {data?.form.message}
                      </FormLabel>
                      <input
                        id="message"
                        name="message"
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={styles.input}
                        style={{ minHeight: "95px" }}
                      />
                    </FormControl>
                    <FormControl
                      fullWidth
                      className={styles.formControl}
                      style={{ maxWidth: "100% !important" }}
                    >
                      <FormLabel htmlFor="company" className={styles.formLabel}>
                        {data?.form.company.split("(")[0].trim()}
                      </FormLabel>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder={
                          data?.form.company.includes("(")
                            ? ` (${data?.form.company.split("(")[1]}`
                            : ""
                        }
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className={styles.input}
                      />
                    </FormControl>
                  </Box>
                </Box>
              </form>
            </Box>

            <Box className={styles.form}>
              <Button
                variant="contained"
                className={styles.submitButton}
                disabled={isSending}
                onClick={handleSubmit}
              >
                {isSending ? "Enviando..." : data?.form.submit}
              </Button>
            </Box>

              {/* Mensaje de resultado */}
              {status === "success" && (
                <p className={styles.successMessage}>
                  Tu mensaje fue enviado correctamente.
                </p>
              )}
              {status === "error" && (
                <p className={styles.errorMessage}>
                  Ocurrió un error al enviar el mensaje. Intenta nuevamente.
                </p>
              )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactMail;

"use client";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  MenuItem,
  Select,
} from "@mui/material";
import styles from "./ContactCustomer.module.css";
import contact from "@/lang/contact.json";
import { useLang } from "@/contexts/LangContext";
import Image from "next/image";
import { useEffect } from "react";
import { useState } from "react";
import services from "@/lang/services.json";
import { useSearchParams } from "next/navigation";

const ContactCustomer = () => {
  const lang = useLang();
  const data = contact[lang];

  const searchParams = useSearchParams();
  const servicesList = services[lang]?.map((service) => service.title);

  const extendedServicesList =
    lang === "es"
      ? [...(servicesList || []), "Contabilidad", "Sumate al Team"]
      : lang === "por"
      ? [...(servicesList || []), "Contabilidade", "Junte-se ao Time"]
      : [...(servicesList || []), "Accounting", "Join the Team"];


  useEffect(() => {

    const s = searchParams.get("service");
    if (s && extendedServicesList?.includes(s)) {
      setService(s);
    }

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
  const [service, setService] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  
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
      
      const response = await fetch("/api/contactEmail", {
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
        service,
        file:
          file && base64File && typeof base64File === "string"
            ? {
                name: file.name,
                type: file.type,
                data: (base64File as string).split(",")[1],
              }
            : null,
        sendTo:process.env.INFO_EMAIL_TO,
      }),
    });
   
    if(!response.ok) {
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

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  return (
    <Box className={styles.container}>
      <Box className={styles.header}>
        <Box className={styles.headerImageContainer}>
          <Image
            src="/map.webp"
            alt="Contact Us"
            width={800}
            height={800}
            className={styles.headerImage}
          />
        </Box>
        <Box position={"relative"} maxWidth={"648px"} flex={1}>
          <Box className={styles.pseudo} />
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
                  <FormControl fullWidth className={styles.formControl}>
                    <FormLabel
                      htmlFor="service"
                      className={styles.formLabel}
                      focused={false}
                    >
                      {data?.form.service}
                    </FormLabel>
                    <Select
                      name="service"
                      className={styles.selectService}
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value as string);
                      }}
                    >
                      {extendedServicesList?.map((service, index) => (
                        <MenuItem
                          style={{ cursor: "pointer" }}
                          key={index}
                          value={service}
                        >
                          {service}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <Box className={styles.uploadRow}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                      }}
                    >
                      <input
                        id="fileBrowser"
                        type="file"
                        title={data?.form.upload}
                        placeholder={data?.form.upload}
                        className={styles.input}
                        onChange={(e) => {
                          if (e.target.files && e.target.files.length > 0) {
                            setFile(e.target.files[0]);
                          }
                        }}
                      />
                    </Box>

                    <Button
                      onClick={() => {
                        document.getElementById("fileBrowser")?.click();
                      }}
                      className={styles.attachButton}
                      variant="outlined"
                    >
                      {data?.form.attach}
                    </Button>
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

export default ContactCustomer;

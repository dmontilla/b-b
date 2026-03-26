"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./HomeSplash.module.css";

export default function SplashPage() {
  const router = useRouter();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const TARGET = "/es"; // tu idioma por defecto

    // Prefetch del destino (descarga el JS/route antes de navegar)
    router.prefetch(TARGET);

    // Arranca fade out
    const tFade = setTimeout(() => {
      if (!cancelled) setFadeOut(true);
    }, 3400);

    // Navega al final (4s)
    const tNav = setTimeout(async () => {
      if (cancelled) return;

      // Intento extra de prefetch antes de navegar (por si recién carga)
      try {
        await router.prefetch(TARGET);
      } catch {}

      router.push(TARGET);
    }, 4000);

    return () => {
      cancelled = true;
      clearTimeout(tFade);
      clearTimeout(tNav);
    };
  }, [router]);

  return (
    <div className={`${styles.container} ${fadeOut ? styles.fadeOut : ""}`}>
      <Image
        src="/splash.webp"
        alt="Bienvenido"
        width={900}
        height={900}
        priority
        className={styles.image}
      />
    </div>
  );
}

import * as React from "react";
import { SVGProps } from "react";
import { useRouter } from "next/navigation";

const BBGlobalLogo = (props: SVGProps<SVGSVGElement>) => {
  const router = useRouter();

  const handleClick = () => {
    const lang = sessionStorage.getItem("lang") ?? "es";
    // flag para saltear splash
    sessionStorage.setItem("skipSplash", "true");
    router.push(`/${lang}`);
  };

  return (
      <svg 
     onClick={handleClick}
     style={{ cursor: "pointer"}}
    {...props}
    >
      <image
        id="b"
        href="/LOGO_30_ANIV.webp"
        width={150}
        height={50}
        x={-20}
        y={-5}
      />
  </svg>);
};

export default BBGlobalLogo;

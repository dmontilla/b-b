import * as React from "react";
import { SVGProps } from "react";
const Facebook = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={21}
    height={20}
    viewBox="0 0 21 20"
    fill="none"
    {...props}
  >
    <path
      fill="#fff"
      d="M10.75 0c-5.523 0-10 4.494-10 10.037 0 4.707 3.229 8.656 7.584 9.741v-6.674H6.272v-3.067h2.062V8.715c0-3.416 1.54-5 4.882-5 .634 0 1.727.125 2.174.25v2.78a12.807 12.807 0 0 0-1.155-.037c-1.64 0-2.273.623-2.273 2.244v1.085h3.266l-.561 3.067h-2.705V20c4.951-.6 8.788-4.832 8.788-9.963C20.75 4.494 16.273 0 10.75 0Z"
      opacity={0.7}
    />
  </svg>
);
export default Facebook;

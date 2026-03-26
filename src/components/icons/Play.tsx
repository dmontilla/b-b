import * as React from "react";
import { SVGProps } from "react";
const Play = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={80}
    height={81}
    viewBox="0 0 80 81"
    fill="none"
    {...props}
  >
    <rect
      width={76}
      height={76}
      x={2}
      y={2.628}
      fill="#fff"
      fillOpacity={0.2}
      rx={38}
    />
    <rect
      width={76}
      height={76}
      x={2}
      y={2.628}
      stroke="#fff"
      strokeWidth={4}
      rx={38}
    />
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={4}
      d="m29.5 25.628 23.333 15-23.333 15v-30Z"
    />
  </svg>
);
export default Play;

import * as React from "react";
import { SVGProps } from "react";
const LinkArrow = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.2}
      d="M2 1.87h12m0 0v13m0-13-12 13"
    />
  </svg>
);
export default LinkArrow;

import * as React from "react";
import { SVGProps } from "react";
const Lab = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={74}
    height={73}
    fill="none"
    {...props}
  >
    <path
      stroke="#91FFCB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      d="M72 71H13.667a3.889 3.889 0 0 1-3.889-3.888V1M2 16.555h38.888"
    />
    <path
      stroke="#91FFCB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      d="M37 4.888h23.333m7.312 44.84-11.2-20.806V4.888H40.888v24.034l-11.2 20.806a3.887 3.887 0 0 0 3.424 5.717h31.11a3.886 3.886 0 0 0 3.423-5.717Z"
    />
  </svg>
);
export default Lab;

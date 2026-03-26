import * as React from "react";
import { SVGProps } from "react";
const RightArrow = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={17}
    height={17}
    viewBox="0 0 17 17"
    fill="none"
    {...props}
  >
    <path
      stroke="#91FFCB"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="m1.735 8.58 14 .037m0 0L8.753 1.599m6.982 7.018-7.018 6.982"
    />
  </svg>
);
export default RightArrow;

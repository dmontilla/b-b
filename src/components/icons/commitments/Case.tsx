import * as React from "react";
import { SVGProps } from "react";
const Case = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={50}
    height={51}
    fill="none"
    {...props}
  >
    <path
      stroke="#91FFCB"
      strokeLinecap="round"
      strokeWidth={3}
      d="M1.5 30.2c0-8.862 0-13.294 2.754-16.046C7.008 11.402 11.438 11.4 20.3 11.4h9.4c8.862 0 13.294 0 16.046 2.754 1.537 1.535 2.216 3.591 2.514 6.646m.24 9.4c0 8.862 0 13.294-2.754 16.046C42.992 48.998 38.562 49 29.7 49h-9.4c-8.862 0-13.294 0-16.046-2.754C2.717 44.71 2.038 42.655 1.74 39.6"
    />
    <path
      stroke="#91FFCB"
      strokeWidth={3}
      d="M34.4 11.4c0-4.432 0-6.646-1.377-8.023C31.645 2 29.431 2 25 2c-4.433 0-6.646 0-8.023 1.377C15.6 4.754 15.6 6.967 15.6 11.4"
    />
    <path
      fill="#91FFCB"
      d="M36.75 18.45a2.35 2.35 0 1 1-4.7 0 2.35 2.35 0 0 1 4.7 0Zm-18.8 0a2.35 2.35 0 1 1-4.7 0 2.35 2.35 0 0 1 4.7 0Z"
    />
  </svg>
);
export default Case;

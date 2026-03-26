import * as React from "react";
import { SVGProps } from "react";
const LocationMarker = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={17}
    height={21}
    fill="none"
    {...props}
  >
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9.06 19.19a.96.96 0 0 1-1.12 0C3.11 15.748-2.014 8.668 3.167 3.552A7.6 7.6 0 0 1 8.5 1.37c2 0 3.919.785 5.333 2.181 5.18 5.116.056 12.195-4.773 15.64Z"
    />
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8.5 10.37a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
    />
  </svg>
);
export default LocationMarker;

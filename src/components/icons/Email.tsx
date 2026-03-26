import * as React from "react";
import { SVGProps } from "react";
const Email = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={19}
    height={13}
    fill="none"
    {...props}
  >
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.219 2.344v8.312c0 .656-.532 1.188-1.188 1.188H2.97a1.188 1.188 0 0 1-1.188-1.188V2.344m15.438 0c0-.656-.532-1.188-1.188-1.188H2.97c-.656 0-1.188.532-1.188 1.188m15.438 0L10.176 7.22a1.187 1.187 0 0 1-1.352 0L1.781 2.344"
    />
  </svg>
);
export default Email;

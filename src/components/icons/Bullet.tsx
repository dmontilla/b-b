import * as React from "react";
import { SVGProps } from "react";
const Bullet = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    viewBox="0 0 12 12"
    fill="none"
    {...props}
  >
    <circle cx={6} cy={6} r={4.5} stroke="#082D5B" strokeWidth={3} />
    <circle cx={6} cy={6} r={1.5} stroke="#082D5B" />
  </svg>
);
export default Bullet;

"use client";
import Areas from "@/components/Home/Areas/Areas";
import Carousel from "@/components/Home/Carousel/Carousel";
import Certifications from "@/components/Home/Certifications/Certifications";
import JoinTheTeam from "@/components/Home/JoinTheTeam/JoinTheTeam";
import Services from "@/components/Home/Services/Services";
import ValueStatement from "@/components/Home/ValueStatement/ValueStatement";
import React from "react";

export default function Home() {
  return (
    <React.Fragment>
      <Carousel />
      <Areas />
      <ValueStatement />
      <Services />
      <Certifications />
      <JoinTheTeam />
    </React.Fragment>
  );
}

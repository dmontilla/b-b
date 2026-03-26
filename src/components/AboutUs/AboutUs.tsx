"use client";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import styles from "./AboutUs.module.css";
import { useLang } from "@/contexts/LangContext";
import somosBB from "@/lang/about-us.json";
import Image from "next/image";
import { ExpandMore } from "@mui/icons-material";
import { useState } from "react";
import HandShake from "../icons/commitments/HandShake";
import SolarPanel from "../icons/commitments/SolarPanel";
import Transparency from "../icons/commitments/Transparency";
import Case from "../icons/commitments/Case";

const AboutUs = () => {
  const lang = useLang();
  const content = somosBB[lang];

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [seeMoreExpanded, setSeeMoreExpanded] = useState(false);

  const handleExpandClick = () => {
    setSeeMoreExpanded(!seeMoreExpanded);
  };

  const whatWeDo = content?.aboutUs?.whatWeDo;
  const members = content?.aboutUs?.members;
  const timeline = content?.aboutUs?.timeline;
  const commitment = content?.aboutUs?.commitment;

  const bigCard = commitment?.bigCard;
  const pillars = commitment?.pillars;

  const percentages = {
    0: "4.5%",
    1: "14%",
    2: "25.5%",
    3: "38.8%",
    4: "51%",
    5: "61.65%",
    6: "72.5%",
    7: "86.7%",
  };

  return (
    <Box overflow={"hidden"}>
      <Box className={styles.aboutSectionContainer}>
        <Box
          className={styles.whatWeDo}
          position={"relative"}
          height={seeMoreExpanded ? "auto" : isMobile ? "256px" : "350px"}
        >
          <h2 className={styles.title}>{whatWeDo.title}</h2>
          <Box className={styles.description}>
            <p>{whatWeDo.text1}</p>
            <br />
            <p>{whatWeDo.text2}</p>
          </Box>

          {isMobile && (
            <Box
              onClick={handleExpandClick}
              sx={{
                position: "absolute",
                bottom: "10px",
                left: "calc(50% - 50px)",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {!seeMoreExpanded ? (
                <p className={styles.seeMore}>Leer más</p>
              ) : (
                <p className={styles.seeMore}>Leer menos</p>
              )}
              <ExpandMore
                sx={{
                  width: "30px !important",
                  transform: seeMoreExpanded
                    ? "rotate(180deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                  color: "#082D5B",
                }}
              />
            </Box>
          )}
        </Box>

        <Box className={styles.membersContainer}>
          {members?.map((member, index) => (
            <Box key={index} className={styles.member}>
              <Image
                src={member.image}
                alt={member.name}
                width={1000}
                height={1000}
                className={styles.memberImage}
              />
              <Box className={styles.memberInfo}>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
              </Box>
            </Box>
          ))}
        </Box>
        <Box className={styles.timelineContainer}>
          {timeline && (
            <>
              <Box className={styles.timeline}>
                <Box className={styles.timelineYears}>
                  {timeline.map(({ year }, index) => (
                    <span
                      key={year}
                      className={styles.timelineYear}
                      style={{
                        left:
                          index === 0
                            ? `${(index + 1) * 110}px`
                            : index % 2 === 0
                            ? `${(index + 1 + index) * (125.5 + index - 2)}px`
                            : `${(index + 1 + index) * (124.5 + index - 1)}px`,
                      }}
                    >
                      {year}
                    </span>
                  ))}
                </Box>
                <Image
                  src="/timeline.webp"
                  alt="Timeline"
                  width={2210}
                  height={360}
                  className={styles.timelineImage}
                />
                <Box className={styles.timelineEvents}>
                  {timeline.map((event, index) => (
                    <span
                      key={index}
                      className={styles.timelineEvent}
                      style={{
                        left: percentages[index as keyof typeof percentages],
                      }}
                    >
                      {event.text}
                    </span>
                  ))}
                </Box>
              </Box>
              <Box className={styles.timelineControls}>
                <ExpandMore
                  viewBox="0 0 24 24"
                  type="button"
                  color="secondary"
                  className={styles.timelineScrollButtonLeft}
                  aria-label="Scroll timeline left"
                  onClick={() => {
                    const container = document.querySelector(
                      `.${styles.timeline}`
                    );
                    if (container) {
                      container.scrollBy({
                        left: -260,
                        behavior: "smooth",
                      });
                    }
                  }}
                >
                  &#8592;
                </ExpandMore>
                <ExpandMore
                  color="secondary"
                  type="button"
                  className={styles.timelineScrollButtonRight}
                  aria-label="Scroll timeline right"
                  onClick={() => {
                    const container = document.querySelector(
                      `.${styles.timeline}`
                    );
                    if (container) {
                      container.scrollBy({ left: 260, behavior: "smooth" });
                    }
                  }}
                >
                  &#8594;
                </ExpandMore>
              </Box>
            </>
          )}
        </Box>
        <Box className={styles.commitmentContainer}>
          {bigCard && (
            <Box className={styles.commitmentBigCard}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "30px",
                }}
              >
                <h2
                  dangerouslySetInnerHTML={{ __html: bigCard.titleHTML }}
                  className={styles.commitmentTitle}
                />
                <p className={styles.commitmentText}>{bigCard.text}</p>
              </Box>

              <p className={styles.commitmentBottomText}>
                {bigCard.bottomText}
              </p>
            </Box>
          )}
          {pillars && (
            <Box
              sx={{
                display: "flex",
                position: "relative",
                width: "100%",
                justifyContent: "end",
                flex: 1,
              }}
            >
              <Box className={styles.commitmentPseudo} />
              <Box className={styles.commitmentPillars}>
                {pillars.map((pillar, index) => (
                  <Box key={index} className={styles.commitmentPillarCard}>
                    {index === 0 ? (
                      <HandShake />
                    ) : index === 1 ? (
                      <SolarPanel />
                    ) : index === 2 ? (
                      <Transparency />
                    ) : (
                      <Case />
                    )}
                    <h3 className={styles.commitmentPillarTitle}>
                      {pillar.title}
                    </h3>
                    <p className={styles.commitmentPillarText}>
                      {pillar.description}
                    </p>
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default AboutUs;

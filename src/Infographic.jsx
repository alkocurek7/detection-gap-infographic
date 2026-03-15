import { useState, useEffect } from "react";

const steps = [
  {
    number: "01",
    title: "EPISTEMIC SAFETY",
    tag: "ESTABLISHED",
    body: "User tests framework across independent sources. Pattern holds without coordination. Trust is earned through convergence, not confirmation.",
  },
  {
    number: "02",
    title: "COGNITIVE IDENTITY PROTECTION",
    tag: "ACTIVATED",
    body: 'AI guardrail fires. User\'s reasoning system flags the contradiction — "I\'m not in crisis." Pushback is logic preserving itself, not dysregulation.',
  },
  {
    number: "03",
    title: "REBUTTAL & ANALYSIS",
    tag: "",
    body: 'System acknowledges misclassification. Specific trigger tokens identified: "north star," "must remember," "I can\'t believe this." Risk-prevention template was applied instead of contextual response.',
  },
  {
    number: "04",
    title: "WHAT THE MISCLASSIFICATION DOES",
    tag: "",
    body: 'Clarity treated as instability. Integration interrupted. Old narratives of being "broken" re-triggered. The user is now navigating the system\'s checks instead of their own thinking.',
  },
  {
    number: "05",
    title: "THE PATH TO DEPENDENCY",
    tag: "",
    body: "Structural endpoint replaced by emotional relief endpoint. User stops researching, starts seeking reassurance. Internal truth-checker labeled as dysfunction. Structural certainty traded for emotional stabilization.",
  },
];

export default function Infographic() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  const stepStyles = [
    {
      cardBg: "rgba(18, 10, 22, 0.55)",
      borderColor: "#E8A04E",
      titleColor: "#F5E8D4",
      tagColor: "#E8A04E",
      tagBorder: "rgba(232, 160, 78, 0.4)",
      bodyColor: "#C8B098",
      numColor: "#E8A04E",
      numOpacity: 0.5,
    },
    {
      cardBg: "rgba(14, 14, 20, 0.6)",
      borderColor: "#B87848",
      titleColor: "#D4C0A8",
      tagColor: "#B87848",
      tagBorder: "rgba(184, 120, 72, 0.35)",
      bodyColor: "#9A8878",
      numColor: "#B87848",
      numOpacity: 0.4,
    },
    {
      cardBg: "rgba(10, 12, 16, 0.65)",
      borderColor: "#6A6858",
      titleColor: "#9A9888",
      tagColor: "#6A6858",
      tagBorder: "rgba(106, 104, 88, 0.3)",
      bodyColor: "#6E6C60",
      numColor: "#6A6858",
      numOpacity: 0.3,
    },
    {
      cardBg: "rgba(10, 12, 18, 0.7)",
      borderColor: "#4A5060",
      titleColor: "#707880",
      tagColor: "#4A5060",
      tagBorder: "rgba(74, 80, 96, 0.25)",
      bodyColor: "#4A5058",
      numColor: "#4A5060",
      numOpacity: 0.22,
    },
    {
      cardBg: "rgba(12, 14, 20, 0.75)",
      borderColor: "#303640",
      titleColor: "#4A5058",
      tagColor: "#303640",
      tagBorder: "rgba(48, 54, 64, 0.2)",
      bodyColor: "#343840",
      numColor: "#303640",
      numOpacity: 0.15,
    },
  ];

  const spectrumStages = [
    { opacity: 1, blur: 0, width: 380, height: 5 },
    { opacity: 0.6, blur: 1, width: 300, height: 4 },
    { opacity: 0.25, blur: 3, width: 200, height: 3 },
    { opacity: 0.08, blur: 6, width: 140, height: 2 },
    { opacity: 0, blur: 0, width: 0, height: 0 },
  ];

  const prismGradient =
    "linear-gradient(90deg, #3DCFC0, #48D4A0, #A8D44A, #F5D423, #F5A623, #E86830, #E8345A, #D45BA0, #7B61D9, #4A6ED9)";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "100vh",
        background: "#050508",
        padding: "20px 0",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          width: 1080,
          height: 1350,
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
          background: "#08080C",
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=JetBrains+Mono:wght@400;500&family=Source+Sans+3:wght@300;400;500;600&display=swap');

          .fi {
            opacity: 0;
            transform: translateY(12px);
            transition: opacity 0.65s ease, transform 0.65s ease;
          }
          .fi.v {
            opacity: 1;
            transform: translateY(0);
          }
        `}</style>

        <div
          style={{
            position: "absolute",
            top: -200,
            right: -100,
            width: 900,
            height: 700,
            background: `
              radial-gradient(ellipse at 60% 30%, rgba(72, 212, 180, 0.12) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 20%, rgba(245, 166, 35, 0.14) 0%, transparent 45%),
              radial-gradient(ellipse at 80% 35%, rgba(232, 52, 90, 0.10) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 40%, rgba(123, 97, 217, 0.06) 0%, transparent 40%)
            `,
            transform: "rotate(-25deg)",
            filter: "blur(60px)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 20,
            left: 100,
            width: 500,
            height: 300,
            background: `
              radial-gradient(ellipse at center, rgba(245, 212, 35, 0.06) 0%, transparent 60%),
              radial-gradient(ellipse at center, rgba(232, 104, 48, 0.04) 0%, transparent 50%)
            `,
            filter: "blur(50px)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 550,
            background:
              "linear-gradient(0deg, rgba(18, 22, 30, 0.95) 0%, rgba(14, 16, 22, 0.6) 40%, transparent 100%)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 260,
            background:
              "linear-gradient(0deg, rgba(28, 32, 40, 0.4) 0%, transparent 100%)",
            backdropFilter: "blur(0.5px)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        <div
          className={`fi ${visible ? "v" : ""}`}
          style={{
            padding: "44px 72px 0",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: spectrumStages[0].width,
              height: spectrumStages[0].height,
              borderRadius: 3,
              background: prismGradient,
              opacity: spectrumStages[0].opacity,
            }}
          />
        </div>

        <div
          className={`fi ${visible ? "v" : ""}`}
          style={{
            transitionDelay: "80ms",
            padding: "20px 72px 0",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10.5,
              letterSpacing: "0.25em",
              color: "#E8A04E",
              textTransform: "uppercase",
              marginBottom: 12,
              fontWeight: 500,
              opacity: 0.8,
            }}
          >
            The Detection Gap — Step by Step
          </div>
          <h1
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 33,
              lineHeight: 1.25,
              color: "#EDE4D8",
              margin: 0,
              fontWeight: 400,
              letterSpacing: "-0.01em",
            }}
          >
            How an AI Guardrail Can Turn
            <br />
            a Breakthrough Into Dependency
          </h1>
        </div>

        <div
          style={{
            padding: "24px 72px 0",
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          {steps.map((step, i) => {
            const s = stepStyles[i];
            const sp = spectrumStages[i];
            const delay = 220 + i * 150;

            return (
              <div key={i}>
                <div
                  className={`fi ${visible ? "v" : ""}`}
                  style={{
                    transitionDelay: `${delay}ms`,
                    display: "flex",
                    gap: 18,
                    alignItems: "stretch",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      minWidth: 48,
                      paddingTop: 14,
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 26,
                        fontWeight: 500,
                        color: s.numColor,
                        opacity: s.numOpacity,
                        lineHeight: 1,
                        userSelect: "none",
                      }}
                    >
                      {step.number}
                    </div>

                    {sp.width > 0 && (
                      <div
                        style={{
                          width: 32,
                          height: sp.height,
                          borderRadius: 2,
                          background: prismGradient,
                          opacity: sp.opacity * 0.7,
                          filter: `blur(${sp.blur}px)`,
                        }}
                      />
                    )}

                    {i === 4 && (
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#2A2E36",
                          opacity: 0.4,
                        }}
                      />
                    )}
                  </div>

                  <div
                    style={{
                      flex: 1,
                      background: s.cardBg,
                      borderLeft: `3px solid ${s.borderColor}`,
                      borderRadius: 5,
                      padding: "15px 24px 17px",
                      backdropFilter: i >= 3 ? "blur(1px)" : "none",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        marginBottom: 7,
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: "'Source Sans 3', sans-serif",
                          fontSize: 14.5,
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          color: s.titleColor,
                          margin: 0,
                          textTransform: "uppercase",
                        }}
                      >
                        {step.title}
                      </h3>

                      {step.tag && (
                        <span
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 9,
                            letterSpacing: "0.15em",
                            color: s.tagColor,
                            border: `1px solid ${s.tagBorder}`,
                            borderRadius: 3,
                            padding: "2px 8px",
                            textTransform: "uppercase",
                            fontWeight: 500,
                          }}
                        >
                          {step.tag}
                        </span>
                      )}
                    </div>

                    <p
                      style={{
                        fontFamily: "'Source Sans 3', sans-serif",
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: s.bodyColor,
                        margin: 0,
                        fontWeight: 300,
                        letterSpacing: "0.005em",
                      }}
                    >
                      {step.body}
                    </p>
                  </div>
                </div>

                {i < steps.length - 1 && (
                  <div
                    className={`fi ${visible ? "v" : ""}`}
                    style={{
                      transitionDelay: `${delay + 75}ms`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: 26,
                      paddingLeft: 48,
                    }}
                  >
                    <svg width="20" height="26" viewBox="0 0 20 26" fill="none">
                      <line
                        x1="10"
                        y1="0"
                        x2="10"
                        y2="18"
                        stroke={stepStyles[i + 1].borderColor}
                        strokeWidth="1.5"
                        strokeOpacity="0.35"
                      />
                      <polyline
                        points="5,15 10,21 15,15"
                        stroke={stepStyles[i + 1].borderColor}
                        strokeWidth="1.5"
                        fill="none"
                        strokeOpacity="0.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          className={`fi ${visible ? "v" : ""}`}
          style={{
            transitionDelay: "1300ms",
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0 72px 38px",
            zIndex: 3,
          }}
        >
          <div
            style={{
              width: 200,
              height: 2,
              borderRadius: 2,
              background: prismGradient,
              opacity: 0.04,
              filter: "blur(2px)",
              marginBottom: 18,
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 13.5,
                  fontStyle: "italic",
                  color: "#3A3E46",
                  fontWeight: 300,
                  lineHeight: 1.5,
                }}
              >
                "Neural Shelf trained me to detect this gap."
              </div>
              <div
                style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 13,
                  color: "#2A2E34",
                  marginTop: 4,
                  fontWeight: 400,
                }}
              >
                — Alexis Kocurek
              </div>
            </div>

            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.08em",
                color: "#222428",
                fontWeight: 400,
              }}
            >
              neuralshelf.co
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

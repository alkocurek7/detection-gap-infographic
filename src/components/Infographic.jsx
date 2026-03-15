import { useState, useEffect } from "react";
import Steps from "./Steps.jsx";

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

const prismGradient =
  "linear-gradient(90deg, #3DCFC0, #48D4A0, #A8D44A, #F5D423, #F5A623, #E86830, #E8345A, #D45BA0, #7B61D9, #4A6ED9)";

export default function Infographic() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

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

        {/* Background glow — top right */}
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

        {/* Background glow — top left */}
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

        {/* Bottom fade overlays */}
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

        {/* Prism spectrum bar */}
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
              width: 380,
              height: 5,
              borderRadius: 3,
              background: prismGradient,
              opacity: 1,
            }}
          />
        </div>

        {/* Header */}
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

        {/* Steps */}
        <Steps steps={steps} visible={visible} />

        {/* Footer */}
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

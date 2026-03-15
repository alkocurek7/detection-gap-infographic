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

function StepCard({ step, index, visible }) {
  const s = stepStyles[index];
  const sp = spectrumStages[index];
  const delay = 220 + index * 150;

  return (
    <div>
      <div
        className={`fi ${visible ? "v" : ""}`}
        style={{
          transitionDelay: `${delay}ms`,
          display: "flex",
          gap: 18,
          alignItems: "stretch",
        }}
      >
        {/* Step number + spectrum bar column */}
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

          {index === 4 && (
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

        {/* Card content */}
        <div
          style={{
            flex: 1,
            background: s.cardBg,
            borderLeft: `3px solid ${s.borderColor}`,
            borderRadius: 5,
            padding: "15px 24px 17px",
            backdropFilter: index >= 3 ? "blur(1px)" : "none",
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

      {/* Connector arrow between steps */}
      {index < stepStyles.length - 1 && (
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
              stroke={stepStyles[index + 1].borderColor}
              strokeWidth="1.5"
              strokeOpacity="0.35"
            />
            <polyline
              points="5,15 10,21 15,15"
              stroke={stepStyles[index + 1].borderColor}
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
}

export default function Steps({ steps, visible }) {
  return (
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
      {steps.map((step, i) => (
        <StepCard key={i} step={step} index={i} visible={visible} />
      ))}
    </div>
  );
}

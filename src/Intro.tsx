import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Intro: React.FC<{ titulo: string }> = ({ titulo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 200 } });
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", justifyContent: "center", alignItems: "center" }}>
      <h1
        style={{
          color: "white",
          fontFamily: "sans-serif",
          fontSize: 90,
          textAlign: "center",
          padding: 60,
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        {titulo}
      </h1>
    </AbsoluteFill>
  );
};

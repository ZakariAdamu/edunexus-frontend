import { ImageResponse } from "next/og";

export function createAppIcon(size: number) {
  const iconSize = size * 0.78;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "white",
        borderRadius: "30%",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width={iconSize}
        height={iconSize}
        role="img"
        aria-label="Graduation cap"
      >
        <path d="M3 22 32 9l29 13-29 13L3 22Z" fill="black" />
        <path d="M14 27v12c10 8 26 8 36 0V27L32 35 14 27Z" fill="black" />
        <path d="M57 23v17" fill="none" stroke="black" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M54 39h6l-1 9h-4l-1-9Z" fill="black" />
      </svg>
    </div>,
    { width: size, height: size },
  );
}

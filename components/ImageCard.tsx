"use client"

const VIDEO_EXT = /\.(webm|mp4|mov|ogg)(\?.*)?$/i

function isVideoSrc(src: string) {
  return VIDEO_EXT.test(src)
}

interface ImageCardProps {
  bg: string
  src?: string
  alt?: string
  height: number
  width: number
  title?: string
}

export default function ImageCard({ bg, src, alt, height, width, title }: ImageCardProps) {
  return (
    <div
      className="play-card"
      style={{
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        gap: 10,
        width,
      }}
    >
      <div
        className="play-card-media"
        style={{
          height,
          width: "100%",
          flexShrink: 0,
          overflow: "hidden",
          background: bg,
          position: "relative",
        }}
      >
        {src &&
          (isVideoSrc(src) ? (
            <video
              src={src}
              autoPlay
              loop
              muted
              playsInline
              aria-label={alt || title || "Video"}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <img
              src={src}
              alt={alt || ""}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ))}
      </div>
      {title && <p className="play-card-caption">{title}</p>}
    </div>
  )
}

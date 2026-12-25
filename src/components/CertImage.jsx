import { useEffect, useState } from "react";
import { Award } from "lucide-react";
import { driveThumbnail, driveThumbnailFallback } from "../data/certificates";

/**
 * Resilient Google Drive certificate image with instant progressive placeholder,
 * automatic fallback/retry, and clean error state.
 */
export default function CertImage({
  driveId,
  alt,
  issuer,
  width = 640,
  placeholderWidth = 0,
  lazy = true,
  className = "",
}) {
  const [stage, setStage] = useState(0); // 0 = lh3, 1 = drive/thumbnail, 2 = retry lh3, 3 = fallback icon
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStage(0);
    setLoaded(false);
  }, [driveId, width]);

  if (!driveId || stage >= 3) {
    return (
      <span
        className={`cert-img-fallback ${className}`}
        role="img"
        aria-label={alt || issuer || "Certificate preview unavailable"}
      >
        <Award size={28} strokeWidth={1.6} aria-hidden="true" />
        {issuer && <span>{issuer}</span>}
      </span>
    );
  }

  const src =
    stage === 0
      ? driveThumbnail(driveId, width)
      : stage === 1
        ? driveThumbnailFallback(driveId, width)
        : driveThumbnail(driveId, Math.max(width, 800));

  const placeholderSrc =
    placeholderWidth > 0 && placeholderWidth < width
      ? driveThumbnail(driveId, placeholderWidth)
      : "";

  const handleError = () => {
    setLoaded(false);
    if (stage === 0) {
      setStage(1);
    } else if (stage === 1) {
      window.setTimeout(() => setStage(2), 600);
    } else {
      setStage(3);
    }
  };

  if (placeholderSrc) {
    return (
      <span className="cert-img-progressive">
        <img
          src={placeholderSrc}
          alt=""
          aria-hidden="true"
          className={`cert-img-placeholder ${className}`.trim()}
          referrerPolicy="no-referrer"
          draggable="false"
        />
        <img
          src={src}
          alt={alt}
          className={`cert-img-full ${className} ${loaded ? "is-loaded" : "is-loading"}`.trim()}
          loading="eager"
          referrerPolicy="no-referrer"
          draggable="false"
          onLoad={(event) => {
            if (event.currentTarget.naturalWidth === 0) {
              handleError();
            } else {
              setLoaded(true);
            }
          }}
          onError={handleError}
        />
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${loaded ? "is-loaded" : "is-loading"}`.trim()}
      loading={lazy ? "lazy" : "eager"}
      referrerPolicy="no-referrer"
      draggable="false"
      onLoad={(event) => {
        if (event.currentTarget.naturalWidth === 0) {
          handleError();
        } else {
          setLoaded(true);
        }
      }}
      onError={handleError}
    />
  );
}

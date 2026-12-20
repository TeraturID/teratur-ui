import { useState, type ImgHTMLAttributes } from "react";

interface ImageStatus {
  key: string;
  value: "loading" | "loaded" | "error";
}

interface LazyImageProps
  extends Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    "loading" | "decoding" | "srcSet" | "width" | "height"
  > {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
  loading?: "eager" | "lazy";
  decoding?: "sync" | "async" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  placeholderClassName?: string;
  fallbackClassName?: string;
  fallbackLabel?: string;
}

export const LazyImage = ({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  loading = "lazy",
  decoding = "async",
  fetchPriority,
  placeholderClassName = "bg-[#F6F6F6]",
  fallbackClassName = "bg-[#F6F6F6] text-[#525252]",
  fallbackLabel = "Gambar tidak tersedia",
  className = "",
  style,
  onLoad,
  onError,
  ...rest
}: LazyImageProps) => {
  const sourceKey = `${src}|${srcSet ?? ""}`;
  const [status, setStatus] = useState<ImageStatus>({
    key: sourceKey,
    value: "loading",
  });
  const currentStatus = status.key === sourceKey ? status.value : "loading";

  if (currentStatus === "error") {
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        data-image-fallback="true"
        style={style}
        className={`${className} inline-flex items-center justify-center overflow-hidden px-2 text-center align-middle text-[0.68rem] font-medium leading-snug ${fallbackClassName}`}
      >
        {fallbackLabel && alt ? fallbackLabel : null}
      </span>
    );
  }

  return (
    <img
      {...rest}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      data-image-state={currentStatus}
      style={style}
      className={`${className} ${
        currentStatus === "loading" ? placeholderClassName : ""
      }`}
      onLoad={(event) => {
        setStatus({ key: sourceKey, value: "loaded" });
        onLoad?.(event);
      }}
      onError={(event) => {
        setStatus({ key: sourceKey, value: "error" });
        onError?.(event);
      }}
    />
  );
};

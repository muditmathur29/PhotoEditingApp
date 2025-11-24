import { IKImage } from "imagekitio-react";

const Image = ({ path, src, alt, className, w, h }) => {
  const isLocalAsset =
    path &&
    (path.startsWith("/general/") ||
      path.startsWith("/pins/") ||
      path.startsWith("/favicon"));

  if (isLocalAsset || src) {
    return (
      <img
        src={path || src}
        alt={alt}
        className={className}
        style={{
          width: w ? `${w}px` : undefined,
          height: h ? `${h}px` : undefined,
        }}
        loading="lazy"
      />
    );
  }

  return (
    <IKImage
      urlEndpoint={import.meta.env.VITE_URL_IK_ENDPOINT}
      path={path}
      src={src}
      transformation={[{ height: h, width: w }]}
      alt={alt}
      loading="lazy"
      className={className}
      lqip={{ active: true, quality: 20 }}
    />
  );
};

export default Image;

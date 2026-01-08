import React, { useState } from "react";

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
}

export const ImageWithFallback: React.FC<Props> = ({ fallback, src, ...props }) => {
  const [error, setError] = useState(false);

  return (
    <img
      src={error && fallback ? fallback : src}
      onError={() => setError(true)}
      {...props}
    />
  );
};

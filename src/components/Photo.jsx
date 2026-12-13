import { useState } from 'react';
// Shows a real photo; if the file is missing, shows the illustrated fallback instead.
export default function Photo({ src, alt, fallback }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div className="art" dangerouslySetInnerHTML={{ __html: fallback }} />;
  return <img className="photo" src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}

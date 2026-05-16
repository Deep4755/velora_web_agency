import { useState } from "react";

/**
 * Shared BrowserMockup component — renders a live screenshot
 * of a URL inside a browser-style frame, with fallback.
 */
export default function BrowserMockup({ url, title, gradient }) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const hostname = url ? new URL(url).hostname : "";
  const screenshotSrc = url
    ? `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`
    : null;

  if (!url || imgError) {
    return (
      <div className={`h-52 bg-gradient-to-br ${gradient} flex flex-col items-center justify-center gap-2`}>
        <div className="w-12 h-12 rounded-xl bg-white/60 flex items-center justify-center shadow-sm">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <span className="text-gray-400 text-sm font-medium">{title}</span>
      </div>
    );
  }

  return (
    <div className="h-52 bg-[#1a1a1a] relative overflow-hidden group">
      <div className="absolute top-0 left-0 right-0 h-7 bg-[#2d2d2d] flex items-center px-3 gap-1.5 z-10">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c940]" />
        <div className="flex-1 mx-2 h-4 bg-[#1a1a1a] rounded text-[#999] text-[9px] flex items-center px-2 truncate font-mono">
          🔒 {hostname}
        </div>
      </div>
      {!imgLoaded && <div className="absolute inset-0 top-7 bg-gray-800 animate-pulse" />}
      <div className="absolute inset-0 top-7 overflow-hidden">
        <img
          src={screenshotSrc}
          alt={`${title} screenshot`}
          className="w-full object-cover object-top transition-all duration-[3000ms] group-hover:object-bottom"
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
        />
      </div>
    </div>
  );
}

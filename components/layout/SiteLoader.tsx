/** First-visit intro: the official wordmark is wiped in, then the page opens along the angle of its Z. */
export default function SiteLoader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-half" />
      <div className="loader-half" />
      <div className="loader-mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/zoiko-enterprises-logo.webp" alt="" width={1006} height={354} className="loader-logo" />
        <div className="loader-bar" />
      </div>
    </div>
  );
}

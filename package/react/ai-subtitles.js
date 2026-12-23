/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-subtitles{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-subtitles *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-subtitles .s{animation:pxi-ai-subtitles-s 1.1s}@keyframes pxi-ai-subtitles-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(-4px,-1.6px) rotate(-30deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(-4px,2.6px) scale(1.1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translate(-.6px,-1.8px) rotate(20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translate(3px,2.6px) scale(1.1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.6px) rotate(94deg)}94%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-subtitles .l{animation:pxi-ai-subtitles-l .62s calc(var(--i)*330ms)}@keyframes pxi-ai-subtitles-l{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(1.4px) scale(1.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.4px)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-subtitles .f{animation:pxi-ai-subtitles-f 1.1s}@keyframes pxi-ai-subtitles-f{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(.8px) rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-.4px) rotate(1deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.8px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(-1deg)}96%{transform:none}}}.pxi-ai-subtitles .s{transform-box:view-box;transform-origin:12px 8.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiSubtitles = forwardRef(function IconAiSubtitles2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-subtitles", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        ref,
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": named ? void 0 : true,
        role: named ? "img" : void 0,
        ...props,
        "data-pxi-still": still ? "" : void 0,
        className: className ? `pxi pxi-ai-subtitles ${className}` : "pxi pxi-ai-subtitles",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 8A4.5 4.5 0 0 1 6.75 3.5L17.25 3.5A4.5 4.5 0 0 1 21.75 8L21.75 16A4.5 4.5 0 0 1 17.25 20.5L6.75 20.5A4.5 4.5 0 0 1 2.25 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 5.55Q12.64 8.11 15.2 8.75Q12.64 9.39 12 11.95Q11.36 9.39 8.8 8.75Q11.36 8.11 12 5.55Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M6.25 16.25H9.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M12.25 16.25H17.75" })
        ]
      }
    )
  ] });
});
export {
  IconAiSubtitles
};

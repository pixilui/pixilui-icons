/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-sticker{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-sticker *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-sticker .c{animation:pxi-ai-sticker-c 1s}@keyframes pxi-ai-sticker-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.2)}34%{transform:scale(1.2);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.04)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-sticker .t{animation:pxi-ai-sticker-t 1s}@keyframes pxi-ai-sticker-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-1.4px) rotate(-9deg) scale(1.02)}34%{transform:translateY(-1.4px) rotate(-9deg) scale(1.02);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(.4px) rotate(1deg) scale(1.04,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-sticker .s{animation:pxi-ai-sticker-s 1s}@keyframes pxi-ai-sticker-s{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(90deg) scale(1.18)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-sticker .c{transform-box:view-box;transform-origin:21px 21px}.pxi-ai-sticker .s{transform-box:view-box;transform-origin:9.9px 9.6px}.pxi-ai-sticker .t{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiSticker = forwardRef(function IconAiSticker2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-sticker", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-ai-sticker ${className}` : "pxi pxi-ai-sticker",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M13 21H8A5 5 0 0 1 3 16V8A5 5 0 0 1 8 3H16A5 5 0 0 1 21 8V13" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M21 13C21 14 20.6 14.7 19.9 15.4L15.4 19.9C14.7 20.6 14 21 13 21V17A4 4 0 0 1 17 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M9.9 6Q10.62 8.88 13.5 9.6Q10.62 10.32 9.9 13.2Q9.18 10.32 6.3 9.6Q9.18 8.88 9.9 6Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAiSticker
};

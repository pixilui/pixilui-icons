/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stamp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stamp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stamp .s{animation:pxi-stamp-s .95s}@keyframes pxi-stamp-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-5.5px) rotate(-16deg)}32%{transform:translateY(-5.5px) rotate(-16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(2px) rotate(0deg) scale(1.08,.82)}54%{transform:translateY(2px) scale(1.08,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-1px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stamp .l{animation:pxi-stamp-l .95s}@keyframes pxi-stamp-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0,1)}45%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.18,1)}84%{transform:none}}}.pxi-stamp .s{transform-box:view-box;transform-origin:12px 17.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStamp = forwardRef(function IconStamp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stamp", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stamp ${className}` : "pxi pxi-stamp",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M10 13.5L9.2 8.1A3.6 3.6 0 1 1 14.8 8.1L14 13.5" }),
            /* @__PURE__ */ jsx("path", { d: "M3.5 15.2A1.7 1.7 0 0 1 5.2 13.5L18.8 13.5A1.7 1.7 0 0 1 20.5 15.2L20.5 16.05A1.7 1.7 0 0 1 18.8 17.75L5.2 17.75A1.7 1.7 0 0 1 3.5 16.05Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5 21.25H19" })
        ]
      }
    )
  ] });
});
export {
  IconStamp
};

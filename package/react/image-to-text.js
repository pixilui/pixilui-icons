/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-image-to-text{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-image-to-text *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-to-text .q{animation:pxi-image-to-text-q .95s}@keyframes pxi-image-to-text-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1,.1)}26%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,1.08)}72%{transform:scale(1,.99)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-to-text .l{animation:pxi-image-to-text-l .56s calc(var(--i)*90ms)}@keyframes pxi-image-to-text-l{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{stroke-dashoffset:-1;opacity:1}26.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}88%{stroke-dashoffset:0;opacity:1}}}.pxi-image-to-text [pathLength]{stroke-dasharray:1}.pxi-image-to-text .q{transform-box:view-box;transform-origin:8px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconImageToText = forwardRef(function IconImageToText2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-image-to-text", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-image-to-text ${className}` : "pxi pxi-image-to-text",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "q", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 6.25A3.25 3.25 0 0 1 5.75 3L10.25 3A3.25 3.25 0 0 1 13.5 6.25L13.5 10.75A3.25 3.25 0 0 1 10.25 14L5.75 14A3.25 3.25 0 0 1 2.5 10.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3 12.2L5.86 9.75A0.9 0.9 0 0 1 7.09 9.8L10.8 13.6" }),
            /* @__PURE__ */ jsx("path", { d: "M9.6 6.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.9 6.6L9.91 6.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M17.5 5.5H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M17.5 10.25H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M3 17.75H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "3" }, d: "M3 21.5H14" })
        ]
      }
    )
  ] });
});
export {
  IconImageToText
};

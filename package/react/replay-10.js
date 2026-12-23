/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-replay-10{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-replay-10 *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-replay-10 .a{animation:pxi-replay-10-a .95s}@keyframes pxi-replay-10-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-384deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(-355deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-replay-10 .n{animation:pxi-replay-10-n .64s calc(var(--i)*70ms)}@keyframes pxi-replay-10-n{0%,10%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(-2px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(.4px)}100%{transform:translateX(0) scale(1)}}}.pxi-replay-10 .a{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReplay10 = forwardRef(function IconReplay102({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-replay-10", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-replay-10 ${className}` : "pxi pxi-replay-10",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.2 4.95A9.25 9.25 0 1 1 3.2 9.2" }),
            /* @__PURE__ */ jsx("path", { d: "M6.75 1.4L6.14 4.42A0.7 0.7 0 0 0 6.68 5.24L9.75 5.9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M9 10.6L10.5 9.4V15.1" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M13 11A1.55 1.55 0 0 1 16.1 11V13.5A1.55 1.55 0 0 1 13 13.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconReplay10
};

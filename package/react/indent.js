/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-indent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-indent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-indent .c{animation:pxi-indent-c .75s}@keyframes pxi-indent-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-indent .l{animation:pxi-indent-l .75s}@keyframes pxi-indent-l{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.74,1)}62%{transform:scale(.74,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.03,1)}}}.pxi-indent .l{transform-box:view-box;transform-origin:21px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIndent = forwardRef(function IconIndent2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-indent", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-indent ${className}` : "pxi pxi-indent",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 4.5H21M3 19.5H21" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M11.5 9.5H21M11.5 14.5H21" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.25 9L6.04 11.39A0.8 0.8 0 0 1 6.04 12.61L3.25 15" })
        ]
      }
    )
  ] });
});
export {
  IconIndent
};

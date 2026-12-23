/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-close-square{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-close-square *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-close-square .a{animation:pxi-close-square-a .9s}@keyframes pxi-close-square-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,16%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}17%{opacity:1}30%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-close-square .b{animation:pxi-close-square-b .9s}@keyframes pxi-close-square-b{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}39%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-close-square .r{animation:pxi-close-square-r .9s}@keyframes pxi-close-square-r{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translate(1px,1px) rotate(7deg) scale(.96)}42%{transform:rotate(0deg)}46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-1px,1px) rotate(-7deg) scale(.96)}76%{transform:rotate(1deg)}90%{transform:none}}}.pxi-close-square [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCloseSquare = forwardRef(function IconCloseSquare2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-close-square", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-close-square ${className}` : "pxi pxi-close-square",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M8.75 8.75L15.25 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M15.25 8.75L8.75 15.25" })
        ]
      }
    )
  ] });
});
export {
  IconCloseSquare
};

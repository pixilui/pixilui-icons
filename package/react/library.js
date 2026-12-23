/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-library{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-library *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-library .b{animation:pxi-library-b .9s}@keyframes pxi-library-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-3.4px)}34%{transform:translateY(-3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-library .c{animation:pxi-library-c .9s}@keyframes pxi-library-c{0%,14%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateX(-1.6px) rotate(14deg)}48%{transform:translateX(-1.6px) rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateX(.2px) rotate(-3.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(1.5deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-library .a{animation:pxi-library-a .9s}@keyframes pxi-library-a{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(-.5px)}76%{transform:none}}}.pxi-library .c{transform-box:view-box;transform-origin:20.6px 20.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLibrary = forwardRef(function IconLibrary2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-library", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-library ${className}` : "pxi pxi-library",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4.6A1.6 1.6 0 0 1 4.6 3L6.15 3A1.6 1.6 0 0 1 7.75 4.6L7.75 19.4A1.6 1.6 0 0 1 6.15 21L4.6 21A1.6 1.6 0 0 1 3 19.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.75 8.1A1.6 1.6 0 0 1 9.35 6.5L10.9 6.5A1.6 1.6 0 0 1 12.5 8.1L12.5 19.4A1.6 1.6 0 0 1 10.9 21L9.35 21A1.6 1.6 0 0 1 7.75 19.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M13.58 7.58A1.6 1.6 0 0 1 14.74 5.64L16.01 5.32A1.6 1.6 0 0 1 17.95 6.49L20.98 18.67A1.6 1.6 0 0 1 19.82 20.61L18.55 20.92A1.6 1.6 0 0 1 16.62 19.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconLibrary
};

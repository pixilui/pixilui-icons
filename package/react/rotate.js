/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rotate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rotate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rotate .a{animation:pxi-rotate-a .85s}@keyframes pxi-rotate-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(-3deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rotate .s{animation:pxi-rotate-s .85s}@keyframes pxi-rotate-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(100deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(87deg)}100%{transform:rotate(90deg)}}}.pxi-rotate .a{transform-box:view-box;transform-origin:10.5px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRotate = forwardRef(function IconRotate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rotate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rotate ${className}` : "pxi pxi-rotate",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.25 13.5A3.25 3.25 0 0 1 5.5 10.25L10 10.25A3.25 3.25 0 0 1 13.25 13.5L13.25 18A3.25 3.25 0 0 1 10 21.25L5.5 21.25A3.25 3.25 0 0 1 2.25 18Z" }),
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.5 3H12.75A6.5 6.5 0 0 1 19.25 9.5V13.25" }),
            /* @__PURE__ */ jsx("path", { d: "M16.25 10.75L19.25 13.75L22.25 10.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconRotate
};

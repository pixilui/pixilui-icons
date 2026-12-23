/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-beach{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-beach *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beach .c{animation:pxi-beach-c 1.1s}@keyframes pxi-beach-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.3,1)}26%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.1,1.05)}68%{transform:scale(.98)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beach .u{animation:pxi-beach-u 1.1s}@keyframes pxi-beach-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beach .w{animation:pxi-beach-w 1.1s}@keyframes pxi-beach-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(2px) scale(1,-.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-1.6px) scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-beach .u{transform-box:view-box;transform-origin:15.75px 18.5px}.pxi-beach .c{transform-box:view-box;transform-origin:11.4px 8.7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBeach = forwardRef(function IconBeach2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-beach", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-beach ${className}` : "pxi pxi-beach",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { className: "c", d: "M4 11.5A8.3 8.3 0 0 1 18.5 6L4 11.5M8.8 9.7C8.3 6.6 8.7 4 10 2.7C12 3 13.7 4.9 14.4 7.6" }),
            /* @__PURE__ */ jsx("path", { d: "M11.4 8.7L15.75 18.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M2.5 20.5C4 19 5.6 19 7.25 20.5C8.9 22 10.4 22 12 20.5C13.6 19 15.1 19 16.75 20.5C18.4 22 20 22 21.5 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconBeach
};

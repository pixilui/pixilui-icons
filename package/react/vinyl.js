/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vinyl{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vinyl *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vinyl .d{animation:pxi-vinyl-d 1.1s}@keyframes pxi-vinyl-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-60deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(80deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(372deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vinyl .a{animation:pxi-vinyl-a 1.1s}@keyframes pxi-vinyl-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-34deg)}24%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(-3deg)}62%{transform:none}}}.pxi-vinyl .d{transform-box:view-box;transform-origin:12px 12px}.pxi-vinyl .a{transform-box:view-box;transform-origin:20.75px 2.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVinyl = forwardRef(function IconVinyl2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vinyl", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-vinyl ${className}` : "pxi pxi-vinyl",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M20.6 8.6A9.25 9.25 0 1 1 13.5 2.9" }),
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.4 12a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M6.75 12A5.25 5.25 0 0 1 12 6.75M17.25 12A5.25 5.25 0 0 1 12 17.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M20.75 2.75V5L17 9" })
        ]
      }
    )
  ] });
});
export {
  IconVinyl
};

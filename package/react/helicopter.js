/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-helicopter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-helicopter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-helicopter .r{animation:pxi-helicopter-r 1.1s}@keyframes pxi-helicopter-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}6%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(1.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-helicopter .h{animation:pxi-helicopter-h 1.1s}@keyframes pxi-helicopter-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px) scale(1,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(.6px,-2.2px) rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(-.4px,-1px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateY(.3px)}96%{transform:none}}}.pxi-helicopter .h{transform-box:view-box;transform-origin:14px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHelicopter = forwardRef(function IconHelicopter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-helicopter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-helicopter ${className}` : "pxi pxi-helicopter",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M8 3.5H20" }),
          /* @__PURE__ */ jsx("path", { d: "M14 3.5V7M2.25 7.75V11.25M2.5 9.5L9.5 10.5M9.25 12C9.25 9.2 11.4 7 14.25 7C18.25 7 21.5 10.1 21.5 14A2.5 2.5 0 0 1 19 16.5H14.5A5.25 5.25 0 0 1 9.4 12.6ZM16 7.2V12H21.1" }),
          /* @__PURE__ */ jsx("path", { d: "M12 16.5V19.5M18 16.5V19.5M9.25 20H20.25" })
        ] })
      }
    )
  ] });
});
export {
  IconHelicopter
};

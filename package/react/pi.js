/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pi{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pi *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pi .a{animation:pxi-pi-a 1s}@keyframes pxi-pi-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pi .b{animation:pxi-pi-b 1s}@keyframes pxi-pi-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pi .t{animation:pxi-pi-t 1s}@keyframes pxi-pi-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(-1.6px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(-1.6px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-1px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-pi .t{transform-box:view-box;transform-origin:12px 5.5px}.pxi-pi .a{transform-box:view-box;transform-origin:9.25px 5.5px}.pxi-pi .b{transform-box:view-box;transform-origin:15.75px 5.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPi = forwardRef(function IconPi2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pi", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pi ${className}` : "pxi pxi-pi",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M3.5 8.5C4.2 6.4 5.4 5.5 7.25 5.5H20.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.25 5.5C9.25 11.5 8.6 15.75 6 18.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.75 5.5V15.75C15.75 17.75 16.6 18.75 18 18.75C19 18.75 19.7 18.3 20.25 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconPi
};

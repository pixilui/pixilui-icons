/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tractor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tractor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tractor .b{animation:pxi-tractor-b 1.05s}@keyframes pxi-tractor-b{0%{animation-timing-function:ease-in-out}10%{transform:translateY(-1.8px) rotate(-5deg);animation-timing-function:ease-in-out}20%{transform:translateY(.3px) rotate(1.4deg);animation-timing-function:ease-in-out}30%{transform:translateY(-1.8px) rotate(-5deg);animation-timing-function:ease-in-out}40%{transform:translateY(.3px) rotate(1.4deg);animation-timing-function:ease-in-out}50%{transform:translateY(-1.6px) rotate(-4deg);animation-timing-function:ease-in-out}60%{transform:translateY(.3px) rotate(1deg);animation-timing-function:ease-in-out}72%{transform:translateY(-.4px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tractor .w{animation:pxi-tractor-w 1.05s}@keyframes pxi-tractor-w{0%{animation-timing-function:ease-in-out}10%{transform:scale(1.04,.95);animation-timing-function:ease-in-out}30%{transform:scale(.97,1.03);animation-timing-function:ease-in-out}50%{transform:scale(1.04,.95);animation-timing-function:ease-in-out}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tractor .v{animation:pxi-tractor-v 1.05s}@keyframes pxi-tractor-v{0%{animation-timing-function:ease-in-out}20%{transform:scale(1.12,.88);animation-timing-function:ease-in-out}40%{transform:scale(.94,1.05);animation-timing-function:ease-in-out}60%{transform:scale(1.12,.88);animation-timing-function:ease-in-out}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tractor .s{animation:pxi-tractor-s 1.05s}@keyframes pxi-tractor-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-3px) scale(1.2);opacity:0}25%,28%{transform:translateY(3px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}54%{transform:translateY(-3px) scale(1.2);opacity:0}55%,58%{transform:translateY(3px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}86%{transform:none}}}.pxi-tractor .b{transform-box:view-box;transform-origin:12px 21px}.pxi-tractor .w{transform-box:view-box;transform-origin:16px 21px}.pxi-tractor .v{transform-box:view-box;transform-origin:5.75px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTractor = forwardRef(function IconTractor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tractor", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tractor ${className}` : "pxi pxi-tractor",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 15.25V12.75A2 2 0 0 1 5 10.75H10.25V5A1.5 1.5 0 0 1 11.75 3.5H18A1.5 1.5 0 0 1 19.5 5V10.4" }),
            /* @__PURE__ */ jsx("path", { className: "p", d: "M6 10.75V6.75" }),
            /* @__PURE__ */ jsx("path", { d: "M8.4 18H11" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M11 16a5 5 0 1 1 10 0a5 5 0 1 1 -10 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M15.7 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16 16L16.01 16" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M3.25 18.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M6 3.75V3.76" })
        ]
      }
    )
  ] });
});
export {
  IconTractor
};

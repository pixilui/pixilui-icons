/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cutlery{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cutlery *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cutlery .f{animation:pxi-cutlery-f 1s}@keyframes pxi-cutlery-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px) rotate(-20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(1px) rotate(17deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-2deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cutlery .k{animation:pxi-cutlery-k 1s}@keyframes pxi-cutlery-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1px) rotate(20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(-1px) rotate(-17deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(2deg)}90%{transform:none}}}.pxi-cutlery .f{transform-box:view-box;transform-origin:8px 21.25px}.pxi-cutlery .k{transform-box:view-box;transform-origin:17.75px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCutlery = forwardRef(function IconCutlery2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cutlery", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cutlery ${className}` : "pxi pxi-cutlery",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M5 2.75V7A3 3 0 0 0 11 7V2.75M8 2.75V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M17.75 21.25V2.75C15.4 3.9 14 6.6 14 10.5V14H17.75" })
        ]
      }
    )
  ] });
});
export {
  IconCutlery
};

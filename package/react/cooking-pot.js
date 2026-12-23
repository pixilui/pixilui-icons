/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cooking-pot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cooking-pot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cooking-pot .l{animation:pxi-cooking-pot-l 1.1s}@keyframes pxi-cooking-pot-l{0%{animation-timing-function:ease-in-out}9%{transform:translateY(-3px) rotate(-14deg);animation-timing-function:ease-in-out}18%{transform:translateY(.4px) rotate(2deg);animation-timing-function:ease-in-out}28%{transform:translateY(-3.2px) rotate(13deg);animation-timing-function:ease-in-out}38%{transform:translateY(.4px) rotate(-2deg);animation-timing-function:ease-in-out}48%{transform:translateY(-2.4px) rotate(-10deg);animation-timing-function:ease-in-out}58%{transform:translateY(.3px);animation-timing-function:ease-in-out}68%{transform:translateY(-1.2px) rotate(5deg);animation-timing-function:ease-in-out}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cooking-pot .p{animation:pxi-cooking-pot-p 1.1s}@keyframes pxi-cooking-pot-p{0%{animation-timing-function:ease-in-out}9%{transform:scale(1.02,.96);animation-timing-function:ease-in-out}18%{transform:scale(.99,1.02);animation-timing-function:ease-in-out}28%{transform:scale(1.02,.96);animation-timing-function:ease-in-out}38%{transform:scale(.99,1.02);animation-timing-function:ease-in-out}50%{transform:scale(1.02,.97)}70%{transform:none}}}.pxi-cooking-pot .l{transform-box:view-box;transform-origin:12px 8px}.pxi-cooking-pot .p{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCookingPot = forwardRef(function IconCookingPot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cooking-pot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cooking-pot ${className}` : "pxi pxi-cooking-pot",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M4.25 11H19.75V16.75A4 4 0 0 1 15.75 20.75H8.25A4 4 0 0 1 4.25 16.75ZM4.25 13.5H2.25M19.75 13.5H21.75" }),
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.25 8H18.75M9 8C9 6.2 10.2 5.25 12 5.25C13.8 5.25 15 6.2 15 8" }),
            /* @__PURE__ */ jsx("path", { d: "M12 5.25V3.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconCookingPot
};

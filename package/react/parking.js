/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-parking{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-parking *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-parking .p{animation:pxi-parking-p .95s}@keyframes pxi-parking-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(2px,5px);opacity:0}19%,26%{transform:translate(3px,-7px) rotate(24deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}50%{transform:translate(-.6px,1px) rotate(-5deg) scale(1.08,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.5px) rotate(2deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-parking .f{animation:pxi-parking-f .95s}@keyframes pxi-parking-f{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(.8px) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(.99,1.02)}86%{transform:none}}}.pxi-parking .f{transform-box:view-box;transform-origin:12px 21px}.pxi-parking .p{transform-box:view-box;transform-origin:9.75px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconParking = forwardRef(function IconParking2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-parking", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-parking ${className}` : "pxi pxi-parking",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M9.75 17V7H12.75A3.1 3.1 0 0 1 12.75 13.2H9.75" })
        ]
      }
    )
  ] });
});
export {
  IconParking
};

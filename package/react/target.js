/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-target{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-target *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-target .d{animation:pxi-target-d .95s}@keyframes pxi-target-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(2.6px,-2.6px);opacity:1}24%{transform:translate(7px,-7px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}40%{transform:translate(-.7px,.7px);animation-timing-function:ease-in-out}46%{transform:rotate(7deg);animation-timing-function:ease-in-out}52%{transform:rotate(-6deg);animation-timing-function:ease-in-out}58%{transform:rotate(4deg);animation-timing-function:ease-in-out}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-target .b{animation:pxi-target-b .95s}@keyframes pxi-target-b{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.12)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-target .a{animation:pxi-target-a .95s}@keyframes pxi-target-a{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.06)}86%{transform:none}}}.pxi-target .d{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTarget = forwardRef(function IconTarget2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-target", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-target ${className}` : "pxi pxi-target",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M20.6 8.6A9.25 9.25 0 1 1 15.4 3.4" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.8 10.3A5.1 5.1 0 1 1 13.7 7.2" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M12 12L18 6M18 6V3.2L20.6 1.9L20.9 3.4M18 6H20.8L22.1 3.4L20.6 3.1" })
        ]
      }
    )
  ] });
});
export {
  IconTarget
};

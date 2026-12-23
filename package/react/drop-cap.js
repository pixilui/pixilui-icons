/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-drop-cap{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-drop-cap *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drop-cap .a{animation:pxi-drop-cap-a .95s}@keyframes pxi-drop-cap-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.2px) scale(1.1,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-3px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1px) scale(1.14,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.7px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drop-cap .r{animation:pxi-drop-cap-r .95s}@keyframes pxi-drop-cap-r{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(2px)}78%{transform:translateX(-.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drop-cap .s{animation:pxi-drop-cap-s .95s}@keyframes pxi-drop-cap-s{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.4px)}90%{transform:none}}}.pxi-drop-cap .a{transform-box:view-box;transform-origin:7.1px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDropCap = forwardRef(function IconDropCap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-drop-cap", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-drop-cap ${className}` : "pxi pxi-drop-cap",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 13.5L7.1 3.5L11.2 13.5M4.4 10.25H9.8" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M15 4H21M15 8.75H21" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15 13.5H21M3 18.25H21" })
        ]
      }
    )
  ] });
});
export {
  IconDropCap
};

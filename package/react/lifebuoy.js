/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-lifebuoy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lifebuoy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lifebuoy .l{animation:pxi-lifebuoy-l 1s}@keyframes pxi-lifebuoy-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) rotate(-12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(-1.8px) rotate(64deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(1.4px) rotate(94deg) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-.8px) rotate(86deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(.3px) rotate(91deg)}100%{transform:rotate(90deg)}}}.pxi-lifebuoy .l{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLifebuoy = forwardRef(function IconLifebuoy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-lifebuoy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-lifebuoy ${className}` : "pxi pxi-lifebuoy",
        children: /* @__PURE__ */ jsx("path", { className: "l", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0ZM8.25 12a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0ZM14.65 9.35L18.54 5.46M14.65 14.65L18.54 18.54M9.35 14.65L5.46 18.54M9.35 9.35L5.46 5.46" })
      }
    )
  ] });
});
export {
  IconLifebuoy
};

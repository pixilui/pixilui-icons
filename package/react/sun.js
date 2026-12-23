/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sun{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sun *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sun .r{animation:pxi-sun-r .9s}@keyframes pxi-sun-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(-14deg) scale(.62)}34%{transform:rotate(-14deg) scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(52deg) scale(1.08)}84%{transform:rotate(44deg) scale(.99)}100%{transform:rotate(45deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sun .c{animation:pxi-sun-c .9s}@keyframes pxi-sun-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.82)}34%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.12)}78%{transform:none}}}.pxi-sun .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSun = forwardRef(function IconSun2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sun", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sun ${className}` : "pxi pxi-sun",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.75 12a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M12 4.5L12 2.25M17.3 6.7L18.89 5.11M19.5 12L21.75 12M17.3 17.3L18.89 18.89M12 19.5L12 21.75M6.7 17.3L5.11 18.89M4.5 12L2.25 12M6.7 6.7L5.11 5.11" })
        ]
      }
    )
  ] });
});
export {
  IconSun
};

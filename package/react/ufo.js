/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ufo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ufo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ufo .u{animation:pxi-ufo-u 1.15s}@keyframes pxi-ufo-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-1.6px,-1px) rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(1.4px,-1px) rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-1.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.2px) rotate(1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ufo .b{animation:pxi-ufo-b 1.15s}@keyframes pxi-ufo-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.2,0);opacity:0}44%{transform:scale(.2,0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}64%{transform:scale(1.2,1.25);animation-timing-function:ease-in-out}72%{transform:scale(.85,.9);animation-timing-function:ease-in-out}80%{transform:scale(1.08)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ufo .l{animation:pxi-ufo-l 1.15s}@keyframes pxi-ufo-l{0%{animation-timing-function:steps(1)}14%{transform:translateX(-1.4px);animation-timing-function:steps(1)}28%{transform:translateX(1.4px);animation-timing-function:steps(1)}42%{transform:translateX(-1.4px);animation-timing-function:steps(1)}56%{transform:translateX(1.4px);animation-timing-function:steps(1)}70%{transform:none}}}.pxi-ufo .u{transform-box:view-box;transform-origin:12px 11px}.pxi-ufo .b{transform-box:view-box;transform-origin:12px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUfo = forwardRef(function IconUfo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ufo", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ufo ${className}` : "pxi pxi-ufo",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 8.5A4.25 4.25 0 0 1 16.25 8.5" }),
            /* @__PURE__ */ jsx("path", { d: "M2.75 11A9.25 3.5 0 1 1 21.25 11A9.25 3.5 0 1 1 2.75 11Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M6.95 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.25 11L7.26 11M11.7 11.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 11.75L12.01 11.75M16.45 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.75 11L16.76 11" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.5 17L6.75 21M15.5 17L17.25 21M12 17.25V19" })
        ]
      }
    )
  ] });
});
export {
  IconUfo
};

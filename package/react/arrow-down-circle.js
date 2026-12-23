/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-down-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-down-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-down-circle .a{animation:pxi-arrow-down-circle-a .85s}@keyframes pxi-arrow-down-circle-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-0px,-2.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translate(0,9px) scale(.7);opacity:0}39%{transform:translate(0,-9px) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}66%{transform:translate(0,1.8px) scale(1.06)}84%{transform:translate(-0px,-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-down-circle .r{animation:pxi-arrow-down-circle-r .85s}@keyframes pxi-arrow-down-circle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-0px,-0.8px) scale(.96);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(0,2px) scale(1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-0px,-0.8px)}66%{transform:translate(0,0.8px)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowDownCircle = forwardRef(function IconArrowDownCircle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-down-circle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-down-circle ${className}` : "pxi pxi-arrow-down-circle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 7.75L12 16M15.5 12.75L12.64 15.61A0.9 0.9 0 0 1 11.36 15.61L8.5 12.75" })
        ]
      }
    )
  ] });
});
export {
  IconArrowDownCircle
};

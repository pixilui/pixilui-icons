/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-accordion{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-accordion *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accordion .a{animation:pxi-accordion-a .95s}@keyframes pxi-accordion-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.44)}38%{transform:scale(1,.44);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1,1.07)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accordion .b{animation:pxi-accordion-b .95s}@keyframes pxi-accordion-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-6.4px)}38%{transform:translateY(-6.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.6px) scale(1,.9)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accordion .c{animation:pxi-accordion-c .95s}@keyframes pxi-accordion-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-1px) rotate(180deg)}38%{transform:translateY(-1px) rotate(180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-10deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accordion .t{animation:pxi-accordion-t .95s}@keyframes pxi-accordion-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-1.6px) scale(1,.05);opacity:0}42%{transform:translateY(-1.6px) scale(1,.05);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}68%{transform:scale(1.05)}84%{transform:none}}}.pxi-accordion .a{transform-box:view-box;transform-origin:12px 2.5px}.pxi-accordion .t{transform-box:view-box;transform-origin:6.5px 6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAccordion = forwardRef(function IconAccordion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-accordion", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-accordion ${className}` : "pxi pxi-accordion",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 5.5A3 3 0 0 1 5.75 2.5L18.25 2.5A3 3 0 0 1 21.25 5.5L21.25 11A3 3 0 0 1 18.25 14L5.75 14A3 3 0 0 1 2.75 11Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6.5 6.25H13M6.5 10.25H11" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.75 7L16.97 5.78A0.4 0.4 0 0 1 17.53 5.78L18.75 7" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 18.9A2.4 2.4 0 0 1 5.15 16.5L18.85 16.5A2.4 2.4 0 0 1 21.25 18.9L21.25 19.1A2.4 2.4 0 0 1 18.85 21.5L5.15 21.5A2.4 2.4 0 0 1 2.75 19.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconAccordion
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card .c{animation:pxi-card-c 1.05s}@keyframes pxi-card-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card .o{animation:pxi-card-o 1.05s}@keyframes pxi-card-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card .t{animation:pxi-card-t 1.05s}@keyframes pxi-card-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.5,1)}34%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.12,1)}80%{transform:none}}}.pxi-card .c{transform-box:view-box;transform-origin:12px 21.75px}.pxi-card .t{transform-box:view-box;transform-origin:7.75px 17.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCard = forwardRef(function IconCard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-card", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-card ${className}` : "pxi pxi-card",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 6.75A4.5 4.5 0 0 1 8 2.25L16 2.25A4.5 4.5 0 0 1 20.5 6.75L20.5 17.25A4.5 4.5 0 0 1 16 21.75L8 21.75A4.5 4.5 0 0 1 3.5 17.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3.5 12.75H20.5" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M10 7.5a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M7.75 17.25H13.5" })
        ] })
      }
    )
  ] });
});
export {
  IconCard
};

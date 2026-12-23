/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stat-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stat-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stat-card .l{animation:pxi-stat-card-l 1.1s}@keyframes pxi-stat-card-l{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stat-card .d{animation:pxi-stat-card-d 1.1s}@keyframes pxi-stat-card-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}58%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.9)}92%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stat-card .n{animation:pxi-stat-card-n 1.1s}@keyframes pxi-stat-card-n{0%,24%{transform:none;animation-timing-function:steps(1)}32%{transform:scale(.5,1);animation-timing-function:steps(1)}42%{transform:scale(.8,1);animation-timing-function:steps(1)}52%{transform:scale(1.2,1);animation-timing-function:steps(1)}62%{transform:scale(1.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stat-card .f{animation:pxi-stat-card-f 1.1s}@keyframes pxi-stat-card-f{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.9px) scale(1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-stat-card [pathLength]{stroke-dasharray:1}.pxi-stat-card .n{transform-box:view-box;transform-origin:6.25px 7.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStatCard = forwardRef(function IconStatCard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stat-card", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stat-card ${className}` : "pxi pxi-stat-card",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 7.75A4.75 4.75 0 0 1 7 3L17 3A4.75 4.75 0 0 1 21.75 7.75L21.75 16.25A4.75 4.75 0 0 1 17 21L7 21A4.75 4.75 0 0 1 2.25 16.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M6.25 7.5H9.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6.25 16.5L9.54 13.21A0.8 0.8 0 0 1 10.55 13.11L12.41 14.36A0.8 0.8 0 0 0 13.46 14.22L17.75 9.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17.25 9.25a0.5 0.5 0 1 1 1 0a0.5 0.5 0 1 1 -1 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconStatCard
};

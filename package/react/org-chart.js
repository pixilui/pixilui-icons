/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-org-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-org-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-org-chart .t{animation:pxi-org-chart-t .95s}@keyframes pxi-org-chart-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px);opacity:0}17%,20%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{opacity:1}40%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-org-chart .l{animation:pxi-org-chart-l .95s}@keyframes pxi-org-chart-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.1,.2);opacity:0}34%{transform:scale(.1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}60%{transform:scale(1.05)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-org-chart .n{animation:pxi-org-chart-n .64s calc(var(--i)*90ms)}@keyframes pxi-org-chart-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}58%{transform:translateY(-5px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(.5px) scale(1.25)}100%{transform:translateY(0) scale(1)}}}.pxi-org-chart .l{transform-box:view-box;transform-origin:12px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOrgChart = forwardRef(function IconOrgChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-org-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-org-chart ${className}` : "pxi pxi-org-chart",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.9 4.4a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8 11.25C8 9.4 9.6 8.4 12 8.4C14.4 8.4 16 9.4 16 11.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 11.6V13.5M5 16V15.9A2.4 2.4 0 0 1 7.4 13.5H16.6A2.4 2.4 0 0 1 19 15.9V16" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M2.6 17.6A1.6 1.6 0 0 1 4.2 16L5.8 16A1.6 1.6 0 0 1 7.4 17.6L7.4 19.2A1.6 1.6 0 0 1 5.8 20.8L4.2 20.8A1.6 1.6 0 0 1 2.6 19.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M16.6 17.6A1.6 1.6 0 0 1 18.2 16L19.8 16A1.6 1.6 0 0 1 21.4 17.6L21.4 19.2A1.6 1.6 0 0 1 19.8 20.8L18.2 20.8A1.6 1.6 0 0 1 16.6 19.2Z" })
        ]
      }
    )
  ] });
});
export {
  IconOrgChart
};

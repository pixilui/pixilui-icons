/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-jira{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-jira *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-jira .s{animation:pxi-brand-jira-s .6s calc(var(--i)*110ms)}@keyframes pxi-brand-jira-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(-.9px,.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(1.4px,-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:none}}}.pxi-brand-jira path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-jira path{fill:#0052CC}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandJira = forwardRef(function IconBrandJira2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-jira", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-jira ${className}` : "pxi pxi-brand-jira",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M11.64 11.59H2A4.35 4.35 0 0 0 6.36 15.94H8.14V17.65A4.35 4.35 0 0 0 12.48 22V12.43A.84 .84 0 0 0 11.64 11.59Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M16.41 6.8H6.78A4.35 4.35 0 0 0 11.13 11.14H12.9V12.86A4.35 4.35 0 0 0 17.25 17.2V7.63A.83 .83 0 0 0 16.41 6.8" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M21.18 2H11.55A4.35 4.35 0 0 0 15.89 6.35H17.67V8.06A4.35 4.35 0 0 0 22 12.4V2.84A.83 .83 0 0 0 21.18 2" })
        ]
      }
    )
  ] });
});
export {
  IconBrandJira
};

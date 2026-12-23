/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-slack{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-slack *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-slack .g{animation:pxi-brand-slack-g 1.25s}@keyframes pxi-brand-slack-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(370deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-slack .d{animation:pxi-brand-slack-d 1.25s}@keyframes pxi-brand-slack-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.5)}52%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.12)}92%{transform:none}}}.pxi-brand-slack .g{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-slack path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-slack path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSlack = forwardRef(function IconBrandSlack2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-slack", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-slack ${className}` : "pxi pxi-brand-slack",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--c": "#E01E5A" }, d: "M6.2 14.64A2.11 2.11 0 0 1 4.1 16.74A2.11 2.11 0 0 1 2 14.64A2.11 2.11 0 0 1 4.1 12.54H6.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#E01E5A" }, d: "M7.26 14.64A2.11 2.11 0 0 1 9.36 12.54A2.11 2.11 0 0 1 11.46 14.64V19.9A2.11 2.11 0 0 1 9.36 22A2.11 2.11 0 0 1 7.26 19.9Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--c": "#36C5F0" }, d: "M9.36 6.2A2.11 2.11 0 0 1 7.26 4.1A2.11 2.11 0 0 1 9.36 2A2.11 2.11 0 0 1 11.46 4.1V6.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#36C5F0" }, d: "M9.36 7.26A2.11 2.11 0 0 1 11.46 9.36A2.11 2.11 0 0 1 9.36 11.46H4.1A2.11 2.11 0 0 1 2 9.36A2.11 2.11 0 0 1 4.1 7.26Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--c": "#2EB67D" }, d: "M17.8 9.36A2.11 2.11 0 0 1 19.9 7.26A2.11 2.11 0 0 1 22 9.36A2.11 2.11 0 0 1 19.9 11.46H17.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#2EB67D" }, d: "M16.74 9.36A2.11 2.11 0 0 1 14.64 11.46A2.11 2.11 0 0 1 12.54 9.36V4.1A2.11 2.11 0 0 1 14.64 2A2.11 2.11 0 0 1 16.74 4.1Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--c": "#ECB22E" }, d: "M14.64 17.8A2.11 2.11 0 0 1 16.74 19.9A2.11 2.11 0 0 1 14.64 22A2.11 2.11 0 0 1 12.54 19.9V17.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#ECB22E" }, d: "M14.64 16.74A2.11 2.11 0 0 1 12.54 14.64A2.1 2.1 0 0 1 14.64 12.54H19.9A2.11 2.11 0 0 1 22 14.64A2.11 2.11 0 0 1 19.9 16.74Z" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandSlack
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sankey{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sankey *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sankey .l{animation:pxi-sankey-l .72s calc(var(--i)*90ms)}@keyframes pxi-sankey-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sankey .s{animation:pxi-sankey-s .95s}@keyframes pxi-sankey-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1,.6)}22%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1,1.1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sankey .n{animation:pxi-sankey-n .64s calc(var(--i)*110ms)}@keyframes pxi-sankey-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}58%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.4)}100%{transform:scale(1)}}}.pxi-sankey [pathLength]{stroke-dasharray:1}.pxi-sankey .s{transform-box:view-box;transform-origin:3.6px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSankey = forwardRef(function IconSankey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sankey", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sankey ${className}` : "pxi pxi-sankey",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M3.6 6.75V17.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M6.75 12H9C13 12 11 6 16 6" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M9 12C13 12 11 18 16 18" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M16.5 6a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M16.5 18a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconSankey
};

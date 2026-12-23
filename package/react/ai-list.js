/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-list .l{animation:pxi-ai-list-l .62s calc(var(--i)*110ms)}@keyframes pxi-ai-list-l{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{stroke-dashoffset:-1;opacity:1}26.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-list .s{animation:pxi-ai-list-s .95s}@keyframes pxi-ai-list-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-.8px) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(7px) rotate(90deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(14px) rotate(180deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(-.8px) rotate(360deg) scale(1.1)}100%{transform:rotate(360deg)}}}.pxi-ai-list [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiList = forwardRef(function IconAiList2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-list", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-list ${className}` : "pxi pxi-ai-list",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M10.5 5H21" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M3 12H21" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M3 19H15" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M5.4 1.4Q6.26 4.14 9 5Q6.26 5.86 5.4 8.6Q4.54 5.86 1.8 5Q4.54 4.14 5.4 1.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiList
};

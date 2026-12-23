/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cry{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cry *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cry .t{animation:pxi-cry-t .9s calc(var(--i)*110ms)}@keyframes pxi-cry-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(6px) scale(1,1.4);opacity:0}35%{transform:translateY(-2px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}76%{transform:translateY(1px) scale(1,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cry .f{animation:pxi-cry-f 1.05s}@keyframes pxi-cry-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(1px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(-.8px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(1px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-.6px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cry .m{animation:pxi-cry-m 1.05s}@keyframes pxi-cry-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.2,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.85,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(1.2,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cry .e{animation:pxi-cry-e 1.05s}@keyframes pxi-cry-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(.7px)}56%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-cry .f{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCry = forwardRef(function IconCry2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cry", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cry ${className}` : "pxi pxi-cry",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M7.5 9.5H10M14 9.5H16.5" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M9 16.5A4 4 0 0 1 15 16.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M8.75 12.25L8.75 14" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M15.25 12.25L15.25 14" })
        ]
      }
    )
  ] });
});
export {
  IconCry
};

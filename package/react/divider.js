/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-divider{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-divider *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divider .l{animation:pxi-divider-l .9s}@keyframes pxi-divider-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}48%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divider .a{animation:pxi-divider-a .9s}@keyframes pxi-divider-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(4.2px)}34%{transform:translateY(4.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.8px) rotate(-3deg)}74%{transform:translateY(.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divider .b{animation:pxi-divider-b .9s}@keyframes pxi-divider-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-4.2px)}34%{transform:translateY(-4.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1.8px) rotate(-3deg)}74%{transform:translateY(-.3px)}88%{transform:none}}}.pxi-divider [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDivider = forwardRef(function IconDivider2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-divider", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-divider ${className}` : "pxi pxi-divider",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4 4.55A1.8 1.8 0 0 1 5.8 2.75L18.2 2.75A1.8 1.8 0 0 1 20 4.55L20 5.95A1.8 1.8 0 0 1 18.2 7.75L5.8 7.75A1.8 1.8 0 0 1 4 5.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M2.5 12H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4 18.05A1.8 1.8 0 0 1 5.8 16.25L18.2 16.25A1.8 1.8 0 0 1 20 18.05L20 19.45A1.8 1.8 0 0 1 18.2 21.25L5.8 21.25A1.8 1.8 0 0 1 4 19.45Z" })
        ]
      }
    )
  ] });
});
export {
  IconDivider
};

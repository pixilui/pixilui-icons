/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-regex{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-regex *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-regex .d{animation:pxi-regex-d .85s}@keyframes pxi-regex-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1.2,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(2.6px,-3.4px) scale(.95,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(1.2,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-regex .s{animation:pxi-regex-s .85s}@keyframes pxi-regex-s{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translate(-.5px,.5px) rotate(-15deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(.5px,-.5px) rotate(250deg)}100%{transform:rotate(240deg)}}}.pxi-regex .d{transform-box:view-box;transform-origin:6.25px 19.15px}.pxi-regex .s{transform-box:view-box;transform-origin:15px 9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRegex = forwardRef(function IconRegex2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-regex", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-regex ${className}` : "pxi pxi-regex",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M4.85 17.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0ZM5.95 17.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 17.75L6.26 17.75" }),
          /* @__PURE__ */ jsx("g", { className: "s", children: /* @__PURE__ */ jsx("path", { d: "M15 2.75L15 15.25M20.41 5.87L9.59 12.12M20.41 12.12L9.59 5.88" }) })
        ]
      }
    )
  ] });
});
export {
  IconRegex
};

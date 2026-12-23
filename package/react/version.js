/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-version{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-version *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-version .n{animation:pxi-version-n 1s}@keyframes pxi-version-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-6px) scale(1,.3);opacity:0}35%{transform:translateY(6px) scale(1,.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateY(-.9px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-version .v{animation:pxi-version-v 1s}@keyframes pxi-version-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-version .l{animation:pxi-version-l 1s}@keyframes pxi-version-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.04,1)}80%{transform:none}}}.pxi-version .v{transform-box:view-box;transform-origin:7.5px 17.5px}.pxi-version .l{transform-box:view-box;transform-origin:3.5px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVersion = forwardRef(function IconVersion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-version", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-version ${className}` : "pxi pxi-version",
        children: [
          /* @__PURE__ */ jsx("path", { className: "v", d: "M3.5 8.25L6.77 15.8A0.8 0.8 0 0 0 8.23 15.8L11.5 8.25" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M14.75 7.6L17.19 5.65A0.5 0.5 0 0 1 18 6.04L18 17.5M15 17.5H21" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3.5 21.5H21" })
        ]
      }
    )
  ] });
});
export {
  IconVersion
};

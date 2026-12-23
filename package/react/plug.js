/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-plug{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-plug *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plug .p{animation:pxi-plug-p .95s}@keyframes pxi-plug-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-2.4px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1px)}70%{transform:translateY(-.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plug .s{animation:pxi-plug-s .95s}@keyframes pxi-plug-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.1);opacity:0}34%{transform:scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}52%{transform:scale(1.35)}66%{transform:scale(.7)}82%{transform:none}}}.pxi-plug .s{transform-box:view-box;transform-origin:12px 8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlug = forwardRef(function IconPlug2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-plug", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-plug ${className}` : "pxi pxi-plug",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M7 8.5H17V11.5A5 5 0 0 1 7 11.5ZM12 16.5V21.25" }),
            /* @__PURE__ */ jsx("path", { d: "M9.25 8.5V4.25M14.75 8.5V4.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M3.25 5.5L4.75 6.75M20.75 5.5L19.25 6.75" })
        ]
      }
    )
  ] });
});
export {
  IconPlug
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-not-equal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-not-equal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-not-equal .s{animation:pxi-not-equal-s .9s}@keyframes pxi-not-equal-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}25%{opacity:1}42%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-not-equal .a{animation:pxi-not-equal-a .9s}@keyframes pxi-not-equal-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateY(3px)}34%{transform:translateY(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.8px) rotate(-6deg)}72%{transform:translateY(.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-not-equal .b{animation:pxi-not-equal-b .9s}@keyframes pxi-not-equal-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateY(-3px)}34%{transform:translateY(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1.8px) rotate(-6deg)}72%{transform:translateY(-.3px)}88%{transform:none}}}.pxi-not-equal [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNotEqual = forwardRef(function IconNotEqual2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-not-equal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-not-equal ${className}` : "pxi pxi-not-equal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.5 9H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.5 15H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M16.5 4L7.5 20" })
        ]
      }
    )
  ] });
});
export {
  IconNotEqual
};

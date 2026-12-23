/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-escape-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-escape-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-escape-key .a{animation:pxi-escape-key-a .9s}@keyframes pxi-escape-key-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(3.6px,3.6px) scale(.9);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translate(-8px,-8px);opacity:0}39%{transform:translate(7px,7px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translate(-1.6px,-1.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-escape-key .r{animation:pxi-escape-key-r .9s}@keyframes pxi-escape-key-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(12deg) scale(.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:rotate(-10deg) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(4deg) scale(.99)}82%{transform:none}}}.pxi-escape-key .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEscapeKey = forwardRef(function IconEscapeKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-escape-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-escape-key ${className}` : "pxi pxi-escape-key",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M11 2.8A9.25 9.25 0 1 1 2.8 11" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 12L3.4 3.4M3 7.25L3 3.8A0.8 0.8 0 0 1 3.8 3L7.25 3" })
        ]
      }
    )
  ] });
});
export {
  IconEscapeKey
};

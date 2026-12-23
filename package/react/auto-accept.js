/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-auto-accept{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-auto-accept *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-accept .a{animation:pxi-auto-accept-a .9s}@keyframes pxi-auto-accept-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.4px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-accept .b{animation:pxi-auto-accept-b .9s}@keyframes pxi-auto-accept-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.4px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-accept .k{animation:pxi-auto-accept-k .9s}@keyframes pxi-auto-accept-k{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}}.pxi-auto-accept [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutoAccept = forwardRef(function IconAutoAccept2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-auto-accept", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-auto-accept ${className}` : "pxi pxi-auto-accept",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.8 6.8L7.36 11.36A0.9 0.9 0 0 1 7.36 12.64L2.8 17.2" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.3 6.8L12.86 11.36A0.9 0.9 0 0 1 12.86 12.64L8.3 17.2" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M15.72 12.16L17.49 13.86A0.4 0.4 0 0 0 18.07 13.83L21.48 9.68" })
        ]
      }
    )
  ] });
});
export {
  IconAutoAccept
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-long-context{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-long-context *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-long-context .p{animation:pxi-long-context-p 1.05s}@keyframes pxi-long-context-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.03,.62)}32%{transform:scale(1.03,.62);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.98,1.05)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-long-context .l{animation:pxi-long-context-l 1.05s}@keyframes pxi-long-context-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1,.6)}32%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.06)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-long-context .r{animation:pxi-long-context-r 1.05s}@keyframes pxi-long-context-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1,.5)}32%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.05)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-long-context .u{animation:pxi-long-context-u 1.05s}@keyframes pxi-long-context-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(3.6px)}32%{transform:translateY(3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-long-context .d{animation:pxi-long-context-d 1.05s}@keyframes pxi-long-context-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-3.6px)}32%{transform:translateY(-3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(.6px)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLongContext = forwardRef(function IconLongContext2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-long-context", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-long-context ${className}` : "pxi pxi-long-context",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M4.75 5.5V18.5" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M2.25 5.25L4.11 3.39A0.9 0.9 0 0 1 5.39 3.39L7.25 5.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M2.25 18.75L4.11 20.61A0.9 0.9 0 0 0 5.39 20.61L7.25 18.75" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M10 5.75A3.5 3.5 0 0 1 13.5 2.25L18.25 2.25A3.5 3.5 0 0 1 21.75 5.75L21.75 18.25A3.5 3.5 0 0 1 18.25 21.75L13.5 21.75A3.5 3.5 0 0 1 10 18.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13.75 7H18M13.75 12H18M13.75 17H16.25" })
        ]
      }
    )
  ] });
});
export {
  IconLongContext
};

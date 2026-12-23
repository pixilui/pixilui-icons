/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chunking{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chunking *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chunking .a{animation:pxi-chunking-a 1s}@keyframes pxi-chunking-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(2.3px,1.5px)}38%{transform:translate(2.3px,1.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translate(2.3px,2px) scale(1,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(-.8px,-.8px) rotate(-3deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chunking .b{animation:pxi-chunking-b 1s}@keyframes pxi-chunking-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-2.3px,-1.5px)}38%{transform:translate(-2.3px,-1.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translate(-2.3px,-2px) scale(1,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(.8px,.8px) rotate(3deg)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChunking = forwardRef(function IconChunking2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chunking", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chunking ${className}` : "pxi pxi-chunking",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 10.5V6.25A3.75 3.75 0 0 1 6.5 2.5H11.7A2 2 0 0 1 13.1 3.1L16 6A2 2 0 0 1 16.6 7.4V10.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M6.5 7H10" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.4 13.75H21.25V17.75A3.75 3.75 0 0 1 17.5 21.5H11.15A3.75 3.75 0 0 1 7.4 17.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11.25 17.5H15.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconChunking
};

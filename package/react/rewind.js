/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rewind{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rewind *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rewind .a{animation:pxi-rewind-a .75s}@keyframes pxi-rewind-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(0.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-10.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateX(-9.6px)}100%{transform:translateX(-9.75px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rewind .b{animation:pxi-rewind-b .75s}@keyframes pxi-rewind-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(0.5px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(-6px);opacity:0}37%{transform:translateX(15px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}72%{transform:translateX(9.2px)}100%{transform:translateX(9.75px);opacity:1}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRewind = forwardRef(function IconRewind2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rewind", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rewind ${className}` : "pxi pxi-rewind",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M21.75 9.08A1.9 1.9 0 0 0 18.78 7.51L13.98 10.76A1.5 1.5 0 0 0 13.98 13.24L18.78 16.49A1.9 1.9 0 0 0 21.75 14.92Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 9.08A1.9 1.9 0 0 0 9.03 7.51L4.23 10.76A1.5 1.5 0 0 0 4.23 13.24L9.03 16.49A1.9 1.9 0 0 0 12 14.92Z" })
        ]
      }
    )
  ] });
});
export {
  IconRewind
};

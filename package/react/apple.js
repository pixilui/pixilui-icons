/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-apple{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-apple *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-apple .a{animation:pxi-apple-a .95s}@keyframes pxi-apple-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(4px);opacity:0}17%,20%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{opacity:1}40%{transform:translateY(.6px) scale(1.14,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1px) scale(.95,1.07)}72%{transform:scale(1.02,.98)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-apple .l{animation:pxi-apple-l 1.05s}@keyframes pxi-apple-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{opacity:0}24%{transform:translateY(-6px) rotate(30deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}42%{transform:translateY(4px) rotate(50deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1px) rotate(-34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-apple .a{transform-box:view-box;transform-origin:12px 21.25px}.pxi-apple .l{transform-box:view-box;transform-origin:12px 7.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconApple = forwardRef(function IconApple2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-apple", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-apple ${className}` : "pxi pxi-apple",
        children: [
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M12 7.25C10.5 6.2 9 5.75 7.5 5.75C4.75 5.75 3 8.1 3 11.5C3 16.4 5.9 21.25 8.75 21.25C10 21.25 10.8 20.6 12 20.6C13.2 20.6 14 21.25 15.25 21.25C18.1 21.25 21 16.4 21 11.5C21 8.1 19.25 5.75 16.5 5.75C15 5.75 13.5 6.2 12 7.25Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 7.25C12 4.75 13.25 3 15.75 2.25" })
        ]
      }
    )
  ] });
});
export {
  IconApple
};

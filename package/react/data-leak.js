/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-data-leak{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-data-leak *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-data-leak .d{animation:pxi-data-leak-d 1.1s}@keyframes pxi-data-leak-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(1.05);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(7px);opacity:0}31%{transform:translateY(-3px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateY(-1.4px) scale(1.1,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-data-leak .c{animation:pxi-data-leak-c 1.1s}@keyframes pxi-data-leak-c{0%{animation-timing-function:ease-in-out}12%{transform:rotate(-3deg);animation-timing-function:ease-in-out}24%{transform:rotate(3deg);animation-timing-function:ease-in-out}36%{transform:rotate(-1.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.6px) scale(1.02,.96)}80%{transform:none}}}.pxi-data-leak .d{transform-box:view-box;transform-origin:12px 15.9px}.pxi-data-leak .c{transform-box:view-box;transform-origin:12px 15px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDataLeak = forwardRef(function IconDataLeak2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-data-leak", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-data-leak ${className}` : "pxi pxi-data-leak",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 5A8 2.75 0 1 1 20 5A8 2.75 0 1 1 4 5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M4 5V13A8 2.75 0 0 0 9.5 15.6M20 5V13A8 2.75 0 0 1 14.5 15.6" }),
            /* @__PURE__ */ jsx("path", { d: "M4 9A8 2.75 0 0 0 20 9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M12 15.9C12 15.9 9.9 18.3 9.9 19.8A2.1 2.1 0 0 0 14.1 19.8C14.1 18.3 12 15.9 12 15.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconDataLeak
};

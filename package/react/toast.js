/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-toast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-toast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toast .t{animation:pxi-toast-t 1.1s}@keyframes pxi-toast-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(5px) scale(.86);opacity:0}24%{transform:translateY(10px) scale(.86);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}54%{transform:translateY(-1.4px) scale(1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.2px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toast .k{animation:pxi-toast-k 1.1s}@keyframes pxi-toast-k{0%{stroke-dashoffset:0;opacity:1}18%{stroke-dashoffset:0;opacity:0}19%,52%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toast .l{animation:pxi-toast-l 1.1s}@keyframes pxi-toast-l{0%{}18%{transform:scale(.1,1)}40%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.1,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toast .b{animation:pxi-toast-b 1.1s}@keyframes pxi-toast-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-3px) scale(1.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-3px) scale(1.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.5px)}80%{transform:none}}}.pxi-toast [pathLength]{stroke-dasharray:1}.pxi-toast .l{transform-box:view-box;transform-origin:12.25px 11px}.pxi-toast .t{transform-box:view-box;transform-origin:12px 11px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconToast = forwardRef(function IconToast2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-toast", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-toast ${className}` : "pxi pxi-toast",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M2 10.5A4.25 4.25 0 0 1 6.25 6.25L17.75 6.25A4.25 4.25 0 0 1 22 10.5L22 11.5A4.25 4.25 0 0 1 17.75 15.75L6.25 15.75A4.25 4.25 0 0 1 2 11.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M5.02 11.12L6.32 12.37A0.4 0.4 0 0 0 6.9 12.34L9.48 9.2" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M12.25 11H17.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.5 19.5H17.5" })
        ]
      }
    )
  ] });
});
export {
  IconToast
};

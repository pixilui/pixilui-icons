/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-swimming{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-swimming *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .s{animation:pxi-swimming-s 1.1s}@keyframes pxi-swimming-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-2.6px,1.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(1.8px,-1.2px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .a{animation:pxi-swimming-a 1.1s}@keyframes pxi-swimming-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.05,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .w{animation:pxi-swimming-w 1.1s}@keyframes pxi-swimming-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.4px) scale(1,-.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.2px) scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .v{animation:pxi-swimming-v 1.1s}@keyframes pxi-swimming-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateX(8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-swimming .a{transform-box:view-box;transform-origin:10.25px 13.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSwimming = forwardRef(function IconSwimming2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-swimming", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-swimming ${className}` : "pxi pxi-swimming",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M15.5 7.9a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 13.25L10.25 6.75L15 13.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M2 17.25C4 15.6 6 15.6 8 17.25C10 18.9 12 18.9 14 17.25C16 15.6 18 15.6 20 17.25C20.7 17.8 21.3 18.2 22 18.4" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M4 21.5C5.6 20.5 7.1 20.7 8.7 21.5" })
        ]
      }
    )
  ] });
});
export {
  IconSwimming
};

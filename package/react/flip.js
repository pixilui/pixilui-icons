/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flip .a{animation:pxi-flip-a .85s}@keyframes pxi-flip-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(-1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(-.98,1)}100%{transform:scale(-1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flip .b{animation:pxi-flip-b .85s}@keyframes pxi-flip-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(-1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(-.98,1)}100%{transform:scale(-1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flip .l{animation:pxi-flip-l .85s}@keyframes pxi-flip-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.06)}80%{transform:none}}}.pxi-flip .a{transform-box:view-box;transform-origin:12px 12px}.pxi-flip .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlip = forwardRef(function IconFlip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flip", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flip ${className}` : "pxi pxi-flip",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 2.75V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.3 9.98A1.3 1.3 0 0 1 8.75 10.58L8.75 17.45A1.3 1.3 0 0 1 7.45 18.75L3.89 18.75A1.3 1.3 0 0 1 2.73 16.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.25 10.58A1.3 1.3 0 0 1 17.7 9.98L21.27 16.85A1.3 1.3 0 0 1 20.11 18.75L16.55 18.75A1.3 1.3 0 0 1 15.25 17.45Z" })
        ]
      }
    )
  ] });
});
export {
  IconFlip
};

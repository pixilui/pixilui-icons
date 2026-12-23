/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dancing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dancing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dancing .d{animation:pxi-dancing-d 1.1s}@keyframes pxi-dancing-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-1px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(-1px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dancing .a{animation:pxi-dancing-a 1.1s}@keyframes pxi-dancing-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dancing .l{animation:pxi-dancing-l 1.1s}@keyframes pxi-dancing-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:skewX(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:skewX(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:skewX(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:skewX(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dancing .h{animation:pxi-dancing-h 1.1s}@keyframes pxi-dancing-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-.6px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(.6px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-.6px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-dancing .d{transform-box:view-box;transform-origin:12px 21.5px}.pxi-dancing .a{transform-box:view-box;transform-origin:12px 9.25px}.pxi-dancing .l{transform-box:view-box;transform-origin:12px 14.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDancing = forwardRef(function IconDancing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dancing", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-dancing ${className}` : "pxi pxi-dancing",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10.1 3.9a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.75 5.5L8.25 9.25H15.75L19.25 5.5" }),
          /* @__PURE__ */ jsx("path", { d: "M12 9.25V14.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 14.25L8 16.75V21.5M12 14.25L15.75 17L14.5 21.5" })
        ] })
      }
    )
  ] });
});
export {
  IconDancing
};

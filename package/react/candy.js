/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-candy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-candy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candy .a{animation:pxi-candy-a 1s}@keyframes pxi-candy-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-48deg) scale(.8)}30%{transform:rotate(-48deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(28deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candy .b{animation:pxi-candy-b 1s}@keyframes pxi-candy-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-48deg) scale(.8)}30%{transform:rotate(-48deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(28deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candy .c{animation:pxi-candy-c 1s}@keyframes pxi-candy-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(90deg) scale(.82)}30%{transform:rotate(90deg) scale(.82);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-50deg) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(10deg) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-candy .a{transform-box:view-box;transform-origin:8.6px 15.4px}.pxi-candy .b{transform-box:view-box;transform-origin:15.4px 8.6px}.pxi-candy .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCandy = forwardRef(function IconCandy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-candy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-candy ${className}` : "pxi pxi-candy",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.25 12a4.75 4.75 0 1 1 9.5 0a4.75 4.75 0 1 1 -9.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9 15.6C9.4 12.6 11.8 9.6 15.2 8.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.6 15.4L7.5 20.25L5.9 18.1L3.75 16.5L8.6 15.4" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.4 8.6L16.5 3.75L18.1 5.9L20.25 7.5L15.4 8.6" })
        ]
      }
    )
  ] });
});
export {
  IconCandy
};

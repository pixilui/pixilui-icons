/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-walking{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-walking *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-walking .w{animation:pxi-walking-w 1.1s}@keyframes pxi-walking-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(-1.2px) rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-1.2px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-walking .b{animation:pxi-walking-b 1.1s}@keyframes pxi-walking-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(48deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(4deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-walking .c{animation:pxi-walking-c 1.1s}@keyframes pxi-walking-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-52deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-4deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-walking .a{animation:pxi-walking-a 1.1s}@keyframes pxi-walking-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:skewX(30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:skewX(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-walking .w{transform-box:view-box;transform-origin:12px 21px}.pxi-walking .b{transform-box:view-box;transform-origin:12px 14px}.pxi-walking .c{transform-box:view-box;transform-origin:12px 14px}.pxi-walking .a{transform-box:view-box;transform-origin:12px 8.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWalking = forwardRef(function IconWalking2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-walking", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-walking ${className}` : "pxi pxi-walking",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M10.5 4.1a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M12 8.5V14" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 8.5L8.5 10.5L7.75 13.5M12 8.5L15 11.25L17.25 12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 14L14.75 16.75L15.5 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12 14L10.5 17.75L8 21.25" })
        ] })
      }
    )
  ] });
});
export {
  IconWalking
};

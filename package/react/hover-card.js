/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hover-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hover-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hover-card .p{animation:pxi-hover-card-p 1.05s}@keyframes pxi-hover-card-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(3.6px,2px)}28%{transform:translate(3.6px,2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-.6px,-.6px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hover-card .c{animation:pxi-hover-card-c 1.05s}@keyframes pxi-hover-card-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.4px) scale(.94)}38%{transform:translateY(1.4px) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1px) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hover-card .a{animation:pxi-hover-card-a 1.05s}@keyframes pxi-hover-card-a{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.14)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hover-card .l{animation:pxi-hover-card-l 1.05s}@keyframes pxi-hover-card-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.3,1)}42%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.1,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hover-card .m{animation:pxi-hover-card-m 1.05s}@keyframes pxi-hover-card-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.3,1)}50%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.12,1)}92%{transform:none}}}.pxi-hover-card .c{transform-box:view-box;transform-origin:12px 14px}.pxi-hover-card .l{transform-box:view-box;transform-origin:12.5px 6px}.pxi-hover-card .m{transform-box:view-box;transform-origin:12.5px 9.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHoverCard = forwardRef(function IconHoverCard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hover-card", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hover-card ${className}` : "pxi pxi-hover-card",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 5.75A4 4 0 0 1 6.25 1.75L17.75 1.75A4 4 0 0 1 21.75 5.75L21.75 9.75A4 4 0 0 1 17.75 13.75L6.25 13.75A4 4 0 0 1 2.25 9.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 7.75a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M12.5 6H17.75" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M12.5 9.5H15.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M12.13 17.99A0.86 0.86 0 0 1 13.24 16.88L16.37 18.03A0.56 0.56 0 0 1 16.36 19.09L15.05 19.54A0.43 0.43 0 0 0 14.79 19.8L14.34 21.11A0.56 0.56 0 0 1 13.28 21.12Z" })
        ]
      }
    )
  ] });
});
export {
  IconHoverCard
};

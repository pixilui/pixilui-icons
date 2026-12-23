/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-model-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-model-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-card .m{animation:pxi-model-card-m 1s}@keyframes pxi-model-card-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(-.6px) scale(.1,1)}26%{transform:translateY(-.6px) scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-.4px) scale(1.12)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-card .l{animation:pxi-model-card-l .7s calc(var(--i)*110ms)}@keyframes pxi-model-card-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(0,1)}42%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.08,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-card .c{animation:pxi-model-card-c 1s}@keyframes pxi-model-card-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-4deg) scale(.98);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(3deg) scale(1.01);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-model-card .m{transform-box:view-box;transform-origin:12px 8.75px}.pxi-model-card .l{transform-box:view-box;transform-origin:7.75px 16.9px}.pxi-model-card .c{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconModelCard = forwardRef(function IconModelCard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-model-card", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-model-card ${className}` : "pxi pxi-model-card",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 6.25A4 4 0 0 1 7.5 2.25L16.5 2.25A4 4 0 0 1 20.5 6.25L20.5 17.75A4 4 0 0 1 16.5 21.75L7.5 21.75A4 4 0 0 1 3.5 17.75Z" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.6 5.28A0.8 0.8 0 0 1 12.4 5.28L14.82 6.67A0.8 0.8 0 0 1 15.22 7.36L15.22 10.14A0.8 0.8 0 0 1 14.82 10.83L12.4 12.22A0.8 0.8 0 0 1 11.6 12.22L9.18 10.83A0.8 0.8 0 0 1 8.78 10.14L8.78 7.36A0.8 0.8 0 0 1 9.18 6.67Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.04 7.08L11.85 8.67A0.3 0.3 0 0 0 12.15 8.67L14.96 7.08M12 8.75L12 12.15" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M7.75 15.5H16.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M7.75 18.25H13" })
        ] })
      }
    )
  ] });
});
export {
  IconModelCard
};

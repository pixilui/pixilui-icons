/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flask{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flask *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flask .f{animation:pxi-flask-f 1.15s}@keyframes pxi-flask-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-21deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flask .l{animation:pxi-flask-l 1.15s}@keyframes pxi-flask-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:skewY(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:skewY(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:skewY(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewY(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flask .b{animation:pxi-flask-b .62s calc(var(--i)*170ms)}@keyframes pxi-flask-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(-6px) scale(1.3);opacity:0}27%,32%{transform:translateY(1.4px) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}74%{transform:translateY(-1px) scale(1.7)}100%{transform:translateY(0) scale(1)}}}.pxi-flask .f{transform-box:view-box;transform-origin:12px 21.25px}.pxi-flask .l{transform-box:view-box;transform-origin:12px 14.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlask = forwardRef(function IconFlask2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flask", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flask ${className}` : "pxi pxi-flask",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M9.5 2.75V8.75L3.9 18A2.25 2.25 0 0 0 5.8 21.25H18.2A2.25 2.25 0 0 0 20.1 18L14.5 8.75V2.75M8 2.75H16" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.4 14.5C8.2 13.5 10 13.5 12 14.5C14 15.5 15.8 15.5 17.6 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M9.7 18a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10 18L10.01 18" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M13.7 18.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14 18.25L14.01 18.25" })
        ] })
      }
    )
  ] });
});
export {
  IconFlask
};

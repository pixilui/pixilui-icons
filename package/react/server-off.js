/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-server-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-server-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-off .t{animation:pxi-server-off-t .95s}@keyframes pxi-server-off-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(2px) scale(1,.55)}48%{transform:translateY(2px) scale(1,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.3px) scale(1,1.04)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-off .b{animation:pxi-server-off-b .95s}@keyframes pxi-server-off-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1px) scale(1,.55)}48%{transform:translateY(-1px) scale(1,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1,1.04)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-off .d{animation:pxi-server-off-d .95s}@keyframes pxi-server-off-d{0%{animation-timing-function:steps(1)}8%{transform:scale(1.7);animation-timing-function:steps(1)}14%{transform:scale(0);animation-timing-function:steps(1)}20%{transform:scale(1.7);animation-timing-function:steps(1)}26%{transform:scale(0)}62%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1.5)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-off .r{animation:pxi-server-off-r .95s}@keyframes pxi-server-off-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-200deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}96%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-off .i{animation:pxi-server-off-i .95s}@keyframes pxi-server-off-i{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.4px)}46%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1px)}84%{transform:none}}}.pxi-server-off .r{transform-box:view-box;transform-origin:17.6px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconServerOff = forwardRef(function IconServerOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-server-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-server-off ${className}` : "pxi pxi-server-off",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.25 5.75A2.75 2.75 0 0 1 6 3L18 3A2.75 2.75 0 0 1 20.75 5.75L20.75 7.75A2.75 2.75 0 0 1 18 10.5L6 10.5A2.75 2.75 0 0 1 3.25 7.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.7 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 6.75L7.01 6.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 21H6.25A3 3 0 0 1 3.25 18V16.5A3 3 0 0 1 6.25 13.5H12" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M6.7 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 17.25L7.01 17.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M20.07 15.53A3.5 3.5 0 1 1 15.13 15.53" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M17.6 13.25V17" })
        ]
      }
    )
  ] });
});
export {
  IconServerOff
};

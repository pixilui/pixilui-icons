/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-id-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-id-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-id-card .c{animation:pxi-id-card-c .95s}@keyframes pxi-id-card-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-id-card .l{animation:pxi-id-card-l .8s calc(var(--i)*80ms)}@keyframes pxi-id-card-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}80%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-id-card .h{animation:pxi-id-card-h .95s}@keyframes pxi-id-card-h{0%,22%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.4px)}78%{transform:none}}}.pxi-id-card [pathLength]{stroke-dasharray:1}.pxi-id-card .c{transform-box:view-box;transform-origin:12px 0px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIdCard = forwardRef(function IconIdCard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-id-card", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-id-card ${className}` : "pxi pxi-id-card",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 9A4.75 4.75 0 0 1 7 4.25L17 4.25A4.75 4.75 0 0 1 21.75 9L21.75 15A4.75 4.75 0 0 1 17 19.75L7 19.75A4.75 4.75 0 0 1 2.25 15Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M5.9 10a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M4.9 16.25C5.2 14.7 6.4 14 8 14C9.6 14 10.8 14.7 11.1 16.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M14.5 9.5H18.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M14.5 13.5H17" })
        ] })
      }
    )
  ] });
});
export {
  IconIdCard
};

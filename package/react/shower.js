/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shower{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shower *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shower .d{animation:pxi-shower-d .56s calc(var(--i)*70ms)}@keyframes pxi-shower-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(7px) scale(1,1.6);opacity:0}27%,30%{transform:translateY(-6px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{opacity:1}76%{transform:translateY(1px) scale(1,1.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shower .h{animation:pxi-shower-h 1s}@keyframes pxi-shower-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-shower .h{transform-box:view-box;transform-origin:11.4px 5.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShower = forwardRef(function IconShower2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shower", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shower ${className}` : "pxi pxi-shower",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 21V6.5A3.75 3.75 0 0 1 11.4 5.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M7.25 10.75A5 5 0 0 1 17.25 10.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M8.75 14L8.75 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M12.25 14L12.25 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M15.75 14L15.75 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M10.5 18.5L10.5 19.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "4" }, d: "M14 18.5L14 19.75" })
        ]
      }
    )
  ] });
});
export {
  IconShower
};

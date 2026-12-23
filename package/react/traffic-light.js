/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-traffic-light{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-traffic-light *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-traffic-light .l{animation:pxi-traffic-light-l .46s calc(var(--i)*210ms)}@keyframes pxi-traffic-light-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.4)}70%{transform:scale(.8)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-traffic-light .f{animation:pxi-traffic-light-f 1.05s}@keyframes pxi-traffic-light-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-.7px)}26%{transform:none}34%{transform:translateY(-.7px)}48%{transform:none}58%{transform:translateY(-1.4px) scale(.97,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateY(.4px) scale(1.03,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-traffic-light .f{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrafficLight = forwardRef(function IconTrafficLight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-traffic-light", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-traffic-light ${className}` : "pxi pxi-traffic-light",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M6.5 6.5A4.25 4.25 0 0 1 10.75 2.25L13.25 2.25A4.25 4.25 0 0 1 17.5 6.5L17.5 17.5A4.25 4.25 0 0 1 13.25 21.75L10.75 21.75A4.25 4.25 0 0 1 6.5 17.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M10.4 6.75a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M10.4 12a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M10.4 17.25a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconTrafficLight
};

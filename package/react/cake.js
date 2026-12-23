/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cake .c{animation:pxi-cake-c 1.1s}@keyframes pxi-cake-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.05,.88);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:scale(.98,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cake .f{animation:pxi-cake-f .72s calc(var(--i)*110ms)}@keyframes pxi-cake-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:skewX(-34deg) scale(.8);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:skewX(-40deg) scale(.2);opacity:0}50%{transform:translateY(1.6px) skewX(0deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}78%{transform:translateY(-.4px) scale(1.1,1.6)}100%{transform:translateY(0) scale(1)}}}.pxi-cake .c{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCake = forwardRef(function IconCake2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cake", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cake ${className}` : "pxi pxi-cake",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 21V15.25A3.25 3.25 0 0 1 7.5 12H16.5A3.25 3.25 0 0 1 19.75 15.25V21M2.75 21H21.25" }),
            /* @__PURE__ */ jsx("path", { d: "M4.25 16.5C6 18 7.6 18 9.4 16.75C11.1 15.5 12.9 15.5 14.6 16.75C16.4 18 18 18 19.75 16.5" }),
            /* @__PURE__ */ jsx("path", { d: "M8.5 12L8.5 8.5" }),
            /* @__PURE__ */ jsx("path", { d: "M12 12L12 8.5" }),
            /* @__PURE__ */ jsx("path", { d: "M15.5 12L15.5 8.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "0" }, d: "M8.5 6.1V3.75" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "1" }, d: "M12 6.1V3.75" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "2" }, d: "M15.5 6.1V3.75" })
        ]
      }
    )
  ] });
});
export {
  IconCake
};

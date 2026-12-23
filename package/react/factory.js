/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-factory{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-factory *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-factory .f{animation:pxi-factory-f 1.05s}@keyframes pxi-factory-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.05,.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.97,1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(1.04,.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(.98,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-factory .s{animation:pxi-factory-s .74s calc(var(--i)*130ms)}@keyframes pxi-factory-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(-2px) scale(1.2);opacity:0}21%,24%{transform:translateY(3px) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}62%{transform:translateY(-.8px) scale(1.4)}100%{transform:translateY(0) scale(1)}}}.pxi-factory .f{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFactory = forwardRef(function IconFactory2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-factory", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-factory ${className}` : "pxi pxi-factory",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 21.25V12.2A.75 .75 0 0 1 3.9 11.6L9 14.75V12.2A.75 .75 0 0 1 10.15 11.6L15.25 14.75L16 6.75H20L21.25 21.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "w", d: "M7 18H8M11.75 18H12.75M16.5 18H17.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M17.5 3.75C17.5 2.75 18.4 2.75 18.6 2.1" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M20.4 4C20.4 3.1 21.3 3 21.5 2.3" })
        ]
      }
    )
  ] });
});
export {
  IconFactory
};

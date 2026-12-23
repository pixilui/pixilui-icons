/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shredder{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shredder *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shredder .a{animation:pxi-shredder-a 1.05s}@keyframes pxi-shredder-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(2px) scale(1,.12)}58%{transform:translateY(2px) scale(1,.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(-.4px) scale(1,1.05)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shredder .s{animation:pxi-shredder-s .9s calc(var(--i)*45ms)}@keyframes pxi-shredder-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px);opacity:0}17%,26%{transform:translateY(-3px) scale(1,.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}62%{transform:translateY(.8px) scale(1,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shredder .m{animation:pxi-shredder-m 1.05s}@keyframes pxi-shredder-m{0%,10%{transform:none;animation-timing-function:ease-in-out}18%{transform:translateX(-.7px);animation-timing-function:ease-in-out}26%{transform:translateX(.7px);animation-timing-function:ease-in-out}34%{transform:translateX(-.7px);animation-timing-function:ease-in-out}42%{transform:translateX(.7px);animation-timing-function:ease-in-out}50%{transform:translateX(-.5px);animation-timing-function:ease-in-out}60%{transform:none}}}.pxi-shredder .a{transform-box:view-box;transform-origin:12px 8.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShredder = forwardRef(function IconShredder2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shredder", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shredder ${className}` : "pxi pxi-shredder",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 8.5V4.5A2 2 0 0 1 9 2.5H15A2 2 0 0 1 17 4.5V8.5" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M2.75 10.75A2.25 2.25 0 0 1 5 8.5L19 8.5A2.25 2.25 0 0 1 21.25 10.75L21.25 11.75A2.25 2.25 0 0 1 19 14L5 14A2.25 2.25 0 0 1 2.75 11.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M7.25 17L7.25 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M10.4 17L10.4 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M13.6 17L13.6 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "3" }, d: "M16.75 17L16.75 21.25" })
        ]
      }
    )
  ] });
});
export {
  IconShredder
};

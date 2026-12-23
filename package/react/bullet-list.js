/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bullet-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bullet-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bullet-list .d{animation:pxi-bullet-list-d .64s calc(var(--i)*90ms)}@keyframes pxi-bullet-list-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(0)}24%{transform:translateX(-3px) scale(0);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateX(1.5px) scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bullet-list .l{animation:pxi-bullet-list-l .64s calc(var(--i)*90ms)}@keyframes pxi-bullet-list-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,42%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}}.pxi-bullet-list [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBulletList = forwardRef(function IconBulletList2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bullet-list", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bullet-list ${className}` : "pxi pxi-bullet-list",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M3.25 5.25a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0ZM4.2 5.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 5.25L4.51 5.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M9.5 5.25L20.75 5.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M3.25 12a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0ZM4.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 12L4.51 12" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M9.5 12L20.75 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M3.25 18.75a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0ZM4.2 18.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 18.75L4.51 18.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M9.5 18.75L20.75 18.75" })
        ]
      }
    )
  ] });
});
export {
  IconBulletList
};

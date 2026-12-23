/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-reactions{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-reactions *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reactions .r{animation:pxi-reactions-r .95s}@keyframes pxi-reactions-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3px) rotate(-50deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(.8px) rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-3deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reactions .m{animation:pxi-reactions-m .95s}@keyframes pxi-reactions-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.5,.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1.2,1.4)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reactions .s{animation:pxi-reactions-s .95s}@keyframes pxi-reactions-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}48%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(8deg) scale(1.35)}90%{transform:scale(.98)}}}.pxi-reactions .r{transform-box:view-box;transform-origin:12px 12px}.pxi-reactions .m{transform-box:view-box;transform-origin:12px 14.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReactions = forwardRef(function IconReactions2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-reactions", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-reactions ${className}` : "pxi pxi-reactions",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.5 3.1A9.25 9.25 0 1 0 20.9 9.5" }),
            /* @__PURE__ */ jsx("path", { d: "M8.7 10a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 10L9.01 10M14.2 10a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.5 10L14.51 10" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M8.25 14.5C9 16 10.3 16.75 12 16.75C13.7 16.75 15 16 15.75 14.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M19.5 2L19.5 7M17 4.5L22 4.5" })
        ]
      }
    )
  ] });
});
export {
  IconReactions
};

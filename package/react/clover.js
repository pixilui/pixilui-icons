/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-clover{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clover *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clover .l{animation:pxi-clover-l 1.1s}@keyframes pxi-clover-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-20deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(100deg) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(86deg)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clover .s{animation:pxi-clover-s 1.1s}@keyframes pxi-clover-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-clover .l{transform-box:view-box;transform-origin:12px 12px}.pxi-clover .s{transform-box:view-box;transform-origin:13.25px 13.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClover = forwardRef(function IconClover2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-clover", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-clover ${className}` : "pxi pxi-clover",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 11.6C9.9 10.1 7.4 8.5 7.4 6.1A2.45 2.45 0 0 1 12 4.9A2.45 2.45 0 0 1 16.6 6.1C16.6 8.5 14.1 10.1 12 11.6Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12.4 12C13.9 9.9 15.5 7.4 17.9 7.4A2.45 2.45 0 0 1 19.1 12A2.45 2.45 0 0 1 17.9 16.6C15.5 16.6 13.9 14.1 12.4 12Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 12.4C14.1 13.9 16.6 15.5 16.6 17.9A2.45 2.45 0 0 1 12 19.1A2.45 2.45 0 0 1 7.4 17.9C7.4 15.5 9.9 13.9 12 12.4Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11.6 12C10.1 14.1 8.5 16.6 6.1 16.6A2.45 2.45 0 0 1 4.9 12A2.45 2.45 0 0 1 6.1 7.4C8.5 7.4 10.1 9.9 11.6 12Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M13.25 13.75C14 17.5 15.75 20 18.75 21.75" })
        ]
      }
    )
  ] });
});
export {
  IconClover
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-memory-forget{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-memory-forget *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-forget .x{animation:pxi-memory-forget-x 1.05s}@keyframes pxi-memory-forget-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-90deg) scale(.3);opacity:0}34%{transform:rotate(-90deg) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}62%{transform:rotate(6deg) scale(1.2)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-forget .b{animation:pxi-memory-forget-b 1.05s}@keyframes pxi-memory-forget-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(5px) scale(.4);opacity:0}66%{transform:translateY(0) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{opacity:1}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-forget .m{animation:pxi-memory-forget-m 1.05s}@keyframes pxi-memory-forget-m{0%,40%{transform:none;animation-timing-function:ease-in-out}48%{transform:translateX(-1px);animation-timing-function:ease-in-out}58%{transform:translateX(.8px);animation-timing-function:ease-in-out}68%{transform:translateX(-.4px);animation-timing-function:ease-in-out}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMemoryForget = forwardRef(function IconMemoryForget2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-memory-forget", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-memory-forget ${className}` : "pxi pxi-memory-forget",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.5 17H2.25V13.6A1.6 1.6 0 0 0 2.25 10.4V8.5A2.25 2.25 0 0 1 4.5 6.25H19.5A2.25 2.25 0 0 1 21.75 8.5V10.4A1.6 1.6 0 0 0 20.4 11.6M5.75 17V19.75M9.9 17V19.75" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M6 10.4A0.8 0.8 0 0 1 6.8 9.6L7.9 9.6A0.8 0.8 0 0 1 8.7 10.4L8.7 12.6A0.8 0.8 0 0 1 7.9 13.4L6.8 13.4A0.8 0.8 0 0 1 6 12.6Z" }),
            /* @__PURE__ */ jsx("path", { className: "b", d: "M11.25 10.4A0.8 0.8 0 0 1 12.05 9.6L13.15 9.6A0.8 0.8 0 0 1 13.95 10.4L13.95 12.6A0.8 0.8 0 0 1 13.15 13.4L12.05 13.4A0.8 0.8 0 0 1 11.25 12.6Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M16.35 15.35L21.15 20.15M21.15 15.35L16.35 20.15" })
        ]
      }
    )
  ] });
});
export {
  IconMemoryForget
};

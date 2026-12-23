/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-whistle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-whistle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-whistle .w{animation:pxi-whistle-w 1s}@keyframes pxi-whistle-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(5deg) scale(.9);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(-10deg) scale(1.07);animation-timing-function:ease-in-out}28%{transform:rotate(-6deg);animation-timing-function:ease-in-out}34%{transform:rotate(-10deg);animation-timing-function:ease-in-out}40%{transform:rotate(3deg) scale(.94);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:rotate(-9deg) scale(1.07);animation-timing-function:ease-in-out}58%{transform:rotate(-5deg);animation-timing-function:ease-in-out}64%{transform:rotate(-9deg);animation-timing-function:ease-in-out}78%{transform:rotate(1deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-whistle .s{animation:pxi-whistle-s 1s}@keyframes pxi-whistle-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(3px) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{opacity:1}26%{transform:translateY(-.8px) scale(1.25);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(3px) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.8px) scale(1.25)}76%{transform:translateY(.2px) scale(.95)}90%{transform:none}}}.pxi-whistle .w{transform-box:view-box;transform-origin:20.5px 10px}.pxi-whistle .s{transform-box:view-box;transform-origin:12.25px 5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWhistle = forwardRef(function IconWhistle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-whistle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-whistle ${className}` : "pxi pxi-whistle",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M10 8.25H20.5V11.5H14.9A6 6 0 1 1 10 8.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.25 14.25a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M12.25 2.75V5" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M8 3.75L9 5.6" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M16.5 3.75L15.5 5.6" })
        ]
      }
    )
  ] });
});
export {
  IconWhistle
};

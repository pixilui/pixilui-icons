/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-memory-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-memory-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-add .s{animation:pxi-memory-add-s .95s}@keyframes pxi-memory-add-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(1.6px,1.6px) scale(1.1);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(-6px,-5px) rotate(180deg) scale(.2);opacity:0}33%,48%{transform:rotate(-90deg) scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}74%{transform:rotate(10deg) scale(1.3)}92%{transform:scale(.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-add .l{animation:pxi-memory-add-l .95s}@keyframes pxi-memory-add-l{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateX(-1.8px) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(.5px) scale(.96)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-add .r{animation:pxi-memory-add-r .95s}@keyframes pxi-memory-add-r{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateX(1.4px) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-.5px) scale(.96)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMemoryAdd = forwardRef(function IconMemoryAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-memory-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-memory-add ${className}` : "pxi pxi-memory-add",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M11.75 5.6A3 3 0 0 0 6.1 6.6A3.5 3.5 0 0 0 3.4 11.6A3.6 3.6 0 0 0 4.8 17.1A3.7 3.7 0 0 0 9.3 20.4A2.9 2.9 0 0 0 11.75 18.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M11.75 5.6A3 3 0 0 1 17.4 6.6A3.5 3.5 0 0 1 20.3 10.75M11.75 12.25H8.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18 13.85L18 20.65M14.6 17.25L21.4 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconMemoryAdd
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-watch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-watch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-watch .s{animation:pxi-ai-watch-s 1.05s}@keyframes pxi-ai-watch-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}13%{transform:rotate(52deg) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(90deg) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(142deg) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{transform:rotate(180deg) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(232deg) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(270deg) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}81%{transform:rotate(322deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:rotate(362deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-watch .w{animation:pxi-ai-watch-w 1.05s}@keyframes pxi-ai-watch-w{0%{animation-timing-function:ease-in-out}12%{transform:translateY(-.6px) rotate(-13deg);animation-timing-function:ease-in-out}24%{transform:rotate(11deg);animation-timing-function:ease-in-out}36%{transform:translateY(-.6px) rotate(-12deg);animation-timing-function:ease-in-out}48%{transform:rotate(10deg);animation-timing-function:ease-in-out}60%{transform:rotate(-9deg);animation-timing-function:ease-in-out}72%{transform:rotate(6deg);animation-timing-function:ease-in-out}90%{transform:none}}}.pxi-ai-watch .w{transform-box:view-box;transform-origin:12px 12px}.pxi-ai-watch .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiWatch = forwardRef(function IconAiWatch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-watch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-watch ${className}` : "pxi pxi-ai-watch",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M5 10A4 4 0 0 1 9 6L15 6A4 4 0 0 1 19 10L19 14A4 4 0 0 1 15 18L9 18A4 4 0 0 1 5 14Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8 6L8.6 3A1.2 1.2 0 0 1 9.8 2H14.2A1.2 1.2 0 0 1 15.4 3L16 6M8 18L8.6 21A1.2 1.2 0 0 0 9.8 22H14.2A1.2 1.2 0 0 0 15.4 21L16 18" }),
            /* @__PURE__ */ jsx("path", { d: "M21 10.75V13.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8.4Q12.72 11.28 15.6 12Q12.72 12.72 12 15.6Q11.28 12.72 8.4 12Q11.28 11.28 12 8.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiWatch
};

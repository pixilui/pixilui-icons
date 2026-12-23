/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-learning{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-learning *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-learning .c{animation:pxi-ai-learning-c .9s}@keyframes pxi-ai-learning-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.9px) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-3px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.6px) rotate(1deg) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-learning .t{animation:pxi-ai-learning-t .9s}@keyframes pxi-ai-learning-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(4deg)}}}.pxi-ai-learning .c{transform-box:view-box;transform-origin:12px 19px}.pxi-ai-learning .t{transform-box:view-box;transform-origin:20.25px 9.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiLearning = forwardRef(function IconAiLearning2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-learning", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-ai-learning ${className}` : "pxi pxi-ai-learning",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M11.34 3.57A1.5 1.5 0 0 1 12.66 3.57L20.41 7.35A1 1 0 0 1 20.41 9.15L12.66 12.93A1.5 1.5 0 0 1 11.34 12.93L3.59 9.15A1 1 0 0 1 3.59 7.35Z" }),
          /* @__PURE__ */ jsx("path", { d: "M5.75 10.75V15.6C5.75 17.6 8.3 19 12 19C13.2 19 14.3 18.85 15.2 18.6" }),
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M20.25 9.4V13.1" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M20.25 14.1Q20.99 16.46 23.35 17.2Q20.99 17.94 20.25 20.3Q19.51 17.94 17.15 17.2Q19.51 16.46 20.25 14.1Z" })
          ] })
        ] })
      }
    )
  ] });
});
export {
  IconAiLearning
};

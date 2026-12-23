/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-home{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-home *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-home .h{animation:pxi-ai-home-h 1s}@keyframes pxi-ai-home-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.07,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-2.6px) scale(.96,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.4px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(.99,1.02)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-home .s{animation:pxi-ai-home-s 1s}@keyframes pxi-ai-home-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.4px) scale(1.12,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2.6px) rotate(50deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(1.4px) rotate(90deg) scale(.8,1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.4px) rotate(90deg)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-home .h{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiHome = forwardRef(function IconAiHome2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-home", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-home ${className}` : "pxi pxi-ai-home",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M3.25 10.54A2 2 0 0 1 3.98 9L10.35 3.76A2.6 2.6 0 0 1 13.65 3.76L20.02 9A2 2 0 0 1 20.75 10.54L20.75 17A4.25 4.25 0 0 1 16.5 21.25L7.5 21.25A4.25 4.25 0 0 1 3.25 17Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.75Q12.8 12.95 16 13.75Q12.8 14.55 12 17.75Q11.2 14.55 8 13.75Q11.2 12.95 12 9.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiHome
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-equalizer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-equalizer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .a{animation:pxi-equalizer-a .9s}@keyframes pxi-equalizer-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(-0.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .at{animation:pxi-equalizer-at .9s}@keyframes pxi-equalizer-at{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,1.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,0.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .ab{animation:pxi-equalizer-ab .9s}@keyframes pxi-equalizer-ab{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,0.667);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,1.07);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .d{animation:pxi-equalizer-d .9s}@keyframes pxi-equalizer-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(0.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .dt{animation:pxi-equalizer-dt .9s}@keyframes pxi-equalizer-dt{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,0.667);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,1.07);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .db{animation:pxi-equalizer-db .9s}@keyframes pxi-equalizer-db{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,1.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,0.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .e{animation:pxi-equalizer-e .9s}@keyframes pxi-equalizer-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(0.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .et{animation:pxi-equalizer-et .9s}@keyframes pxi-equalizer-et{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,0.382);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,1.11);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equalizer .eb{animation:pxi-equalizer-eb .9s}@keyframes pxi-equalizer-eb{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,1.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,0.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,1)}}}.pxi-equalizer .at{transform-box:view-box;transform-origin:5px 3px}.pxi-equalizer .ab{transform-box:view-box;transform-origin:5px 21px}.pxi-equalizer .dt{transform-box:view-box;transform-origin:12px 3px}.pxi-equalizer .db{transform-box:view-box;transform-origin:12px 21px}.pxi-equalizer .et{transform-box:view-box;transform-origin:19px 3px}.pxi-equalizer .eb{transform-box:view-box;transform-origin:19px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEqualizer = forwardRef(function IconEqualizer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-equalizer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-equalizer ${className}` : "pxi pxi-equalizer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "at", d: "M5 3V7" }),
          /* @__PURE__ */ jsx("path", { className: "ab", d: "M5 12V21" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 9.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "dt", d: "M12 3V12" }),
          /* @__PURE__ */ jsx("path", { className: "db", d: "M12 17V21" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.5 14.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "et", d: "M19 3V8.5" }),
          /* @__PURE__ */ jsx("path", { className: "eb", d: "M19 13.5V21" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M16.5 11a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconEqualizer
};

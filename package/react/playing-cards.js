/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-playing-cards{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-playing-cards *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playing-cards .a{animation:pxi-playing-cards-a 1s}@keyframes pxi-playing-cards-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-3px) rotate(-16deg)}30%{transform:translateX(-3px) rotate(-16deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(.6px) rotate(14deg)}72%{transform:rotate(-2deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playing-cards .b{animation:pxi-playing-cards-b 1s}@keyframes pxi-playing-cards-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(1.4px) rotate(8deg)}30%{transform:translateX(1.4px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:rotate(-12deg)}72%{transform:rotate(2deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playing-cards .s{animation:pxi-playing-cards-s 1s}@keyframes pxi-playing-cards-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(.5)}36%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.4)}78%{transform:none}}}.pxi-playing-cards .a{transform-box:view-box;transform-origin:12px 21px}.pxi-playing-cards .b{transform-box:view-box;transform-origin:8px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlayingCards = forwardRef(function IconPlayingCards2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-playing-cards", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-playing-cards ${className}` : "pxi pxi-playing-cards",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.9 2.3L18.68 4.61A3 3 0 0 1 20.91 8.22L18.27 19.49A0.69 0.69 0 0 1 17.4 20L17.4 20" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 8.75A3 3 0 0 1 5.5 5.75L11.5 5.75A3 3 0 0 1 14.5 8.75L14.5 18.25A3 3 0 0 1 11.5 21.25L5.5 21.25A3 3 0 0 1 2.5 18.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M8.5 15.92C8.07 15.92 5.8 14.41 5.8 12.9C5.8 11.98 6.45 11.39 7.15 11.39C7.74 11.39 8.23 11.71 8.5 12.25C8.77 11.71 9.26 11.39 9.85 11.39C10.55 11.39 11.2 11.98 11.2 12.9C11.2 14.41 8.93 15.92 8.5 15.92Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPlayingCards
};

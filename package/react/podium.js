/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-podium{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-podium *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-podium .a{animation:pxi-podium-a 1s}@keyframes pxi-podium-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,.35)}30%{transform:scale(1,.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1,1.08)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-podium .b{animation:pxi-podium-b 1s}@keyframes pxi-podium-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,.35)}22%{transform:scale(1,.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1,1.1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-podium .s{animation:pxi-podium-s 1s}@keyframes pxi-podium-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(4px) scale(.2);opacity:0}44%{transform:translateY(6px) rotate(-216deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateY(-.6px) rotate(10deg) scale(1.35)}88%{transform:none}}}.pxi-podium .a{transform-box:view-box;transform-origin:12px 21.25px}.pxi-podium .b{transform-box:view-box;transform-origin:12px 21.25px}.pxi-podium .s{transform-box:view-box;transform-origin:12px 4.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPodium = forwardRef(function IconPodium2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-podium", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-podium ${className}` : "pxi pxi-podium",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.75 21.25V10.75A1.75 1.75 0 0 1 10.5 9H13.5A1.75 1.75 0 0 1 15.25 10.75V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.75 13H4.5A1.75 1.75 0 0 0 2.75 14.75V21.25H21.25V17.75A1.75 1.75 0 0 0 19.5 16H15.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11.77 1.91A0.25 0.25 0 0 1 12.23 1.91L12.83 3.47A0.1 0.1 0 0 0 12.92 3.53L14.58 3.62A0.25 0.25 0 0 1 14.73 4.06L13.43 5.11A0.1 0.1 0 0 0 13.4 5.21L13.83 6.82A0.25 0.25 0 0 1 13.45 7.09L12.05 6.19A0.1 0.1 0 0 0 11.95 6.19L10.55 7.09A0.25 0.25 0 0 1 10.17 6.82L10.6 5.21A0.1 0.1 0 0 0 10.57 5.11L9.27 4.06A0.25 0.25 0 0 1 9.42 3.62L11.08 3.53A0.1 0.1 0 0 0 11.17 3.47Z" })
        ]
      }
    )
  ] });
});
export {
  IconPodium
};

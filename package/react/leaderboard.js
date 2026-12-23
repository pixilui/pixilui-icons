/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-leaderboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-leaderboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-leaderboard .p{animation:pxi-leaderboard-up .4s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms) both}@keyframes pxi-leaderboard-up{from{transform:scaleY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-leaderboard .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 330ms) both}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-leaderboard .p{transform-origin:50% 100%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLeaderboard = forwardRef(function IconLeaderboard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-leaderboard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-leaderboard ${className}` : "pxi pxi-leaderboard",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 21.5L21.5 21.5" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0" }, d: "M15 17.25H18.25A1.75 1.75 0 0 1 20 19V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1" }, d: "M9 15.5H5.75A1.75 1.75 0 0 0 4 17.25V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "2" }, d: "M9 21.5V14.25A1.75 1.75 0 0 1 10.75 12.5H13.25A1.75 1.75 0 0 1 15 14.25V21.5" }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M11.55 2.41A0.5 0.5 0 0 1 12.45 2.41L13.26 4.05A0.4 0.4 0 0 0 13.56 4.27L15.37 4.53A0.5 0.5 0 0 1 15.65 5.39L14.34 6.66A0.4 0.4 0 0 0 14.22 7.02L14.53 8.82A0.5 0.5 0 0 1 13.81 9.35L12.19 8.5A0.4 0.4 0 0 0 11.81 8.5L10.19 9.35A0.5 0.5 0 0 1 9.47 8.82L9.78 7.02A0.4 0.4 0 0 0 9.66 6.66L8.35 5.39A0.5 0.5 0 0 1 8.63 4.53L10.44 4.27A0.4 0.4 0 0 0 10.74 4.05Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconLeaderboard
};

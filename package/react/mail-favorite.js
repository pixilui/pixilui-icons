/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail-favorite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-favorite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-favorite .s{animation:pxi-mail-favorite-s .95s}@keyframes pxi-mail-favorite-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0);opacity:1}20%{transform:translate(-12px,-12px) rotate(-300deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}46%{transform:translate(0,0) rotate(0deg) scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(14deg) scale(1.3)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-favorite .m{animation:pxi-mail-favorite-m .95s}@keyframes pxi-mail-favorite-m{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.8px) rotate(3deg) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px) rotate(-1deg)}84%{transform:none}}}.pxi-mail-favorite .m{transform-box:view-box;transform-origin:12px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMailFavorite = forwardRef(function IconMailFavorite2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail-favorite", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail-favorite ${className}` : "pxi pxi-mail-favorite",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.13 14.51A0.7 0.7 0 0 1 18.37 14.51L18.95 15.64A0.4 0.4 0 0 0 19.24 15.85L20.49 16.05A0.7 0.7 0 0 1 20.88 17.24L19.99 18.14A0.4 0.4 0 0 0 19.87 18.48L20.07 19.73A0.7 0.7 0 0 1 19.06 20.46L17.93 19.89A0.4 0.4 0 0 0 17.57 19.89L16.44 20.46A0.7 0.7 0 0 1 15.43 19.73L15.63 18.48A0.4 0.4 0 0 0 15.51 18.14L14.62 17.24A0.7 0.7 0 0 1 15.01 16.05L16.26 15.85A0.4 0.4 0 0 0 16.55 15.64Z" })
        ]
      }
    )
  ] });
});
export {
  IconMailFavorite
};

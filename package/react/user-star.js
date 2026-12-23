/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-star{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-star *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-star .s{animation:pxi-user-star-s .9s}@keyframes pxi-user-star-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px) rotate(40deg) scale(.3);opacity:0}17%{transform:translateY(-12px) rotate(-150deg) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{opacity:1}48%{transform:translateY(.6px) rotate(0deg) scale(1.12,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.8px) rotate(8deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-star .h{animation:pxi-user-star-h .9s}@keyframes pxi-user-star-h{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.7px);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-star .b{animation:pxi-user-star-b .9s}@keyframes pxi-user-star-b{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(.97,1.07);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-user-star .b{transform-box:view-box;transform-origin:10.75px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserStar = forwardRef(function IconUserStar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-star", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-star ${className}` : "pxi pxi-user-star",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 17 5.8 14.4 10 14.2C10.7 14.2 11.4 14.25 12 14.4" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.36 14.04A0.6 0.6 0 0 1 18.44 14.04L19.14 15.49A0.5 0.5 0 0 0 19.52 15.77L21.12 15.98A0.6 0.6 0 0 1 21.46 17.01L20.28 18.12A0.5 0.5 0 0 0 20.14 18.58L20.43 20.16A0.6 0.6 0 0 1 19.56 20.8L18.14 20.03A0.5 0.5 0 0 0 17.66 20.03L16.24 20.8A0.6 0.6 0 0 1 15.37 20.16L15.66 18.58A0.5 0.5 0 0 0 15.52 18.12L14.34 17.01A0.6 0.6 0 0 1 14.68 15.98L16.28 15.77A0.5 0.5 0 0 0 16.66 15.49Z" })
        ]
      }
    )
  ] });
});
export {
  IconUserStar
};

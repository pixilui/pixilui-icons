/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail-send{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-send *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-send .m{animation:pxi-mail-send-m .95s}@keyframes pxi-mail-send-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-2px) skewX(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(2.4px) skewX(-10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-.8px) skewX(4deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-send .s{animation:pxi-mail-send-s .95s}@keyframes pxi-mail-send-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-2.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(7px);opacity:0}35%,44%{transform:translateX(-7px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:translateX(1.4px)}90%{transform:none}}}.pxi-mail-send .m{transform-box:view-box;transform-origin:12px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMailSend = forwardRef(function IconMailSend2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail-send", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail-send ${className}` : "pxi pxi-mail-send",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.75 18.25H21.25M18.5 15.4L20.82 17.68A0.8 0.8 0 0 1 20.82 18.82L18.5 21.1" })
        ]
      }
    )
  ] });
});
export {
  IconMailSend
};

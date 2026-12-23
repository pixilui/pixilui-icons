/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-postcard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-postcard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-postcard .c{animation:pxi-postcard-c 1s}@keyframes pxi-postcard-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(-5deg) scale(.06,1.04)}26%{transform:rotate(-5deg) scale(.06,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(4deg) scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-1.5deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-postcard .s{animation:pxi-postcard-s 1s}@keyframes pxi-postcard-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(0);opacity:1}52%{transform:translateY(-2px) scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{opacity:1}68%{transform:translateY(.4px) scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-postcard .l{animation:pxi-postcard-l 1s}@keyframes pxi-postcard-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.2,1)}42%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.08,1)}88%{transform:none}}}.pxi-postcard .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPostcard = forwardRef(function IconPostcard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-postcard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-postcard ${className}` : "pxi pxi-postcard",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 8.25A3.5 3.5 0 0 1 5.75 4.75L18.25 4.75A3.5 3.5 0 0 1 21.75 8.25L21.75 15.75A3.5 3.5 0 0 1 18.25 19.25L5.75 19.25A3.5 3.5 0 0 1 2.25 15.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12.25 8.25V15.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.75 9.75H9M5.75 13.75H9" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.4 8.55A0.8 0.8 0 0 1 16.2 7.75L17.95 7.75A0.8 0.8 0 0 1 18.75 8.55L18.75 10.55A0.8 0.8 0 0 1 17.95 11.35L16.2 11.35A0.8 0.8 0 0 1 15.4 10.55Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M15.4 15.25H18.75" })
        ] })
      }
    )
  ] });
});
export {
  IconPostcard
};

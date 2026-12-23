/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-phone-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-phone-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-code .f{animation:pxi-phone-code-f .95s}@keyframes pxi-phone-code-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(.08,1.03)}26%{transform:scale(.08,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.06,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-code .l{animation:pxi-phone-code-l .95s}@keyframes pxi-phone-code-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(3px) scale(.2);opacity:0}34%{transform:translateX(-3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateX(.8px) scale(1.12)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-code .r{animation:pxi-phone-code-r .95s}@keyframes pxi-phone-code-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.2);opacity:0}34%{transform:translateX(3px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateX(-.8px) scale(1.12)}82%{transform:none}}}.pxi-phone-code .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPhoneCode = forwardRef(function IconPhoneCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-phone-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-phone-code ${className}` : "pxi pxi-phone-code",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M5 6A4 4 0 0 1 9 2L15 2A4 4 0 0 1 19 6L19 18A4 4 0 0 1 15 22L9 22A4 4 0 0 1 5 18Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.75 18.75H13.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.6 7.65L8.77 9.94A0.5 0.5 0 0 0 8.77 10.56L10.6 12.85" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M13.4 7.65L15.23 9.94A0.5 0.5 0 0 1 15.23 10.56L13.4 12.85" })
        ]
      }
    )
  ] });
});
export {
  IconPhoneCode
};

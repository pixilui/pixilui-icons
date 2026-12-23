/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-postage-stamp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-postage-stamp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-postage-stamp .s{animation:pxi-postage-stamp-s 1s}@keyframes pxi-postage-stamp-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1.4px,-2.4px) rotate(14deg) scale(.96)}36%{transform:translate(1.4px,-2.4px) rotate(14deg) scale(.96);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.5px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(.98,1.02)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-postage-stamp .h{animation:pxi-postage-stamp-h 1s}@keyframes pxi-postage-stamp-h{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.65);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.16)}92%{transform:none}}}.pxi-postage-stamp .s{transform-box:view-box;transform-origin:5px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPostageStamp = forwardRef(function IconPostageStamp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-postage-stamp", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-postage-stamp ${className}` : "pxi pxi-postage-stamp",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.25 2.5H4.82A1.35 1.35 0 0 0 7.52 2.5H10.65A1.35 1.35 0 0 0 13.35 2.5H16.48A1.35 1.35 0 0 0 19.18 2.5H20.75V4.32A1.35 1.35 0 0 0 20.75 7.02V10.65A1.35 1.35 0 0 0 20.75 13.35V16.98A1.35 1.35 0 0 0 20.75 19.68V21.5H19.18A1.35 1.35 0 0 0 16.48 21.5H13.35A1.35 1.35 0 0 0 10.65 21.5H7.52A1.35 1.35 0 0 0 4.82 21.5H3.25V19.68A1.35 1.35 0 0 0 3.25 16.98V13.35A1.35 1.35 0 0 0 3.25 10.65V7.02A1.35 1.35 0 0 0 3.25 4.32Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 15.21C11.44 15.21 8.5 13.25 8.5 11.29C8.5 10.1 9.34 9.33 10.25 9.33C11.02 9.33 11.65 9.75 12 10.45C12.35 9.75 12.98 9.33 13.75 9.33C14.66 9.33 15.5 10.1 15.5 11.29C15.5 13.25 12.56 15.21 12 15.21Z" })
        ] })
      }
    )
  ] });
});
export {
  IconPostageStamp
};

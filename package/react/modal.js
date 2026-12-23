/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-modal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-modal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-modal .d{animation:pxi-modal-d .9s}@keyframes pxi-modal-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(4px) scale(.7);opacity:0}28%{transform:translateY(7px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateY(-1px) scale(1.12)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-modal .b{animation:pxi-modal-b .9s}@keyframes pxi-modal-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{opacity:0}30%{transform:translateY(7px) scale(.2,1);opacity:0}50%{transform:translateY(0) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}76%{transform:scale(1.3,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-modal .w{animation:pxi-modal-w .9s}@keyframes pxi-modal-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03)}28%{transform:scale(1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconModal = forwardRef(function IconModal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-modal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-modal ${className}` : "pxi pxi-modal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M2.25 7.75A4.75 4.75 0 0 1 7 3L17 3A4.75 4.75 0 0 1 21.75 7.75L21.75 16.25A4.75 4.75 0 0 1 17 21L7 21A4.75 4.75 0 0 1 2.25 16.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M6.75 10A2.5 2.5 0 0 1 9.25 7.5L14.75 7.5A2.5 2.5 0 0 1 17.25 10L17.25 14A2.5 2.5 0 0 1 14.75 16.5L9.25 16.5A2.5 2.5 0 0 1 6.75 14Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10.25 13.25H13.75" })
        ]
      }
    )
  ] });
});
export {
  IconModal
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail-open{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-open *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-open .s{animation:pxi-mail-open-s .85s}@keyframes pxi-mail-open-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.35)}36%{transform:scale(1,.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1,1.1)}82%{transform:scale(1,.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-open .l{animation:pxi-mail-open-l .85s}@keyframes pxi-mail-open-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}46%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.1,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-open .e{animation:pxi-mail-open-e .85s}@keyframes pxi-mail-open-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(.5px)}38%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.8px)}78%{transform:translateY(.1px)}}}.pxi-mail-open .s{transform-box:view-box;transform-origin:12px 12.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMailOpen = forwardRef(function IconMailOpen2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail-open", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail-open ${className}` : "pxi pxi-mail-open",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M6 8.1L3.6 9.7A2.5 2.5 0 0 0 2.5 11.8V17A4.25 4.25 0 0 0 6.75 21.25H17.25A4.25 4.25 0 0 0 21.5 17V11.8A2.5 2.5 0 0 0 20.4 9.7L18 8.1" }),
            /* @__PURE__ */ jsx("path", { d: "M2.9 10.8L10.78 15.47A2.4 2.4 0 0 0 13.22 15.47L21.1 10.8" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M6 12.5V5.25A2.5 2.5 0 0 1 8.5 2.75H15.5A2.5 2.5 0 0 1 18 5.25V12.5" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M9.5 7.25H14.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMailOpen
};

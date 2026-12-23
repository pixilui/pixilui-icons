/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-autocomplete{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-autocomplete *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autocomplete .c{animation:pxi-autocomplete-c 1s}@keyframes pxi-autocomplete-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-6.4px)}32%{transform:translateX(-6.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(6.4px) scale(1,1.2)}66%{transform:translateX(6.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autocomplete .t{animation:pxi-autocomplete-t 1s}@keyframes pxi-autocomplete-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(0,1)}32%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(2.7,1)}66%{transform:scale(2.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autocomplete .d{animation:pxi-autocomplete-d .82s calc(var(--i)*60ms)}@keyframes pxi-autocomplete-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(0)}72%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:scale(1.2)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autocomplete .f{animation:pxi-autocomplete-f 1s}@keyframes pxi-autocomplete-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1px) scale(.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.2px) scale(1.03,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateX(-.2px)}96%{transform:none}}}.pxi-autocomplete .t{transform-box:view-box;transform-origin:6px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutocomplete = forwardRef(function IconAutocomplete2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-autocomplete", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-autocomplete ${className}` : "pxi pxi-autocomplete",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2 9.75A4.25 4.25 0 0 1 6.25 5.5L17.75 5.5A4.25 4.25 0 0 1 22 9.75L22 14.25A4.25 4.25 0 0 1 17.75 18.5L6.25 18.5A4.25 4.25 0 0 1 2 14.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6 12H9.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12.25 8.75V15.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M15.1 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.4 12L15.41 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M18.1 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.4 12L18.41 12" })
        ]
      }
    )
  ] });
});
export {
  IconAutocomplete
};

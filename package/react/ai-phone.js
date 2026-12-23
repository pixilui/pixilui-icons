/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-phone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-phone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-phone .f{animation:pxi-ai-phone-f .85s}@keyframes pxi-ai-phone-f{0%{animation-timing-function:ease-in-out}7%{transform:rotate(-5deg);animation-timing-function:ease-in-out}15%{transform:rotate(5deg);animation-timing-function:ease-in-out}23%{transform:rotate(-4deg);animation-timing-function:ease-in-out}31%{transform:rotate(4deg);animation-timing-function:ease-in-out}39%{transform:rotate(-2deg);animation-timing-function:ease-in-out}47%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1px)}80%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-phone .h{animation:pxi-ai-phone-h .85s}@keyframes pxi-ai-phone-h{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.5,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-phone .s{animation:pxi-ai-phone-s .85s}@keyframes pxi-ai-phone-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:rotate(-30deg) scale(.55)}48%{transform:rotate(-30deg) scale(.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(90deg) scale(1.2)}86%{transform:rotate(90deg) scale(.97)}100%{transform:rotate(90deg)}}}.pxi-ai-phone .f{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiPhone = forwardRef(function IconAiPhone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-phone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-phone ${className}` : "pxi pxi-ai-phone",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M5.5 6A4 4 0 0 1 9.5 2L14.5 2A4 4 0 0 1 18.5 6L18.5 18A4 4 0 0 1 14.5 22L9.5 22A4 4 0 0 1 5.5 18Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10.75 18.75H13.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6.35Q12.94 9.31 15.9 10.25Q12.94 11.19 12 14.15Q11.06 11.19 8.1 10.25Q11.06 9.31 12 6.35Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAiPhone
};

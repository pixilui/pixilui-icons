/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-palette{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-palette *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-palette .p{animation:pxi-ai-palette-p .9s}@keyframes pxi-ai-palette-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-28deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-palette .d{animation:pxi-ai-palette-d .56s calc(var(--i)*110ms)}@keyframes pxi-ai-palette-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(0)}40%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.7)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-palette .s{animation:pxi-ai-palette-s .9s}@keyframes pxi-ai-palette-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}48%{transform:rotate(-120deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(8deg) scale(1.3)}92%{transform:scale(.98)}}}.pxi-ai-palette .p{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiPalette = forwardRef(function IconAiPalette2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-palette", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-palette ${className}` : "pxi pxi-ai-palette",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M12 2.75A9.25 9.25 0 1 0 12.6 21.2C14 21.1 14.6 19.7 14 18.4C13.2 16.6 14.3 14.75 16.25 14.75H18.4A2.8 2.8 0 0 0 21.25 11.9C21.2 6.8 17.1 2.75 12 2.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.7 13.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7 13.25L7.01 13.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M7.1 8.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.4 8.9L7.41 8.9" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M13.6 5.2Q14.42 7.78 17 8.6Q14.42 9.42 13.6 12Q12.78 9.42 10.2 8.6Q12.78 7.78 13.6 5.2Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiPalette
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gift-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gift-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift-card .x{animation:pxi-gift-card-x .95s}@keyframes pxi-gift-card-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(-50deg) scale(.1)}30%{transform:rotate(-50deg) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(10deg) scale(1.25)}74%{transform:scale(.96)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift-card .y{animation:pxi-gift-card-y .95s}@keyframes pxi-gift-card-y{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(50deg) scale(.1)}30%{transform:rotate(50deg) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(-10deg) scale(1.25)}74%{transform:scale(.96)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift-card .t{animation:pxi-gift-card-t .95s}@keyframes pxi-gift-card-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1,0)}40%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1,1.35)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gift-card .c{animation:pxi-gift-card-c .95s}@keyframes pxi-gift-card-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.94)}30%{transform:scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(-2deg) scale(1.05)}76%{transform:none}}}.pxi-gift-card .x{transform-box:view-box;transform-origin:12px 11.75px}.pxi-gift-card .y{transform-box:view-box;transform-origin:12px 11.75px}.pxi-gift-card .t{transform-box:view-box;transform-origin:12px 11.75px}.pxi-gift-card .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGiftCard = forwardRef(function IconGiftCard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gift-card", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gift-card ${className}` : "pxi pxi-gift-card",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.25 8.75A4.25 4.25 0 0 1 6.5 4.5L17.5 4.5A4.25 4.25 0 0 1 21.75 8.75L21.75 15.25A4.25 4.25 0 0 1 17.5 19.5L6.5 19.5A4.25 4.25 0 0 1 2.25 15.25Z" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { className: "x", d: "M12 11.75C10.7 8.4 6.8 7.1 6.3 9.5C5.9 11.5 9.2 12.1 12 11.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "y", d: "M12 11.75C13.3 8.4 17.2 7.1 17.7 9.5C18.1 11.5 14.8 12.1 12 11.75Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M12 11.75L9.25 15.75M12 11.75L14.75 15.75" })
        ]
      }
    )
  ] });
});
export {
  IconGiftCard
};

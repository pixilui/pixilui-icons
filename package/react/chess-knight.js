/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chess-knight{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chess-knight *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chess-knight .k{animation:pxi-chess-knight-k 1s}@keyframes pxi-chess-knight-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.1,.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(1.6px,-2.6px) rotate(-16deg) scale(.94,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(.8px) rotate(0deg) scale(1.1,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px) scale(.98,1.04)}84%{transform:none}}}.pxi-chess-knight .k{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChessKnight = forwardRef(function IconChessKnight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chess-knight", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chess-knight ${className}` : "pxi pxi-chess-knight",
        children: /* @__PURE__ */ jsxs("g", { className: "k", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.25 17.5C8.25 14 11.5 13 11.5 10C10 11 8.5 11.25 7.4 12.6A1.6 1.6 0 0 1 5.2 12.9L4.6 12.4A1.6 1.6 0 0 1 4.4 10.4L8 5.4L8.25 2.75L11 4.25C16 4.25 18.75 8 18.75 13.5C18.75 15 18.5 16.3 18 17.5" }),
          /* @__PURE__ */ jsx("path", { d: "M9.9 7.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.2 7.6L10.21 7.6" }),
          /* @__PURE__ */ jsx("path", { d: "M7.25 17.5H18.75L19.5 21.25H6.5Z" })
        ] })
      }
    )
  ] });
});
export {
  IconChessKnight
};

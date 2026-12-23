/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-guitar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-guitar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-guitar .g{animation:pxi-guitar-g 1s}@keyframes pxi-guitar-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(9deg);animation-timing-function:ease-in-out}32%{transform:rotate(-7deg);animation-timing-function:ease-in-out}42%{transform:rotate(6deg);animation-timing-function:ease-in-out}52%{transform:rotate(-4deg);animation-timing-function:ease-in-out}62%{transform:rotate(3deg);animation-timing-function:ease-in-out}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-guitar .o{animation:pxi-guitar-o 1s}@keyframes pxi-guitar-o{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.8)}38%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.4)}72%{transform:none}}}.pxi-guitar .g{transform-box:view-box;transform-origin:6px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGuitar = forwardRef(function IconGuitar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-guitar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-guitar ${className}` : "pxi pxi-guitar",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M13.4 10.6L19.75 4.25M18.5 3L21 5.5" }),
          /* @__PURE__ */ jsx("path", { d: "M12.9 8.1C11.4 6.6 9.2 6.9 8.3 8.6C7.9 9.4 7.3 9.8 6.4 9.9C3 10.3 1.5 14.2 3.6 17C4.2 17.8 4.6 18.2 5.4 19C6.2 19.8 7 20.4 7.8 20.8C10.6 22.1 13.9 20.5 14.2 17.5C14.3 16.6 14.7 16 15.5 15.6C17.2 14.7 17.4 12.6 15.9 11.1Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M7.9 14.5a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconGuitar
};

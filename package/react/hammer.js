/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hammer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hammer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hammer .h{animation:pxi-hammer-h .95s}@keyframes pxi-hammer-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(-46deg)}30%{transform:rotate(-46deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:rotate(19deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-hammer .h{transform-box:view-box;transform-origin:5.5px 19.2px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHammer = forwardRef(function IconHammer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hammer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hammer ${className}` : "pxi pxi-hammer",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M12.58 8.82A1.5 1.5 0 0 1 14.7 8.71L14.99 8.98A1.5 1.5 0 0 1 15.1 11.09L7.41 19.64A1.5 1.5 0 0 1 5.29 19.75L4.99 19.48A1.5 1.5 0 0 1 4.88 17.36Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12.64 1.2A1.3 1.3 0 0 1 14.47 1.11L19.18 5.35A2.6 2.6 0 0 1 20.04 7.2L20.19 12.29A0.6 0.6 0 0 1 19.19 12.75L10.79 5.19A1.3 1.3 0 0 1 10.7 3.36Z" })
        ] })
      }
    )
  ] });
});
export {
  IconHammer
};

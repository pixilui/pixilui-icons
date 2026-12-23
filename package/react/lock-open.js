/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-lock-open{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lock-open *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock-open .s{animation:pxi-lock-open-s .85s}@keyframes pxi-lock-open-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.6px) rotate(14deg)}40%{transform:translateY(.6px) rotate(14deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.9px) rotate(-15deg)}80%{transform:rotate(3deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock-open .b{animation:pxi-lock-open-b .85s}@keyframes pxi-lock-open-b{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(.7px) scale(1.02,.97)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock-open .k{animation:pxi-lock-open-k .85s}@keyframes pxi-lock-open-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(98deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:rotate(90deg)}62%{transform:rotate(90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(0deg)}}}.pxi-lock-open .s{transform-box:view-box;transform-origin:8px 8.75px}.pxi-lock-open .b{transform-box:view-box;transform-origin:12px 21.75px}.pxi-lock-open .k{transform-box:view-box;transform-origin:12px 14.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLockOpen = forwardRef(function IconLockOpen2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-lock-open", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-lock-open ${className}` : "pxi pxi-lock-open",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8 8.75V6.25A4 4 0 0 1 15.7 4.8" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.85 14.6a7.15 7.15 0 1 1 14.3 0a7.15 7.15 0 1 1 -14.3 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M12 13.25V16" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconLockOpen
};

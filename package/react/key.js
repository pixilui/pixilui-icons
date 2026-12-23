/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key .k{animation:pxi-key-turn .8s}@keyframes pxi-key-turn{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-1.8px,1.8px)}52%{transform:translate(-1.8px,1.8px) rotate(-42deg);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}78%{transform:rotate(6deg)}}}.pxi-key .k{transform-box:view-box;transform-origin:15.5px 8.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKey = forwardRef(function IconKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-key ${className}` : "pxi pxi-key",
        children: /* @__PURE__ */ jsx("g", { className: "k", children: /* @__PURE__ */ jsx("path", { d: "M9.75 8.5a5.75 5.75 0 1 1 11.5 0a5.75 5.75 0 1 1 -11.5 0ZM11.43 12.57L3 21M5.6 18.4L8 20.8M8.6 15.4L10.75 17.55M16.9 6.8a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.2 6.8L17.21 6.8" }) })
      }
    )
  ] });
});
export {
  IconKey
};

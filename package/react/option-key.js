/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-option-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-option-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-option-key .l{animation:pxi-option-key-l .9s}@keyframes pxi-option-key-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-option-key .d{animation:pxi-option-key-d .9s}@keyframes pxi-option-key-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(8px);opacity:0}19%,44%{transform:translateX(-9px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:translateX(1.6px)}90%{transform:none}}}.pxi-option-key [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOptionKey = forwardRef(function IconOptionKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-option-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-option-key ${className}` : "pxi pxi-option-key",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3 6H7.75L14.5 18H21" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M14.5 6H21" })
        ]
      }
    )
  ] });
});
export {
  IconOptionKey
};

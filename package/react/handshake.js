/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-handshake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-handshake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handshake .a{animation:pxi-handshake-a 1s}@keyframes pxi-handshake-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-3.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(.5px,-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handshake .b{animation:pxi-handshake-b 1s}@keyframes pxi-handshake-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(3.4px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(-.5px,-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHandshake = forwardRef(function IconHandshake2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-handshake", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-handshake ${className}` : "pxi pxi-handshake",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 7.25L10.1 6A4 4 0 0 0 7.7 5.25L2.5 6.5V15L4.75 15.5L9.8 19.6A2.6 2.6 0 0 0 13.1 19.6L18.4 15.2" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 7.25L8.9 10.2A1.75 1.75 0 0 0 11.3 12.75L13.5 11L18.9 15.3L21.5 15V6.5L16.4 5.25A4 4 0 0 0 13.4 6Z" })
        ]
      }
    )
  ] });
});
export {
  IconHandshake
};

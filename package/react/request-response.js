/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-request-response{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-request-response *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .x{animation:pxi-request-response-x 1.15s}@keyframes pxi-request-response-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateX(2px);opacity:0}16%{transform:translateX(-4px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{opacity:1}42%{transform:translateX(1.6px)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .y{animation:pxi-request-response-y 1.15s}@keyframes pxi-request-response-y{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateX(-2px);opacity:0}46%{transform:translateX(4px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:translateX(-1.6px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .b{animation:pxi-request-response-b 1.15s}@keyframes pxi-request-response-b{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{transform:translateX(1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .a{animation:pxi-request-response-a 1.15s}@keyframes pxi-request-response-a{0%,64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}73%{transform:translateX(-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-request-response .x{transform-box:view-box;transform-origin:6.75px 8px}.pxi-request-response .y{transform-box:view-box;transform-origin:17.25px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRequestResponse = forwardRef(function IconRequestResponse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-request-response", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-request-response ${className}` : "pxi pxi-request-response",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 3V21" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21 3V21" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M6.75 8L16.5 8M14.7 5.6L16.82 7.72A0.4 0.4 0 0 1 16.82 8.28L14.7 10.4" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M17.25 16L7.5 16M9.3 13.6L7.18 15.72A0.4 0.4 0 0 0 7.18 16.28L9.3 18.4" })
        ]
      }
    )
  ] });
});
export {
  IconRequestResponse
};

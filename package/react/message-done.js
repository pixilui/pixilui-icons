/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-message-done{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-message-done *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-message-done .b{animation:pxi-message-done-b .8s}@keyframes pxi-message-done-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-5deg)}34%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(-1.5deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-message-done .k{animation:pxi-message-done-k .8s}@keyframes pxi-message-done-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}29%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}}.pxi-message-done [pathLength]{stroke-dasharray:1}.pxi-message-done .b{transform-box:view-box;transform-origin:4.5px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMessageDone = forwardRef(function IconMessageDone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-message-done", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-message-done ${className}` : "pxi pxi-message-done",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M8.4 10.95L10.69 13.15A0.4 0.4 0 0 0 11.27 13.12L15.6 7.85" })
        ] })
      }
    )
  ] });
});
export {
  IconMessageDone
};

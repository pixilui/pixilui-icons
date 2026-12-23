/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-paste{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-paste *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paste .s{animation:pxi-paste-s .8s}@keyframes pxi-paste-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-3.6px,-2.2px) rotate(-5deg) scale(.94)}38%{transform:translate(-3.6px,-2.2px) rotate(-5deg) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(.8px,.7px) rotate(1deg)}82%{transform:translate(-.2px,-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paste .k{animation:pxi-paste-k .8s}@keyframes pxi-paste-k{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-1.3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paste .b{animation:pxi-paste-b .8s}@keyframes pxi-paste-b{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-.5px)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPaste = forwardRef(function IconPaste2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-paste", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-paste ${className}` : "pxi pxi-paste",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8 4H7.25A4 4 0 0 0 3.25 8V17A4 4 0 0 0 7.25 21H8M16 4H16.75A4 4 0 0 1 20.75 8" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M8 3.95A1.7 1.7 0 0 1 9.7 2.25L14.3 2.25A1.7 1.7 0 0 1 16 3.95L16 4.3A1.7 1.7 0 0 1 14.3 6L9.7 6A1.7 1.7 0 0 1 8 4.3Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11 14.25A3 3 0 0 1 14 11.25L18.25 11.25A3 3 0 0 1 21.25 14.25L21.25 18.75A3 3 0 0 1 18.25 21.75L14 21.75A3 3 0 0 1 11 18.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconPaste
};

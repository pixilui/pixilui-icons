/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-face-id{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-face-id *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-face-id .f{animation:pxi-face-id-f .95s}@keyframes pxi-face-id-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.84);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(.99);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-face-id .l{animation:pxi-face-id-l .95s}@keyframes pxi-face-id-l{0%,26%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.4,.15)}38%{transform:scale(1.4,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-face-id .r{animation:pxi-face-id-r .95s}@keyframes pxi-face-id-r{0%,26%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.4,.15)}38%{transform:scale(1.4,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:none}62%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(1.4,.15)}74%{transform:scale(1.4,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-face-id .n{animation:pxi-face-id-n .95s}@keyframes pxi-face-id-n{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-face-id .m{animation:pxi-face-id-m .95s}@keyframes pxi-face-id-m{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.25,1.2)}90%{transform:none}}}.pxi-face-id .f{transform-box:view-box;transform-origin:12px 12px}.pxi-face-id .m{transform-box:view-box;transform-origin:12px 15.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFaceId = forwardRef(function IconFaceId2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-face-id", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-face-id ${className}` : "pxi pxi-face-id",
        children: [
          /* @__PURE__ */ jsx("g", { className: "f", children: /* @__PURE__ */ jsx("path", { d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }) }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8.5 8.75V10.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M15.5 8.75V10.25" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12.1 8.75V12A.9 .9 0 0 1 11.2 12.9H11" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8.75 15.25A5 5 0 0 0 15.25 15.25" })
        ]
      }
    )
  ] });
});
export {
  IconFaceId
};

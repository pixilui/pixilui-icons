/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-image-download{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-image-download *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-download .a{animation:pxi-image-download-a .9s}@keyframes pxi-image-download-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(7px) scale(.6);opacity:0}19%,24%{transform:translateY(-7px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}42%{transform:translateY(2.4px) scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-download .f{animation:pxi-image-download-f .9s}@keyframes pxi-image-download-f{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.98,1.03)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-download .h{animation:pxi-image-download-h .9s}@keyframes pxi-image-download-h{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.6px) scale(1,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(0) scale(1,1.2)}88%{transform:none}}}.pxi-image-download .f{transform-box:view-box;transform-origin:12px 21px}.pxi-image-download .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconImageDownload = forwardRef(function IconImageDownload2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-image-download", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-image-download ${className}` : "pxi pxi-image-download",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 3H8A5 5 0 0 0 3 8V16A5 5 0 0 0 8 21H16A5 5 0 0 0 21 16V12" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M3.75 18.25L8.27 13.73A1.6 1.6 0 0 1 10.53 13.73L17.8 21" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17.75 2.75L17.75 9M14.85 6.35L17.11 8.61A0.9 0.9 0 0 0 18.39 8.61L20.65 6.35" })
        ]
      }
    )
  ] });
});
export {
  IconImageDownload
};

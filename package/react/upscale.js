/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-upscale{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-upscale *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-upscale .s{animation:pxi-upscale-s .9s}@keyframes pxi-upscale-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.6)}24%{transform:scale(.6);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:scale(2.7);opacity:0}43%,50%{transform:scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}76%{transform:scale(1.1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-upscale .a{animation:pxi-upscale-a .9s}@keyframes pxi-upscale-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(-3px,-3px) scale(.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(3px,3px) scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-1px,-1px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-upscale .f{animation:pxi-upscale-f .9s}@keyframes pxi-upscale-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.93)}34%{transform:scale(.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.08)}70%{transform:scale(.99)}84%{transform:none}}}.pxi-upscale .s{transform-box:view-box;transform-origin:3px 3px}.pxi-upscale .f{transform-box:view-box;transform-origin:3px 3px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUpscale = forwardRef(function IconUpscale2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-upscale", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-upscale ${className}` : "pxi pxi-upscale",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.5 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16L3 13.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M3 5A2 2 0 0 1 5 3L7.5 3A2 2 0 0 1 9.5 5L9.5 7.5A2 2 0 0 1 7.5 9.5L5 9.5A2 2 0 0 1 3 7.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 12L16.4 16.4M12.75 16.75L15.95 16.75A0.8 0.8 0 0 0 16.75 15.95L16.75 12.75" })
        ]
      }
    )
  ] });
});
export {
  IconUpscale
};

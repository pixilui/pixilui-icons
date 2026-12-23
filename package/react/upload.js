/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-upload{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-upload *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-upload .a{animation:pxi-upload-fly .55s}@keyframes pxi-upload-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(0px,-8px);opacity:0}31%{transform:translate(0px,6.8px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-upload .t{animation:pxi-upload-t .55s}@keyframes pxi-upload-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(1px) scaleY(.8)}65%{transform:translateY(-.3px)}}:is([data-working],[aria-busy=true]) .pxi-upload .a{animation:pxi-upload-loop 1.1s infinite}@keyframes pxi-upload-loop{0%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:none;opacity:1}70%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}to{transform:translateY(-7px);opacity:0}}}.pxi-upload .t{transform-origin:50% 100%}[data-pxi-paused] .pxi-upload *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUpload = forwardRef(function IconUpload2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-upload", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-upload ${className}` : "pxi pxi-upload",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M3.25 15.75L3.25 17A3.75 3.75 0 0 0 7 20.75L17 20.75A3.75 3.75 0 0 0 20.75 17L20.75 15.75" }),
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M12 3.5L12 15M7 8.25L11.29 3.96A1 1 0 0 1 12.71 3.96L17 8.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconUpload
};

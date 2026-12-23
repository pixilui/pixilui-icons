/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mountain{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mountain *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mountain .m{animation:pxi-mountain-m 1.05s}@keyframes pxi-mountain-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(1,.15)}28%{transform:scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,1.12)}68%{transform:scale(1,.97)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mountain .o{animation:pxi-mountain-o 1.05s}@keyframes pxi-mountain-o{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translate(3px,4px);opacity:0}17%,38%{transform:translate(-10px,7px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{opacity:1}70%{transform:translate(-1px,-1.4px) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-mountain .m{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMountain = forwardRef(function IconMountain2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mountain", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mountain ${className}` : "pxi pxi-mountain",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 20.25L8.9 8.4A1.25 1.25 0 0 1 11.1 8.4L14.25 14L15.6 11.9A1.25 1.25 0 0 1 17.7 11.9L21.75 20.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.2 11.4L9 13L10.25 12L12.6 11" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M15.6 5.5a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconMountain
};

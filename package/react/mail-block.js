/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mail-block{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-block *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-block .m{animation:pxi-mail-block-m .85s}@keyframes pxi-mail-block-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.6px) rotate(-2deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(1px) rotate(1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-2px) rotate(-3.5deg)}80%{transform:translateX(.3px) rotate(.4deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-block .u{animation:pxi-mail-block-u .85s}@keyframes pxi-mail-block-u{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}29%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-block .v{animation:pxi-mail-block-v .85s}@keyframes pxi-mail-block-v{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-block .x{animation:pxi-mail-block-x .85s}@keyframes pxi-mail-block-x{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.16)}82%{transform:scale(.98)}}}.pxi-mail-block [pathLength]{stroke-dasharray:1}.pxi-mail-block .m{transform-box:view-box;transform-origin:12px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMailBlock = forwardRef(function IconMailBlock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mail-block", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mail-block ${className}` : "pxi pxi-mail-block",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25" }),
            /* @__PURE__ */ jsx("path", { d: "M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "x", children: [
            /* @__PURE__ */ jsx("path", { className: "u", pathLength: "1", d: "M15.5 16L20.5 21" }),
            /* @__PURE__ */ jsx("path", { className: "v", pathLength: "1", d: "M20.5 16L15.5 21" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMailBlock
};

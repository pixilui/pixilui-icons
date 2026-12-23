/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-link-preview{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-link-preview *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-preview .u{animation:pxi-link-preview-u 1.1s}@keyframes pxi-link-preview-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.05,1);opacity:0}18%{transform:scale(.05,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}42%{transform:scale(1.08,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-preview .d{animation:pxi-link-preview-d 1.1s}@keyframes pxi-link-preview-d{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.7)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-preview .c{animation:pxi-link-preview-c 1.1s}@keyframes pxi-link-preview-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1,.1);opacity:0}38%{transform:scale(1,.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{opacity:1}64%{transform:scale(1,1.06)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-preview .s{animation:pxi-link-preview-s 1.1s}@keyframes pxi-link-preview-s{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(2.4px)}80%{transform:translateY(-.4px)}94%{transform:none}}}.pxi-link-preview .u{transform-box:view-box;transform-origin:3px 3.25px}.pxi-link-preview .c{transform-box:view-box;transform-origin:12px 7.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLinkPreview = forwardRef(function IconLinkPreview2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-link-preview", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-link-preview ${className}` : "pxi pxi-link-preview",
        children: [
          /* @__PURE__ */ jsx("path", { className: "u", d: "M3 3.25H13.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17.2 3.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.5 3.25L17.51 3.25" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 11.5A4 4 0 0 1 6.25 7.5L17.75 7.5A4 4 0 0 1 21.75 11.5L21.75 17.5A4 4 0 0 1 17.75 21.5L6.25 21.5A4 4 0 0 1 2.25 17.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M2.6 18L7.07 14.19A1.4 1.4 0 0 1 8.91 14.21L10.72 15.82A1.4 1.4 0 0 0 12.52 15.86L13.78 14.86A1.4 1.4 0 0 1 15.46 14.81L21.4 19" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M15.7 11.4a0.9 0.9 0 1 1 1.8 0a0.9 0.9 0 1 1 -1.8 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconLinkPreview
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-usb{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-usb *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-usb .g{animation:pxi-usb-g .95s}@keyframes pxi-usb-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-1.8px) scale(.97,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.6px)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-usb .a{animation:pxi-usb-a .95s}@keyframes pxi-usb-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}38%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.6)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-usb .b{animation:pxi-usb-b .95s}@keyframes pxi-usb-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}46%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.6)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-usb .c{animation:pxi-usb-c .95s}@keyframes pxi-usb-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.2,.7);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:scale(.9,1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.05)}70%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUsb = forwardRef(function IconUsb2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-usb", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-usb ${className}` : "pxi pxi-usb",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 17.4V3.25" }),
          /* @__PURE__ */ jsx("path", { d: "M9.5 5.25L11.62 2.71A0.5 0.5 0 0 1 12.38 2.71L14.5 5.25" }),
          /* @__PURE__ */ jsx("path", { d: "M12 15.5L7 12.75V10.5" }),
          /* @__PURE__ */ jsx("path", { d: "M12 13L17 10.5V8.75" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.9 19.5a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 9a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.4 6.55A0.8 0.8 0 0 1 16.2 5.75L17.8 5.75A0.8 0.8 0 0 1 18.6 6.55L18.6 8.15A0.8 0.8 0 0 1 17.8 8.95L16.2 8.95A0.8 0.8 0 0 1 15.4 8.15Z" })
        ] })
      }
    )
  ] });
});
export {
  IconUsb
};

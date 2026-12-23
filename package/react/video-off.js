/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-video-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-video-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-off .s{animation:pxi-video-off-s .8s}@keyframes pxi-video-off-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}27%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-off .v{animation:pxi-video-off-v .8s}@keyframes pxi-video-off-v{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(1.1px,-1.1px)}74%{transform:translate(-.2px,.2px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-off .w{animation:pxi-video-off-w .8s}@keyframes pxi-video-off-w{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(-1.1px,1.1px)}74%{transform:translate(.2px,-.2px)}90%{transform:none}}}.pxi-video-off [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVideoOff = forwardRef(function IconVideoOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-video-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-video-off ${className}` : "pxi pxi-video-off",
        children: [
          /* @__PURE__ */ jsx("g", { className: "v", children: /* @__PURE__ */ jsx("path", { d: "M9 5H11.5A4.25 4.25 0 0 1 15.75 9.25V11.75M15.75 10.4L20.3 7.65A1 1 0 0 1 21.75 8.5V15.6" }) }),
          /* @__PURE__ */ jsx("g", { className: "w", children: /* @__PURE__ */ jsx("path", { d: "M15.75 15.75A4.25 4.25 0 0 1 11.5 19H6.5A4.25 4.25 0 0 1 2.25 14.75V9.25A4.25 4.25 0 0 1 5 5.27" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M3 3L21 21" })
        ]
      }
    )
  ] });
});
export {
  IconVideoOff
};

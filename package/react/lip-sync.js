/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-lip-sync{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lip-sync *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lip-sync .m{animation:pxi-lip-sync-m 1.1s}@keyframes pxi-lip-sync-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(.9,1.22);animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.06,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.88,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1.05,.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(.94,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lip-sync .i{animation:pxi-lip-sync-i 1.1s}@keyframes pxi-lip-sync-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lip-sync .v{animation:pxi-lip-sync-v .76s calc(var(--i)*75ms)}@keyframes pxi-lip-sync-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1,1.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}}.pxi-lip-sync .m{transform-box:view-box;transform-origin:12px 8.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLipSync = forwardRef(function IconLipSync2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-lip-sync", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-lip-sync ${className}` : "pxi pxi-lip-sync",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 8.25C5.5 5 8 3 9.75 3C10.75 3 11.25 3.75 12 3.75C12.75 3.75 13.25 3 14.25 3C16 3 18.5 5 21 8.25C18.75 11.5 15.75 13.25 12 13.25C8.25 13.25 5.25 11.5 3 8.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "i", d: "M3.25 8.25C6.5 7.5 9.5 7.75 12 7.75C14.5 7.75 17.5 7.5 20.75 8.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M4.5 17.95L4.5 19.55" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M8.25 16.45L8.25 21.05" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M12 17.45L12 20.05" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "3" }, d: "M15.75 16.15L15.75 21.35" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "4" }, d: "M19.5 17.95L19.5 19.55" })
        ]
      }
    )
  ] });
});
export {
  IconLipSync
};

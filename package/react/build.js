/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-build{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-build *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-build .h{animation:pxi-build-h .8s}@keyframes pxi-build-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:rotate(28deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(9deg)}80%{transform:rotate(-1.5deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-build .s{animation:pxi-build-s .8s}@keyframes pxi-build-s{0%,45%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}60%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}78%,to{stroke-dashoffset:-1;opacity:0}}}.pxi-build [pathLength]{stroke-dasharray:1}.pxi-build .h{transform-box:view-box;transform-origin:19.5px 19.5px}.pxi-build .s{opacity:0}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBuild = forwardRef(function IconBuild2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-build", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-build ${className}` : "pxi pxi-build",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.82 11.51L16.6 19.28A1.9 1.9 0 0 0 19.28 16.6L11.51 8.82" }),
            /* @__PURE__ */ jsx("path", { d: "M1.39 11.43L8.11 4.72C9.67 3.16 11.72 2.52 13.84 3.09L14.62 3.3A0.6 0.6 0 0 1 14.83 4.36C13.48 5.28 12.85 6.06 12.49 7.12A4 4 0 0 1 11.58 8.75L5.14 15.18A1.3 1.3 0 0 1 3.3 15.18L1.39 13.27A1.3 1.3 0 0 1 1.39 11.43Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "0" }, d: "M3.1 16.6L.9 15.6" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "0" }, d: "M4.3 18.3L2.4 20.4" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "0" }, d: "M6.6 18.9L7 21.6" })
        ]
      }
    )
  ] });
});
export {
  IconBuild
};

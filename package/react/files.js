/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-files{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-files *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-files .a{animation:pxi-files-a .85s}@keyframes pxi-files-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1.4px,-.6px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(-.5px,.5px) rotate(-1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-files .b{animation:pxi-files-b .85s}@keyframes pxi-files-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(-1.4px,-.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(.5px,.2px) rotate(1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-files .c{animation:pxi-files-c .85s}@keyframes pxi-files-c{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.06)}86%{transform:none}}}.pxi-files .a{transform-box:view-box;transform-origin:12px 17.5px}.pxi-files .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-files .c{transform-box:view-box;transform-origin:14.6px 8.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFiles = forwardRef(function IconFiles2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-files", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-files ${className}` : "pxi pxi-files",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 5.92A3.42 3.42 0 0 1 11.18 2.5L14.14 2.5A1.1 1.1 0 0 1 14.92 2.82L20.18 8.08A1.1 1.1 0 0 1 20.5 8.86L20.5 14A3.5 3.5 0 0 1 17 17.5L11.25 17.5A3.5 3.5 0 0 1 7.75 14Z" }),
            /* @__PURE__ */ jsx("path", { className: "c", d: "M14.6 2.75L14.6 6.6A1.8 1.8 0 0 0 16.4 8.4L20.25 8.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.75 7.25V17.25A4.25 4.25 0 0 0 8 21.5H15.75" })
        ]
      }
    )
  ] });
});
export {
  IconFiles
};

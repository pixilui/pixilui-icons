/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cloud-upload{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-upload *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-upload .a{animation:pxi-cloud-upload-a .8s}@keyframes pxi-cloud-upload-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.6px) scale(1.06,.85);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-7px);opacity:0}39%{transform:translateY(8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-upload .c{animation:pxi-cloud-upload-c .8s}@keyframes pxi-cloud-upload-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.4px)}26%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-1.9px) scale(.98,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.8px)}90%{transform:none}}}.pxi-cloud-upload .c{transform-box:view-box;transform-origin:12px 16.75px}.pxi-cloud-upload .a{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCloudUpload = forwardRef(function IconCloudUpload2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cloud-upload", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cloud-upload ${className}` : "pxi pxi-cloud-upload",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.25 16.75A4.6 4.6 0 0 1 6.4 7.65A5.9 5.9 0 0 1 17.9 8.45A4.25 4.25 0 0 1 17.25 16.74" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 21V11.9M8.9 14.6L11.36 12.14A0.9 0.9 0 0 1 12.64 12.14L15.1 14.6" })
        ]
      }
    )
  ] });
});
export {
  IconCloudUpload
};

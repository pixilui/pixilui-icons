/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-artifact{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-artifact *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-artifact .k{animation:pxi-artifact-k 1.05s}@keyframes pxi-artifact-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(11px);opacity:0}40%{transform:translateX(11px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}70%{transform:translateX(-.7px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-artifact .s{animation:pxi-artifact-s 1.05s}@keyframes pxi-artifact-s{0%{}44%{transform:rotate(-90deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(5deg) scale(1.15)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-artifact .l{animation:pxi-artifact-l 1.05s}@keyframes pxi-artifact-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(2.4,1)}42%{transform:scale(2.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(.9,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-artifact .w{animation:pxi-artifact-w 1.05s}@keyframes pxi-artifact-w{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.02,1)}80%{transform:none}}}.pxi-artifact .l{transform-box:view-box;transform-origin:5.75px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArtifact = forwardRef(function IconArtifact2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-artifact", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-artifact ${className}` : "pxi pxi-artifact",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M2.25 8.25A4.5 4.5 0 0 1 6.75 3.75L17.25 3.75A4.5 4.5 0 0 1 21.75 8.25L21.75 15.75A4.5 4.5 0 0 1 17.25 20.25L6.75 20.25A4.5 4.5 0 0 1 2.25 15.75Z" }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.5 3.75V20.25" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M16.1 8.4Q16.96 11.14 19.7 12Q16.96 12.86 16.1 15.6Q15.24 12.86 12.5 12Q15.24 11.14 16.1 8.4Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.75 8.5H7.25M5.75 12H7.25" })
        ]
      }
    )
  ] });
});
export {
  IconArtifact
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tool-result{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tool-result *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tool-result .w{animation:pxi-tool-result-w .95s}@keyframes pxi-tool-result-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(8deg)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tool-result .r{animation:pxi-tool-result-r .95s}@keyframes pxi-tool-result-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translate(-5px,-5px) scale(.2);opacity:0}13%,38%{transform:translate(-6px,-6px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translate(.6px,.6px) scale(1.12)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tool-result .k{animation:pxi-tool-result-k .95s}@keyframes pxi-tool-result-k{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,56%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}57%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}}.pxi-tool-result [pathLength]{stroke-dasharray:1}.pxi-tool-result .w{transform-box:view-box;transform-origin:8px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconToolResult = forwardRef(function IconToolResult2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tool-result", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tool-result ${className}` : "pxi pxi-tool-result",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M14.38 3.35L12.19 5.55A0.9 0.9 0 0 0 12.19 6.82L13.18 7.81A0.9 0.9 0 0 0 14.45 7.81L16.65 5.62A4.4 4.4 0 0 1 11.48 11.34L8.3 14.53A2 2 0 0 1 5.47 11.7L8.66 8.52A4.4 4.4 0 0 1 14.38 3.35Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M12.25 16.1A2.6 2.6 0 0 1 14.85 13.5L18.65 13.5A2.6 2.6 0 0 1 21.25 16.1L21.25 18.65A2.6 2.6 0 0 1 18.65 21.25L14.85 21.25A2.6 2.6 0 0 1 12.25 18.65Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.52 17.52L15.82 18.77A0.4 0.4 0 0 0 16.4 18.74L18.98 15.6" })
        ]
      }
    )
  ] });
});
export {
  IconToolResult
};

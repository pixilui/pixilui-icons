/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-preview-deploy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-preview-deploy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-preview-deploy .e{animation:pxi-preview-deploy-e 1.15s}@keyframes pxi-preview-deploy-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1,.08)}22%{transform:scale(1,.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.04,1.12)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-preview-deploy .i{animation:pxi-preview-deploy-i 1.15s}@keyframes pxi-preview-deploy-i{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(-2px)}56%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(2px)}80%{transform:translateX(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-preview-deploy .w{animation:pxi-preview-deploy-w 1.15s}@keyframes pxi-preview-deploy-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-.5px)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-preview-deploy .d{animation:pxi-preview-deploy-d 1.15s}@keyframes pxi-preview-deploy-d{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPreviewDeploy = forwardRef(function IconPreviewDeploy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-preview-deploy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-preview-deploy ${className}` : "pxi pxi-preview-deploy",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M8.5 20H6.5A4.25 4.25 0 0 1 2.25 15.75V7.25A4.25 4.25 0 0 1 6.5 3H17.5A4.25 4.25 0 0 1 21.75 7.25V9.5M2.25 8.25H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M5.6 5.65a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.9 5.65L5.91 5.65M8.3 5.65a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.6 5.65L8.61 5.65" }),
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.5 17C11.9 14.6 14.1 13.25 16.5 13.25C18.9 13.25 21.1 14.6 22.5 17C21.1 19.4 18.9 20.75 16.5 20.75C14.1 20.75 11.9 19.4 10.5 17Z" }),
            /* @__PURE__ */ jsx("path", { className: "i", d: "M15.3 17a1.2 1.2 0 1 1 2.4 0a1.2 1.2 0 1 1 -2.4 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPreviewDeploy
};

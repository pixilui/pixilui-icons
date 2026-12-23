/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-redact{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-redact *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-redact .b{animation:pxi-redact-b .95s}@keyframes pxi-redact-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(0,1)}36%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-redact .e{animation:pxi-redact-e .95s}@keyframes pxi-redact-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateX(-7px) scale(7,1)}36%{transform:translateX(-7px) scale(7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.4px) scale(.8,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-redact .t{animation:pxi-redact-t .95s}@keyframes pxi-redact-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-redact .b{transform-box:view-box;transform-origin:3px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRedact = forwardRef(function IconRedact2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-redact", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-redact ${className}` : "pxi pxi-redact",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M3 4.5H21M3 19.5H14" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 10.75A2 2 0 0 1 5 8.75L14.5 8.75A2 2 0 0 1 16.5 10.75L16.5 13.25A2 2 0 0 1 14.5 15.25L5 15.25A2 2 0 0 1 3 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5 10.6H14.5M5 12H14.5M5 13.4H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M19.5 12H21" })
        ]
      }
    )
  ] });
});
export {
  IconRedact
};

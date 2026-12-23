/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-bias{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-bias *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-bias .b{animation:pxi-ai-bias-b 1.25s}@keyframes pxi-ai-bias-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(31deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-2deg)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-bias .t{animation:pxi-ai-bias-t 1.25s}@keyframes pxi-ai-bias-t{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:none}100%{transform:none}}}.pxi-ai-bias .b{transform-box:view-box;transform-origin:12px 13px}.pxi-ai-bias .t{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiBias = forwardRef(function IconAiBias2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-bias", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-bias ${className}` : "pxi pxi-ai-bias",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 15.6L21.5 10.4" }),
            /* @__PURE__ */ jsx("path", { d: "M2.9 10.4a3.1 3.1 0 1 1 6.2 0a3.1 3.1 0 1 1 -6.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M16.7 8.2a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M11.04 15.44A1.1 1.1 0 0 1 12.96 15.44L15.32 19.61A1.1 1.1 0 0 1 14.36 21.25L9.64 21.25A1.1 1.1 0 0 1 8.68 19.61Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiBias
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-drafting-compass{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-drafting-compass *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drafting-compass .b{animation:pxi-drafting-compass-b 1.05s}@keyframes pxi-drafting-compass-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(34deg)}32%{transform:rotate(34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(1.5deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drafting-compass .c{animation:pxi-drafting-compass-c 1.05s}@keyframes pxi-drafting-compass-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,32%{stroke-dashoffset:-1;opacity:0}32.1%{stroke-dashoffset:-1;opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drafting-compass .a{animation:pxi-drafting-compass-a 1.05s}@keyframes pxi-drafting-compass-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(2deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drafting-compass .h{animation:pxi-drafting-compass-h 1.05s}@keyframes pxi-drafting-compass-h{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.15)}90%{transform:none}}}.pxi-drafting-compass [pathLength]{stroke-dasharray:1}.pxi-drafting-compass .b{transform-box:view-box;transform-origin:12px 4.75px}.pxi-drafting-compass .a{transform-box:view-box;transform-origin:12px 4.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDraftingCompass = forwardRef(function IconDraftingCompass2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-drafting-compass", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-drafting-compass ${className}` : "pxi pxi-drafting-compass",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10 4.75a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M11.1 6.6L5 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.9 6.6L19 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M4.2 13.6A11 11 0 0 0 19.8 13.6" })
        ]
      }
    )
  ] });
});
export {
  IconDraftingCompass
};

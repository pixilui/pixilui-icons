/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-column-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-column-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-remove .s{animation:pxi-column-remove-s .9s}@keyframes pxi-column-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(2px) rotate(-20deg) scale(1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-1.8px) rotate(90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(90deg) scale(1.12)}76%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-remove .t{animation:pxi-column-remove-t .9s}@keyframes pxi-column-remove-t{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.68,1)}54%{transform:scale(.68,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.05,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-remove .c{animation:pxi-column-remove-c .9s}@keyframes pxi-column-remove-c{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateX(-3.2px)}54%{transform:translateX(-3.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.5px)}90%{transform:none}}}.pxi-column-remove .t{transform-box:view-box;transform-origin:3px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconColumnRemove = forwardRef(function IconColumnRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-column-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-column-remove ${className}` : "pxi pxi-column-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.5 20.5L7 20.5A4 4 0 0 1 3 16.5L3 7.5A4 4 0 0 1 7 3.5L12.5 3.5" }),
            /* @__PURE__ */ jsx("path", { d: "M3 12H12.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12.5 3.5V20.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M16.2 9.6L21 14.4M21 9.6L16.2 14.4" })
        ]
      }
    )
  ] });
});
export {
  IconColumnRemove
};

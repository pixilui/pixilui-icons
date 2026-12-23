/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-row-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-row-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-row-remove .s{animation:pxi-row-remove-s .9s}@keyframes pxi-row-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2px) rotate(-20deg) scale(1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-1.8px) rotate(90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(90deg) scale(1.12)}76%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-row-remove .t{animation:pxi-row-remove-t .9s}@keyframes pxi-row-remove-t{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1,.68)}54%{transform:scale(1,.68);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1,1.05)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-row-remove .c{animation:pxi-row-remove-c .9s}@keyframes pxi-row-remove-c{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-3.2px)}54%{transform:translateY(-3.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(.5px)}90%{transform:none}}}.pxi-row-remove .t{transform-box:view-box;transform-origin:12px 3px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRowRemove = forwardRef(function IconRowRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-row-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-row-remove ${className}` : "pxi pxi-row-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M20.5 12.5L20.5 7A4 4 0 0 0 16.5 3L7.5 3A4 4 0 0 0 3.5 7L3.5 12.5" }),
            /* @__PURE__ */ jsx("path", { d: "M12 3V12.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.5 12.5H20.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M9.6 16.2L14.4 21M14.4 16.2L9.6 21" })
        ]
      }
    )
  ] });
});
export {
  IconRowRemove
};

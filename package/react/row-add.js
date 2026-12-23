/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-row-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-row-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-row-add .t{animation:pxi-row-add-t .9s}@keyframes pxi-row-add-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(1,.72)}28%{transform:scale(1,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,1.06)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-row-add .c{animation:pxi-row-add-c .9s}@keyframes pxi-row-add-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(-2.7px)}28%{transform:translateY(-2.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.9px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-row-add .s{animation:pxi-row-add-s .9s}@keyframes pxi-row-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}40%{transform:translateY(-5px) rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.8px) rotate(8deg) scale(1.28)}88%{transform:none}}}.pxi-row-add .t{transform-box:view-box;transform-origin:12px 3px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRowAdd = forwardRef(function IconRowAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-row-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-row-add ${className}` : "pxi pxi-row-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M20.5 12.5L20.5 7A4 4 0 0 0 16.5 3L7.5 3A4 4 0 0 0 3.5 7L3.5 12.5" }),
            /* @__PURE__ */ jsx("path", { d: "M12 3V12.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.5 12.5H20.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 15.5L12 21.5M9 18.5L15 18.5" })
        ]
      }
    )
  ] });
});
export {
  IconRowAdd
};

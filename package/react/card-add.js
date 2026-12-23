/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-card-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-card-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-add .c{animation:pxi-card-add-c .85s}@keyframes pxi-card-add-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-6px) rotate(-4deg);opacity:0}19%{transform:translateX(-7px) rotate(-8deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}52%{transform:translateX(.9px) rotate(1.5deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-add .s{animation:pxi-card-add-s .85s}@keyframes pxi-card-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:rotate(-90deg) scale(0)}46%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(8deg) scale(1.2)}86%{transform:scale(.98)}}}.pxi-card-add .c{transform-box:view-box;transform-origin:12px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCardAdd = forwardRef(function IconCardAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-card-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-card-add ${className}` : "pxi pxi-card-add",
        children: [
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M10.75 19.75L7 19.75A4.75 4.75 0 0 1 2.25 15L2.25 9A4.75 4.75 0 0 1 7 4.25L17 4.25A4.75 4.75 0 0 1 21.75 9L21.75 11.25M2.25 9.5H21.75" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18 14.75L18 21.25M14.75 18L21.25 18" })
        ]
      }
    )
  ] });
});
export {
  IconCardAdd
};

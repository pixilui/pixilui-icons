/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-surprised{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-surprised *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-surprised .f{animation:pxi-surprised-f .95s}@keyframes pxi-surprised-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-2px) scale(.96,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(.5px) scale(1.03,.97)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-surprised .m{animation:pxi-surprised-m .95s}@keyframes pxi-surprised-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.35)}24%{transform:scale(.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.2,1.45)}60%{transform:scale(1.15,1.35);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-surprised .e{animation:pxi-surprised-e .95s}@keyframes pxi-surprised-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1,.15)}24%{transform:translateY(1px) scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.2px) scale(1.35,1.7)}60%{transform:translateY(-1px) scale(1.2,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-surprised .f{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSurprised = forwardRef(function IconSurprised2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-surprised", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-surprised ${className}` : "pxi pxi-surprised",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 8.25V9.75M15.25 8.25V9.75" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9.9 15.25a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconSurprised
};

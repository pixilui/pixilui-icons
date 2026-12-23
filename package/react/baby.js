/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-baby{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-baby *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-baby .f{animation:pxi-baby-f 1.05s}@keyframes pxi-baby-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-baby .c{animation:pxi-baby-c 1.05s}@keyframes pxi-baby-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-baby .m{animation:pxi-baby-m 1.05s}@keyframes pxi-baby-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.25,1.6)}58%{transform:scale(1.25,1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-baby .e{animation:pxi-baby-e 1.05s}@keyframes pxi-baby-e{0%,36%{transform:none}42%{transform:scale(1,.1)}48%{transform:scale(1)}100%{transform:scale(1)}}}.pxi-baby .f{transform-box:view-box;transform-origin:12px 21px}.pxi-baby .c{transform-box:view-box;transform-origin:12px 4.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBaby = forwardRef(function IconBaby2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-baby", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-baby ${className}` : "pxi pxi-baby",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M20 10.4A2.35 2.35 0 0 1 20 15M4 10.4A2.35 2.35 0 0 0 4 15" }),
          /* @__PURE__ */ jsx("path", { d: "M3.5 12.75a8.5 8.5 0 1 1 17 0a8.5 8.5 0 1 1 -17 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12 4.25C10.2 4.6 10 7.2 11.9 7.4C13.2 7.5 13.6 6 12.6 5.6" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.7 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 12.25L9.01 12.25M14.7 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 12.25L15.01 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9.75 16A3.1 3.1 0 0 0 14.25 16" })
        ] })
      }
    )
  ] });
});
export {
  IconBaby
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bug{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bug *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bug .w{animation:pxi-bug-w .8s ease-in-out}@keyframes pxi-bug-w{14%{transform:translateY(-1.2px) rotate(-6deg)}30%{transform:translateY(-2.2px) rotate(6deg)}46%{transform:translateY(-2.8px) rotate(-5deg)}62%{transform:translateY(-2.2px) rotate(3deg)}80%{transform:translateY(.3px) rotate(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bug .x{animation:pxi-bug-x .8s ease-in-out}@keyframes pxi-bug-x{14%,46%{transform:translateY(-1.7px)}30%,62%{transform:translateY(1.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bug .y{animation:pxi-bug-y .8s ease-in-out}@keyframes pxi-bug-y{14%,46%{transform:translateY(1.3px)}30%,62%{transform:translateY(-1.7px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bug .h{animation:pxi-bug-h .8s ease-in-out}@keyframes pxi-bug-h{20%{transform:rotate(9deg)}38%{transform:rotate(-9deg)}54%{transform:rotate(7deg)}72%{transform:rotate(-3deg)}}}.pxi-bug .w{transform-box:view-box;transform-origin:12px 14px}.pxi-bug .h{transform-box:view-box;transform-origin:12px 8.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBug = forwardRef(function IconBug2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bug", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bug ${className}` : "pxi pxi-bug",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("g", { className: "x", children: /* @__PURE__ */ jsx("path", { d: "M7.3 10.4L4.4 9.1L3.4 6.2M7.35 17.1L5 18.4L4.2 21.3M17 13.9H21.6" }) }),
          /* @__PURE__ */ jsx("g", { className: "y", children: /* @__PURE__ */ jsx("path", { d: "M16.7 10.4L19.6 9.1L20.6 6.2M16.65 17.1L19 18.4L19.8 21.3M7 13.9H2.4" }) }),
          /* @__PURE__ */ jsx("path", { d: "M7 12.4A5 5 0 0 1 17 12.4V15.75A5 5 0 0 1 7 15.75ZM12 12.25V20.6M7.2 11H16.8" }),
          /* @__PURE__ */ jsx("g", { className: "h", children: /* @__PURE__ */ jsx("path", { d: "M8.9 7.9A3.15 3.15 0 0 1 15.1 7.9M9.9 5.2L8.3 2.75M14.1 5.2L15.7 2.75" }) })
        ] })
      }
    )
  ] });
});
export {
  IconBug
};

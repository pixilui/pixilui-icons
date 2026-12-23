/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sleepy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sleepy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sleepy .f{animation:pxi-sleepy-f 1.35s}@keyframes pxi-sleepy-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(-.6px) rotate(-11deg)}50%{transform:translateY(-.6px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(1px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sleepy .m{animation:pxi-sleepy-m 1.35s}@keyframes pxi-sleepy-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.4,1.5)}50%{transform:scale(1.4,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.7)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sleepy .e{animation:pxi-sleepy-e 1.35s}@keyframes pxi-sleepy-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(-1.3px) scale(1.1,.5)}50%{transform:translateY(-1.3px) scale(1.1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.6px) scale(1,1.2)}96%{transform:none}}}.pxi-sleepy .f{transform-box:view-box;transform-origin:12px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSleepy = forwardRef(function IconSleepy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sleepy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sleepy ${className}` : "pxi pxi-sleepy",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M7 10A1.7 1.7 0 0 0 10 10M14 10A1.7 1.7 0 0 0 17 10" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M10.5 15.5a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconSleepy
};

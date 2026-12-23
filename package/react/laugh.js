/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-laugh{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-laugh *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laugh .f{animation:pxi-laugh-f 1.05s}@keyframes pxi-laugh-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-.8px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(1px) rotate(-9deg);animation-timing-function:ease-in-out}40%{transform:translateY(-.8px) rotate(-13deg);animation-timing-function:ease-in-out}50%{transform:translateY(1px) rotate(-9deg);animation-timing-function:ease-in-out}60%{transform:translateY(-.6px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laugh .m{animation:pxi-laugh-m 1.05s}@keyframes pxi-laugh-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.1,1.35)}30%{transform:scale(1,.8);animation-timing-function:ease-in-out}40%{transform:scale(1.1,1.35);animation-timing-function:ease-in-out}50%{transform:scale(1,.8);animation-timing-function:ease-in-out}60%{transform:scale(1.1,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laugh .e{animation:pxi-laugh-e 1.05s}@keyframes pxi-laugh-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-.9px) scale(1.1)}60%{transform:translateY(-.9px) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-laugh .m{transform-box:view-box;transform-origin:12px 13.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLaugh = forwardRef(function IconLaugh2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-laugh", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-laugh ${className}` : "pxi pxi-laugh",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M7 9.75A1.6 1.6 0 0 1 10 9.75M14 9.75A1.6 1.6 0 0 1 17 9.75" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.25 13.25H16.75A4.75 4.75 0 0 1 7.25 13.25Z" })
        ] })
      }
    )
  ] });
});
export {
  IconLaugh
};

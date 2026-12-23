/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot .f{animation:pxi-robot-f 1s}@keyframes pxi-robot-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3px)}32%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(3px)}62%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(0)}100%{transform:translateX(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot .e{animation:pxi-robot-e 1s}@keyframes pxi-robot-e{0%,18%{transform:none}22%{transform:scale(1,.1)}27%{transform:scale(1)}50%{transform:scale(1)}54%{transform:scale(1,.1)}59%{transform:scale(1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot .h{animation:pxi-robot-h 1s}@keyframes pxi-robot-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-7deg)}32%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(7deg)}62%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-1deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot .a{animation:pxi-robot-a 1s}@keyframes pxi-robot-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(-.8px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot .k{animation:pxi-robot-k 1s}@keyframes pxi-robot-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-robot .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobot = forwardRef(function IconRobot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot ${className}` : "pxi pxi-robot",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.75 12.25A4.25 4.25 0 0 1 8 8L16 8A4.25 4.25 0 0 1 20.25 12.25L20.25 15.75A4.25 4.25 0 0 1 16 20L8 20A4.25 4.25 0 0 1 3.75 15.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 8V5.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
          /* @__PURE__ */ jsx("g", { className: "f", children: /* @__PURE__ */ jsx("path", { className: "e", d: "M9 12.75V14.5M15 12.75V14.5" }) }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M1.75 12.5V15.5M22.25 12.5V15.5" })
        ] })
      }
    )
  ] });
});
export {
  IconRobot
};

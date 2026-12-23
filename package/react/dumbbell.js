/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dumbbell{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dumbbell *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dumbbell .d{animation:pxi-dumbbell-d 1.1s}@keyframes pxi-dumbbell-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(3.4px) rotate(3deg)}20%{transform:translateY(3.4px) rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-3px) rotate(-5deg)}46%{transform:translateY(-3px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(2.4px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-1.2px) rotate(-1deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dumbbell .o{animation:pxi-dumbbell-o 1.1s}@keyframes pxi-dumbbell-o{0%,34%{transform:none;animation-timing-function:ease-in-out}41%{transform:scale(1.05,1);animation-timing-function:ease-in-out}48%{transform:scale(.98,1)}56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.05,1)}78%{transform:none}}}.pxi-dumbbell .o{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDumbbell = forwardRef(function IconDumbbell2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dumbbell", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dumbbell ${className}` : "pxi pxi-dumbbell",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.5 12H15.5" }),
          /* @__PURE__ */ jsx("path", { d: "M5 7.25A1.5 1.5 0 0 1 6.5 5.75L7 5.75A1.5 1.5 0 0 1 8.5 7.25L8.5 16.75A1.5 1.5 0 0 1 7 18.25L6.5 18.25A1.5 1.5 0 0 1 5 16.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M15.5 7.25A1.5 1.5 0 0 1 17 5.75L17.5 5.75A1.5 1.5 0 0 1 19 7.25L19 16.75A1.5 1.5 0 0 1 17.5 18.25L17 18.25A1.5 1.5 0 0 1 15.5 16.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M2.25 9.75V14.25M21.75 9.75V14.25" })
        ] })
      }
    )
  ] });
});
export {
  IconDumbbell
};

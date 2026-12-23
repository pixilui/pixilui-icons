/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tooth{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tooth *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tooth .t{animation:pxi-tooth-t 1.05s}@keyframes pxi-tooth-t{0%{animation-timing-function:ease-in-out}9%{transform:rotate(-16deg);animation-timing-function:ease-in-out}20%{transform:rotate(16deg);animation-timing-function:ease-in-out}31%{transform:rotate(-14deg);animation-timing-function:ease-in-out}40%{transform:translateY(-2px) rotate(10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.8px) rotate(0deg) scale(1.07,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}86%{transform:none}}}.pxi-tooth .t{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTooth = forwardRef(function IconTooth2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tooth", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tooth ${className}` : "pxi pxi-tooth",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 5.25C10.4 4.2 8.9 3.25 7.25 3.25C4.75 3.25 3.25 5.5 3.25 8.25C3.25 11 4.9 12.4 5.5 15C6 17.3 6 20.75 8 20.75C10.4 20.75 9.4 15 12 15C14.6 15 13.6 20.75 16 20.75C18 20.75 18 17.3 18.5 15C19.1 12.4 20.75 11 20.75 8.25C20.75 5.5 19.25 3.25 16.75 3.25C15.1 3.25 13.6 4.2 12 5.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 5.25L14 6.5" })
        ] })
      }
    )
  ] });
});
export {
  IconTooth
};

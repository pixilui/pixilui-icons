/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-collaborate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-collaborate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-collaborate .a{animation:pxi-collaborate-a 1.05s}@keyframes pxi-collaborate-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(5px,.6px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(1.6px,3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(3px,3px) scale(.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(-.4px,-.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-collaborate .b{animation:pxi-collaborate-b 1.05s}@keyframes pxi-collaborate-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-5px,-.6px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(-1.6px,-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-3px,-3px) scale(.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(.4px,.4px)}96%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCollaborate = forwardRef(function IconCollaborate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-collaborate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-collaborate ${className}` : "pxi pxi-collaborate",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.77 5.95A1.7 1.7 0 0 1 5.95 3.77L11.55 5.83A1.12 1.12 0 0 1 11.6 7.9L9.37 8.84A1 1 0 0 0 8.84 9.37L7.9 11.6A1.12 1.12 0 0 1 5.83 11.55Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20.23 18.05A1.7 1.7 0 0 1 18.05 20.23L12.45 18.17A1.12 1.12 0 0 1 12.4 16.1L14.63 15.16A1 1 0 0 0 15.16 14.63L16.1 12.4A1.12 1.12 0 0 1 18.17 12.45Z" })
        ]
      }
    )
  ] });
});
export {
  IconCollaborate
};

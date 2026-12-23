/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-garden{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-garden *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-garden .a{animation:pxi-garden-a 1.1s}@keyframes pxi-garden-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-52deg) scale(.8)}36%{transform:rotate(-52deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(16deg) scale(1.12)}78%{transform:rotate(-4deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-garden .b{animation:pxi-garden-b 1.1s}@keyframes pxi-garden-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(2px) rotate(58deg) scale(.8)}40%{transform:translateY(2px) rotate(58deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(-14deg) scale(1.12)}82%{transform:rotate(4deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-garden .s{animation:pxi-garden-s 1.1s}@keyframes pxi-garden-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.7)}38%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,1.08)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-garden .p{animation:pxi-garden-p 1.1s}@keyframes pxi-garden-p{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.98,1.03)}82%{transform:none}}}.pxi-garden .a{transform-box:view-box;transform-origin:12px 11px}.pxi-garden .b{transform-box:view-box;transform-origin:12px 8.5px}.pxi-garden .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-garden .s{transform-box:view-box;transform-origin:12px 15px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGarden = forwardRef(function IconGarden2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-garden", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-garden ${className}` : "pxi pxi-garden",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M6.5 15H17.5L16.4 19.6A2.5 2.5 0 0 1 14 21.5H10A2.5 2.5 0 0 1 7.6 19.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 15V9" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 11C12 7.6 9.5 5.5 5.25 5.5C5.25 9.4 7.8 11.4 12 11Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 8.5C12 5 14.2 2.75 18.5 2.5C18.6 6.6 16.2 8.9 12 8.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconGarden
};

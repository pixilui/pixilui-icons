/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-contract{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-contract *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contract .e{animation:pxi-contract-e 1.05s}@keyframes pxi-contract-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-8px,-2px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-6.5px,1px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translate(-5.4px,-3px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translate(-3.4px,1px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translate(1.6px,-3px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contract .s{animation:pxi-contract-s 1.05s}@keyframes pxi-contract-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contract .t{animation:pxi-contract-t 1.05s}@keyframes pxi-contract-t{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(1.6px)}90%{transform:none}}}.pxi-contract [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconContract = forwardRef(function IconContract2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-contract", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-contract ${className}` : "pxi pxi-contract",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M10.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25L4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 11.25M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8 9.5H9.75M8 13.25H12" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M7.75 17.6C8.5 16.4 9.4 16.4 9.5 17.4C9.6 18.4 10.5 18.3 11.25 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M19.42 12.56A1.4 1.4 0 0 1 21.4 12.56L21.84 13A1.4 1.4 0 0 1 21.84 14.98L17.45 19.37A0.5 0.5 0 0 1 17.23 19.5L14.84 20.17A0.5 0.5 0 0 1 14.23 19.56L14.9 17.17A0.5 0.5 0 0 1 15.03 16.95Z" })
        ]
      }
    )
  ] });
});
export {
  IconContract
};

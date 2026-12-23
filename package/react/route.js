/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-route{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-route *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-route .r{animation:pxi-route-r 1.05s}@keyframes pxi-route-r{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-route .a{animation:pxi-route-a 1.05s}@keyframes pxi-route-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.3)}16%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.35)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-route .b{animation:pxi-route-b 1.05s}@keyframes pxi-route-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}52%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.3)}88%{transform:scale(.96)}96%{transform:none}}}.pxi-route [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRoute = forwardRef(function IconRoute2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-route", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-route ${className}` : "pxi pxi-route",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 18.25a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M8 18.25H15.4A3.1 3.1 0 0 0 15.4 12H8.6A3.1 3.1 0 0 1 8.6 5.75H16" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16 5.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRoute
};

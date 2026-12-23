/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mustache{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mustache *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mustache .a{animation:pxi-mustache-a 1s}@keyframes pxi-mustache-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mustache .b{animation:pxi-mustache-b 1s}@keyframes pxi-mustache-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-mustache .a{transform-box:view-box;transform-origin:12px 11.5px}.pxi-mustache .b{transform-box:view-box;transform-origin:12px 11.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMustache = forwardRef(function IconMustache2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mustache", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mustache ${className}` : "pxi pxi-mustache",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 9.4C10.4 7.5 7.4 7.9 6 10.3C5 12 3.5 12.3 2.25 11.6C2.9 15.6 8.7 17.4 12 12.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 9.4C13.6 7.5 16.6 7.9 18 10.3C19 12 20.5 12.3 21.75 11.6C21.1 15.6 15.3 17.4 12 12.75" })
        ]
      }
    )
  ] });
});
export {
  IconMustache
};

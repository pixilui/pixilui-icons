/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fish{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fish *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fish .f{animation:pxi-fish-f 1.05s}@keyframes pxi-fish-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1.4px) scale(.92,1.06);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(7px) scale(1.1,.9);opacity:0}33%,38%{transform:translateX(-7px) scale(1.1,.9);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(1.2px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.2px) rotate(1deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fish .t{animation:pxi-fish-t 1.05s}@keyframes pxi-fish-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}10%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(1.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-fish .t{transform-box:view-box;transform-origin:7.5px 12px}.pxi-fish .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFish = forwardRef(function IconFish2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fish", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fish ${className}` : "pxi pxi-fish",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M7.5 12C9.4 8.4 12.2 6.5 15.25 6.5C18 6.5 20.3 8.6 21.75 12C20.3 15.4 18 17.5 15.25 17.5C12.2 17.5 9.4 15.6 7.5 12Z" }),
          /* @__PURE__ */ jsx("path", { d: "M16.95 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.25 11L17.26 11" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M7.5 12L2.75 7.5C3.6 10.5 3.6 13.5 2.75 16.5Z" })
        ] })
      }
    )
  ] });
});
export {
  IconFish
};

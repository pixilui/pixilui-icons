/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-butterfly{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-butterfly *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-butterfly .w{animation:pxi-butterfly-w 1.15s}@keyframes pxi-butterfly-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-1.8px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-1px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-butterfly .a{animation:pxi-butterfly-a 1.15s}@keyframes pxi-butterfly-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.2,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1.04,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-butterfly .b{animation:pxi-butterfly-b 1.15s}@keyframes pxi-butterfly-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.2,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1.04,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-butterfly .a{transform-box:view-box;transform-origin:12px 12px}.pxi-butterfly .b{transform-box:view-box;transform-origin:12px 12px}.pxi-butterfly .w{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconButterfly = forwardRef(function IconButterfly2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-butterfly", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-butterfly ${className}` : "pxi pxi-butterfly",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 7V18.5M12 7L10 4M12 7L14 4" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 9.75C9.75 5.75 6.25 4.5 3 5.25C2.75 9.5 5 12.75 8 13C5.5 13.75 5 16.25 6.5 18.5C9 19.5 11.5 17.5 12 14" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 9.75C14.25 5.75 17.75 4.5 21 5.25C21.25 9.5 19 12.75 16 13C18.5 13.75 19 16.25 17.5 18.5C15 19.5 12.5 17.5 12 14" })
        ] })
      }
    )
  ] });
});
export {
  IconButterfly
};

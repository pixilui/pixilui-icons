/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-skeleton{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-skeleton *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skeleton .a{animation:pxi-skeleton-a 1.2s}@keyframes pxi-skeleton-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.35);opacity:.3;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:scale(1.19);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.5);opacity:.5;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skeleton .b{animation:pxi-skeleton-b 1.2s}@keyframes pxi-skeleton-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.15,1);opacity:.3;animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.2,1);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(.4,1);opacity:.5;animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:scale(1);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skeleton .c{animation:pxi-skeleton-c 1.2s}@keyframes pxi-skeleton-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:scale(.15,1);opacity:.3;animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.1,1);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(.4,1);opacity:.5;animation-timing-function:cubic-bezier(.45,0,.2,1)}97%{transform:scale(1);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skeleton .f{animation:pxi-skeleton-f 1.2s}@keyframes pxi-skeleton-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-skeleton .b{transform-box:view-box;transform-origin:12.5px 9.75px}.pxi-skeleton .c{transform-box:view-box;transform-origin:6.5px 15.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSkeleton = forwardRef(function IconSkeleton2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-skeleton", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-skeleton ${className}` : "pxi pxi-skeleton",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 8.5A4.5 4.5 0 0 1 7 4L17 4A4.5 4.5 0 0 1 21.5 8.5L21.5 15.5A4.5 4.5 0 0 1 17 20L7 20A4.5 4.5 0 0 1 2.5 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.75 9.75a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.5 9.75H17.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M6.5 15.75H17.5" })
        ]
      }
    )
  ] });
});
export {
  IconSkeleton
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-book{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-book *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-book .c{animation:pxi-book-c .85s}@keyframes pxi-book-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-1.2px) rotate(-9deg)}40%{transform:translateY(-1.2px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.5px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-book .b{animation:pxi-book-b .85s}@keyframes pxi-book-b{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.4px) scale(1.02,.9)}84%{transform:none}}}.pxi-book .c{transform-box:view-box;transform-origin:4px 17px}.pxi-book .b{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBook = forwardRef(function IconBook2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-book", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-book ${className}` : "pxi pxi-book",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 18.75V6A3.5 3.5 0 0 1 7.5 2.5H20V16.25" }),
            /* @__PURE__ */ jsx("path", { d: "M9 7.25H15" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M20 16.25H6.6A2.6 2.6 0 0 0 6.6 21.5H20V16.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconBook
};

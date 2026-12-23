/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-recursion{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-recursion *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-recursion .a{animation:pxi-recursion-a 1.2s}@keyframes pxi-recursion-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-6deg) scale(.98);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(96deg) scale(.9)}60%{transform:rotate(88deg) scale(1)}72%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-recursion .b{animation:pxi-recursion-b 1.2s}@keyframes pxi-recursion-b{0%,10%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-98deg) scale(.84)}72%{transform:rotate(-88deg) scale(1)}84%{transform:rotate(-90deg)}100%{transform:rotate(-90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-recursion .c{animation:pxi-recursion-c 1.2s}@keyframes pxi-recursion-c{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(194deg) scale(1.12)}86%{transform:rotate(178deg)}96%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-recursion .a{transform-box:view-box;transform-origin:12px 12px}.pxi-recursion .b{transform-box:view-box;transform-origin:12px 12px}.pxi-recursion .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRecursion = forwardRef(function IconRecursion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-recursion", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-recursion ${className}` : "pxi pxi-recursion",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 7.5A5.5 5.5 0 0 1 7.5 2L16.5 2A5.5 5.5 0 0 1 22 7.5L22 16.5A5.5 5.5 0 0 1 16.5 22L7.5 22A5.5 5.5 0 0 1 2 16.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6 9.5A3.5 3.5 0 0 1 9.5 6L14.5 6A3.5 3.5 0 0 1 18 9.5L18 14.5A3.5 3.5 0 0 1 14.5 18L9.5 18A3.5 3.5 0 0 1 6 14.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.75 11.15A1.4 1.4 0 0 1 11.15 9.75L12.85 9.75A1.4 1.4 0 0 1 14.25 11.15L14.25 12.85A1.4 1.4 0 0 1 12.85 14.25L11.15 14.25A1.4 1.4 0 0 1 9.75 12.85Z" })
        ]
      }
    )
  ] });
});
export {
  IconRecursion
};

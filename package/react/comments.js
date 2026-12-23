/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-comments{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comments *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comments .a{animation:pxi-comments-a .95s}@keyframes pxi-comments-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.2);opacity:0}17%,18%{transform:rotate(-20deg) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}42%{transform:rotate(3deg) scale(1.1)}60%{transform:scale(.98)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comments .b{animation:pxi-comments-b .95s}@keyframes pxi-comments-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.2);opacity:0}17%,42%{transform:rotate(20deg) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}66%{transform:rotate(-3deg) scale(1.1)}84%{transform:scale(.98)}96%{transform:none}}}.pxi-comments .a{transform-box:view-box;transform-origin:3px 15px}.pxi-comments .b{transform-box:view-box;transform-origin:20.5px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconComments = forwardRef(function IconComments2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-comments", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-comments ${className}` : "pxi pxi-comments",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.25 6.5A3.75 3.75 0 0 1 6 2.75L12 2.75A3.75 3.75 0 0 1 15.75 6.5L15.75 8.75A3.75 3.75 0 0 1 12 12.5L6.88 12.5A1.2 1.2 0 0 0 6.19 12.72L3.83 14.39A1 1 0 0 1 2.25 13.57Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.75 8.4A3.4 3.4 0 0 1 21.75 11.75V20.1A.75 .75 0 0 1 20.5 20.7L17.75 18.5H12.25A3.75 3.75 0 0 1 8.75 16" })
        ]
      }
    )
  ] });
});
export {
  IconComments
};

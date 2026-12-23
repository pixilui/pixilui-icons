/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-archive{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-archive *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-archive .t{animation:pxi-archive-t .9s}@keyframes pxi-archive-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-2.4px) rotate(-9deg)}50%{transform:translateY(-2.4px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(.7px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-archive .l{animation:pxi-archive-l .9s}@keyframes pxi-archive-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(5px) scale(.6,1);opacity:0}17%,24%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}50%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-archive .b{animation:pxi-archive-b .9s}@keyframes pxi-archive-b{0%,62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.03,.95)}90%{transform:none}}}.pxi-archive .t{transform-box:view-box;transform-origin:20.5px 8.5px}.pxi-archive .b{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArchive = forwardRef(function IconArchive2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-archive", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-archive ${className}` : "pxi pxi-archive",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.25 8.5L4.25 16.5A4 4 0 0 0 8.25 20.5L15.75 20.5A4 4 0 0 0 19.75 16.5L19.75 8.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9.75 12.75H14.25" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M2.5 5.4A1.9 1.9 0 0 1 4.4 3.5L19.6 3.5A1.9 1.9 0 0 1 21.5 5.4L21.5 6.6A1.9 1.9 0 0 1 19.6 8.5L4.4 8.5A1.9 1.9 0 0 1 2.5 6.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconArchive
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-expand-vertical{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-expand-vertical *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-vertical .a{animation:pxi-expand-vertical-a .85s}@keyframes pxi-expand-vertical-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-vertical .b{animation:pxi-expand-vertical-b .85s}@keyframes pxi-expand-vertical-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-vertical .l{animation:pxi-expand-vertical-l .85s}@keyframes pxi-expand-vertical-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(0.6,1)}32%{transform:scale(0.6,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconExpandVertical = forwardRef(function IconExpandVertical2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-expand-vertical", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-expand-vertical ${className}` : "pxi pxi-expand-vertical",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M19.5 12L4.5 12" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 9.25L12 3.25M16 6.75L12.71 3.46A1 1 0 0 0 11.29 3.46L8 6.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 14.75L12 20.75M16 17.25L12.71 20.54A1 1 0 0 1 11.29 20.54L8 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconExpandVertical
};

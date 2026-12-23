/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dependency{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dependency *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dependency .a{animation:pxi-dependency-a .8s}@keyframes pxi-dependency-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-.9px);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(1px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-.2px)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dependency .c{animation:pxi-dependency-c .56s calc(var(--i)*70ms)}@keyframes pxi-dependency-c{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.5px) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateY(.1px)}}}.pxi-dependency .a{transform-box:view-box;transform-origin:12px 8.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDependency = forwardRef(function IconDependency2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dependency", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dependency ${className}` : "pxi pxi-dependency",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.5 4.65A1.9 1.9 0 0 1 10.4 2.75L13.6 2.75A1.9 1.9 0 0 1 15.5 4.65L15.5 6.85A1.9 1.9 0 0 1 13.6 8.75L10.4 8.75A1.9 1.9 0 0 1 8.5 6.85Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 8.75V16.5M4.75 16.5V14.25A2.25 2.25 0 0 1 7 12H17A2.25 2.25 0 0 1 19.25 14.25V16.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "0" }, d: "M2.5 19a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "1" }, d: "M9.75 19a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "2" }, d: "M17 19a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconDependency
};

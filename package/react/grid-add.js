/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-grid-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-grid-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grid-add .a{animation:pxi-grid-add-a .9s}@keyframes pxi-grid-add-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.2)}24%{transform:scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.16)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grid-add .b{animation:pxi-grid-add-b .9s}@keyframes pxi-grid-add-b{0%,4%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(.2)}32%{transform:scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.16)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grid-add .c{animation:pxi-grid-add-c .9s}@keyframes pxi-grid-add-c{0%,8%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:scale(.2)}40%{transform:scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.16)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grid-add .s{animation:pxi-grid-add-s .95s}@keyframes pxi-grid-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}44%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(8deg) scale(1.3)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGridAdd = forwardRef(function IconGridAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-grid-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-grid-add ${className}` : "pxi pxi-grid-add",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 5.3A2.3 2.3 0 0 1 5.3 3L7.95 3A2.3 2.3 0 0 1 10.25 5.3L10.25 7.95A2.3 2.3 0 0 1 7.95 10.25L5.3 10.25A2.3 2.3 0 0 1 3 7.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.75 5.3A2.3 2.3 0 0 1 16.05 3L18.7 3A2.3 2.3 0 0 1 21 5.3L21 7.95A2.3 2.3 0 0 1 18.7 10.25L16.05 10.25A2.3 2.3 0 0 1 13.75 7.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 16.05A2.3 2.3 0 0 1 5.3 13.75L7.95 13.75A2.3 2.3 0 0 1 10.25 16.05L10.25 18.7A2.3 2.3 0 0 1 7.95 21L5.3 21A2.3 2.3 0 0 1 3 18.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.4 13.8L17.4 21M13.8 17.4L21 17.4" })
        ]
      }
    )
  ] });
});
export {
  IconGridAdd
};

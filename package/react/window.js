/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-window{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-window *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-window .w{animation:pxi-window-w 1s}@keyframes pxi-window-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-7.4px)}52%{transform:translateY(-7.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.8px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-window .f{animation:pxi-window-f 1s}@keyframes pxi-window-f{0%,62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(.8px)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWindow = forwardRef(function IconWindow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-window", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-window ${className}` : "pxi pxi-window",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3.5 5.75A3 3 0 0 1 6.5 2.75L17.5 2.75A3 3 0 0 1 20.5 5.75L20.5 15.25A3 3 0 0 1 17.5 18.25L6.5 18.25A3 3 0 0 1 3.5 15.25ZM12 2.75V18.25" }),
          /* @__PURE__ */ jsx("path", { d: "M2.5 21.25H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M3.5 11.5H20.5" })
        ]
      }
    )
  ] });
});
export {
  IconWindow
};

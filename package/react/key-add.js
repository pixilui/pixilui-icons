/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-key-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-key-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-add .k{animation:pxi-key-add-k 1s}@keyframes pxi-key-add-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:rotate(22deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-6deg)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-add .s{animation:pxi-key-add-s 1s}@keyframes pxi-key-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}42%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(8deg) scale(1.4)}88%{transform:scale(.97)}}}.pxi-key-add .k{transform-box:view-box;transform-origin:8px 16px}.pxi-key-add .s{transform-box:view-box;transform-origin:5.5px 5.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKeyAdd = forwardRef(function IconKeyAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-key-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-key-add ${className}` : "pxi pxi-key-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.75 16a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11.1 12.9L20 4M16.25 7.75L19 10.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M5.5 3L5.5 8M3 5.5L8 5.5" })
        ]
      }
    )
  ] });
});
export {
  IconKeyAdd
};

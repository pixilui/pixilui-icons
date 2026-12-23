/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-accessibility{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-accessibility *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accessibility .w{animation:pxi-accessibility-w .95s}@keyframes pxi-accessibility-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accessibility .a{animation:pxi-accessibility-a .95s}@keyframes pxi-accessibility-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.5,-1)}24%{transform:scale(.5,-1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.1,1.6)}60%{transform:scale(1,1)}100%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accessibility .l{animation:pxi-accessibility-l .95s}@keyframes pxi-accessibility-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.4,.86)}24%{transform:scale(.4,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.7,.95);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:scale(.9,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-accessibility .r{animation:pxi-accessibility-r .95s}@keyframes pxi-accessibility-r{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.04)}84%{transform:none}}}.pxi-accessibility .l{transform-box:view-box;transform-origin:12px 10.6px}.pxi-accessibility .a{transform-box:view-box;transform-origin:12px 10.2px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAccessibility = forwardRef(function IconAccessibility2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-accessibility", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-accessibility ${className}` : "pxi pxi-accessibility",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.7 6.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 6.9L12.01 6.9" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M7.5 9.75C10.4 10.75 13.6 10.75 16.5 9.75" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M12 10.6V13.5L9.75 17.75M12 13.5L14.25 17.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAccessibility
};

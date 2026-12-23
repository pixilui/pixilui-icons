/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-signpost{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-signpost *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signpost .a{animation:pxi-signpost-a .9s}@keyframes pxi-signpost-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(-.96,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.08,1)}86%{transform:scale(.98,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signpost .b{animation:pxi-signpost-b .9s}@keyframes pxi-signpost-b{0%,10%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(-.96,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.08,1)}94%{transform:none}}}.pxi-signpost .a{transform-box:view-box;transform-origin:12px 7.25px}.pxi-signpost .b{transform-box:view-box;transform-origin:12px 15.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSignpost = forwardRef(function IconSignpost2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-signpost", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-signpost ${className}` : "pxi pxi-signpost",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.25V4M12 10.5V12.25M12 18.25V21.75M9 21.75H15" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.75 5.6A1.6 1.6 0 0 1 6.35 4L16.87 4A1 1 0 0 1 17.53 4.25L20.06 6.5A1 1 0 0 1 20.06 8L17.53 10.25A1 1 0 0 1 16.87 10.5L6.35 10.5A1.6 1.6 0 0 1 4.75 8.9Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M19.25 13.85A1.6 1.6 0 0 0 17.65 12.25L7.11 12.25A1 1 0 0 0 6.47 12.48L4.04 14.48A1 1 0 0 0 4.04 16.02L6.47 18.02A1 1 0 0 0 7.11 18.25L17.65 18.25A1.6 1.6 0 0 0 19.25 16.65Z" })
        ]
      }
    )
  ] });
});
export {
  IconSignpost
};

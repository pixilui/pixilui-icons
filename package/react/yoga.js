/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-yoga{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-yoga *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-yoga .w{animation:pxi-yoga-w 1.4s}@keyframes pxi-yoga-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-yoga .a{animation:pxi-yoga-a 1.4s}@keyframes pxi-yoga-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1.12,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:scale(.98);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-yoga .h{animation:pxi-yoga-h 1.4s}@keyframes pxi-yoga-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-yoga .m{animation:pxi-yoga-m 1.4s}@keyframes pxi-yoga-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:scale(1.04,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-yoga .a{transform-box:view-box;transform-origin:12px 17.75px}.pxi-yoga .m{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconYoga = forwardRef(function IconYoga2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-yoga", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-yoga ${className}` : "pxi pxi-yoga",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { className: "h", d: "M9.75 4.75a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M12 9C9.9 9 8.6 10.1 8.1 11.9L7 15.5L3.75 16.75M12 9C14.1 9 15.4 10.1 15.9 11.9L17 15.5L20.25 16.75" }),
            /* @__PURE__ */ jsx("path", { d: "M9.4 14V15.6L6.4 17.2A1.1 1.1 0 0 0 6.9 19.25H17.1A1.1 1.1 0 0 0 17.6 17.2L14.6 15.6V14" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4.5 22H19.5" })
        ]
      }
    )
  ] });
});
export {
  IconYoga
};

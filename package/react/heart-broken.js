/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heart-broken{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heart-broken *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart-broken .a{animation:pxi-heart-broken-a 1.15s}@keyframes pxi-heart-broken-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateX(.6px) scale(.95);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateX(-.8px) rotate(-10deg)}44%{transform:translateX(-.8px) rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(.4px) rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart-broken .b{animation:pxi-heart-broken-b 1.15s}@keyframes pxi-heart-broken-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateX(-.6px) scale(.95);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateX(.8px) rotate(10deg)}44%{transform:translateX(.8px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-.4px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-heart-broken .a{transform-box:view-box;transform-origin:12px 20.6px}.pxi-heart-broken .b{transform-box:view-box;transform-origin:12px 20.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeartBroken = forwardRef(function IconHeartBroken2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heart-broken", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heart-broken ${className}` : "pxi pxi-heart-broken",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 6C11 4.5 9.4 3.6 7.6 3.6C4.7 3.6 2.4 6 2.4 9.1C2.4 13.3 5.7 16.4 10.7 20.1C11.1 20.4 11.5 20.6 12 20.6" }),
            /* @__PURE__ */ jsx("path", { d: "M12 6L9.9 9.4L13.6 11.9L11.4 15.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 6C13 4.5 14.6 3.6 16.4 3.6C19.3 3.6 21.6 6 21.6 9.1C21.6 13.3 18.3 16.4 13.3 20.1C12.9 20.4 12.5 20.6 12 20.6" })
        ]
      }
    )
  ] });
});
export {
  IconHeartBroken
};

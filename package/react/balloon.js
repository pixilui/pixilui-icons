/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-balloon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-balloon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-balloon .b{animation:pxi-balloon-b 1.2s}@keyframes pxi-balloon-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(1.4px) scale(1.04,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(-1.8px) rotate(11deg) scale(.97,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.6px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.3px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-balloon .s{animation:pxi-balloon-s 1.2s}@keyframes pxi-balloon-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.4,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:scale(-1.2,1.35);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1.5,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-balloon .b{transform-box:view-box;transform-origin:12px 20px}.pxi-balloon .s{transform-box:view-box;transform-origin:12px 21.9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBalloon = forwardRef(function IconBalloon2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-balloon", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-balloon ${className}` : "pxi pxi-balloon",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 2.25C8.1 2.25 5.25 5.2 5.25 9C5.25 12.9 8.6 16.25 12 16.25C15.4 16.25 18.75 12.9 18.75 9C18.75 5.2 15.9 2.25 12 2.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 16.25L10.75 18H13.25ZM12 5.4A3.4 3.4 0 0 1 15.4 8.8" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 18C13.4 19.3 10.6 20.6 12 21.9" })
        ]
      }
    )
  ] });
});
export {
  IconBalloon
};

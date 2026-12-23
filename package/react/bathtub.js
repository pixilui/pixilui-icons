/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bathtub{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bathtub *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bathtub .t{animation:pxi-bathtub-t 1.05s}@keyframes pxi-bathtub-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bathtub .b{animation:pxi-bathtub-b .8s calc(var(--i)*130ms)}@keyframes pxi-bathtub-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(-4px) scale(1.4);opacity:0}25%,28%{transform:translateY(6px) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}74%{transform:translateY(-1px) scale(1.35)}100%{transform:translateY(0) scale(1)}}}.pxi-bathtub .t{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBathtub = forwardRef(function IconBathtub2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bathtub", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bathtub ${className}` : "pxi pxi-bathtub",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 12H21.5V13.25A5.75 5.75 0 0 1 15.75 19H8.25A5.75 5.75 0 0 1 2.5 13.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M6.75 18.75L6 21M17.25 18.75L18 21" }),
            /* @__PURE__ */ jsx("path", { d: "M5.25 12V5.25A2.5 2.5 0 0 1 10 4.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M12.6 8a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M17.15 5.25a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconBathtub
};

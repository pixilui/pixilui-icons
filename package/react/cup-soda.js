/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cup-soda{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cup-soda *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cup-soda .c{animation:pxi-cup-soda-c 1s}@keyframes pxi-cup-soda-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.86,1.03)}34%{transform:scale(.86,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.06,.97)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cup-soda .s{animation:pxi-cup-soda-s 1s}@keyframes pxi-cup-soda-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(3px) rotate(-8deg)}34%{transform:translateY(3px) rotate(-8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.4px) rotate(9deg)}74%{transform:rotate(-2deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cup-soda .b{animation:pxi-cup-soda-b .64s calc(var(--i)*130ms)}@keyframes pxi-cup-soda-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-7px) scale(1.4);opacity:0}23%,26%{transform:translateY(4px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}72%{transform:translateY(-1.2px) scale(1.7)}100%{transform:translateY(0) scale(1)}}}.pxi-cup-soda .c{transform-box:view-box;transform-origin:12px 21.5px}.pxi-cup-soda .s{transform-box:view-box;transform-origin:12px 8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCupSoda = forwardRef(function IconCupSoda2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cup-soda", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cup-soda ${className}` : "pxi pxi-cup-soda",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.25 8L6.6 19.2A2.5 2.5 0 0 0 9.1 21.5H14.9A2.5 2.5 0 0 0 17.4 19.2L18.75 8" }),
            /* @__PURE__ */ jsx("path", { d: "M3.75 8H20.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8L13.1 3.4A1.25 1.25 0 0 1 14.3 2.5H16.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M9.95 17a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.25 17L10.26 17" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M13.2 14a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.5 14L13.51 14" })
        ]
      }
    )
  ] });
});
export {
  IconCupSoda
};

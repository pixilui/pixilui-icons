/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-spray{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-spray *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spray .c{animation:pxi-spray-c .95s}@keyframes pxi-spray-c{0%{animation-timing-function:ease-in-out}7%{transform:translateY(-1px) rotate(15deg);animation-timing-function:ease-in-out}15%{transform:translateY(-1px) rotate(-13deg);animation-timing-function:ease-in-out}23%{transform:translateY(-1px) rotate(13deg);animation-timing-function:ease-in-out}31%{transform:rotate(-9deg);animation-timing-function:ease-in-out}40%{transform:none}48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(1px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(-1deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spray .n{animation:pxi-spray-n .95s}@keyframes pxi-spray-n{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1.6px)}72%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spray .m{animation:pxi-spray-m .42s calc(var(--i)*60ms)}@keyframes pxi-spray-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-3px) scale(.3);opacity:0}21%,70%{transform:translate(7px,1px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{opacity:1}90%{transform:translateX(-1px) scale(1.6)}100%{transform:translateX(0) scale(1)}}}.pxi-spray .c{transform-box:view-box;transform-origin:12.5px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSpray = forwardRef(function IconSpray2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-spray", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-spray ${className}` : "pxi pxi-spray",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.5 12.25A3 3 0 0 1 10.5 9.25L14.5 9.25A3 3 0 0 1 17.5 12.25L17.5 18.75A3 3 0 0 1 14.5 21.75L10.5 21.75A3 3 0 0 1 7.5 18.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10 9.25V7.5A1.5 1.5 0 0 1 11.5 6H13.5A1.5 1.5 0 0 1 15 7.5V9.25" }),
            /* @__PURE__ */ jsx("path", { className: "n", d: "M12.5 6V3.75" }),
            /* @__PURE__ */ jsx("path", { d: "M7.5 14H17.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "m", style: { "--i": "0" }, d: "M7.95 3.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.25 3.75L8.26 3.75" }),
          /* @__PURE__ */ jsx("path", { className: "m", style: { "--i": "1" }, d: "M4.45 2.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.75 2.25L4.76 2.25" }),
          /* @__PURE__ */ jsx("path", { className: "m", style: { "--i": "2" }, d: "M4.45 5.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.75 5.75L4.76 5.75" })
        ]
      }
    )
  ] });
});
export {
  IconSpray
};

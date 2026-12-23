/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-typewriter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-typewriter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-typewriter .c{animation:pxi-typewriter-c 1.1s}@keyframes pxi-typewriter-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(3px);animation-timing-function:steps(1)}24%{transform:translateX(1.5px);animation-timing-function:steps(1)}34%{transform:translateX(0);animation-timing-function:steps(1)}44%{transform:translateX(-1.5px);animation-timing-function:steps(1)}54%{transform:translateX(-3px)}60%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.4px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-typewriter .a{animation:pxi-typewriter-a 1.1s}@keyframes pxi-typewriter-a{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-1px)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-typewriter .k{animation:pxi-typewriter-k .33s calc(var(--i)*110ms)}@keyframes pxi-typewriter-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(1.4px) scale(1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}65%{transform:translateY(1.4px) scale(1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-typewriter .b{animation:pxi-typewriter-b 1.1s}@keyframes pxi-typewriter-b{0%{animation-timing-function:ease-in-out}14%{transform:translateY(.6px);animation-timing-function:ease-in-out}24%{transform:none;animation-timing-function:ease-in-out}34%{transform:translateY(.6px);animation-timing-function:ease-in-out}44%{transform:none;animation-timing-function:ease-in-out}54%{transform:translateY(.6px);animation-timing-function:ease-in-out}64%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTypewriter = forwardRef(function IconTypewriter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-typewriter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-typewriter ${className}` : "pxi pxi-typewriter",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { className: "a", d: "M7 11.25V4.75A2 2 0 0 1 9 2.75H15A2 2 0 0 1 17 4.75V11.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10 6.5H14" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 11.25H21.75M4 11.25V17.75A3 3 0 0 0 7 20.75H17A3 3 0 0 0 20 17.75V11.25" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M7.7 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 16L8.01 16" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M11.7 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 16L12.01 16" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "2" }, d: "M15.7 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16 16L16.01 16" })
        ]
      }
    )
  ] });
});
export {
  IconTypewriter
};

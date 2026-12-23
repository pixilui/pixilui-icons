/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tab-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tab-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tab-key .a{animation:pxi-tab-key-a .9s}@keyframes pxi-tab-key-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(3px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(-8px);opacity:0}33%{transform:translateX(10px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}60%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateX(.4px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tab-key .b{animation:pxi-tab-key-b .9s}@keyframes pxi-tab-key-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-3px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(8px);opacity:0}33%{transform:translateX(-10px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}60%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateX(-.4px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tab-key .s{animation:pxi-tab-key-s .9s}@keyframes pxi-tab-key-s{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-1.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tab-key .t{animation:pxi-tab-key-t .9s}@keyframes pxi-tab-key-t{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.3px)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTabKey = forwardRef(function IconTabKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tab-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tab-key ${className}` : "pxi pxi-tab-key",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5 7.5H20.5M8.5 4L5.57 6.93A0.8 0.8 0 0 0 5.57 8.07L8.5 11" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.75 3.75V11.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M19 16.5H3.5M15.5 13L18.43 15.93A0.8 0.8 0 0 1 18.43 17.07L15.5 20" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M21.25 12.75V20.25" })
        ]
      }
    )
  ] });
});
export {
  IconTabKey
};

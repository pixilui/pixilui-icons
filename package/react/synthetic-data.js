/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-synthetic-data{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-synthetic-data *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-synthetic-data .b{animation:pxi-synthetic-data-b 1.05s}@keyframes pxi-synthetic-data-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-6.5px,6px);opacity:0}34%{transform:translate(-6.5px,6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}66%{transform:translate(.8px,-.8px);stroke-dashoffset:0}84%{transform:translate(0,0);stroke-dashoffset:0}100%{stroke-dashoffset:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-synthetic-data .a{animation:pxi-synthetic-data-a 1.05s}@keyframes pxi-synthetic-data-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.05)}34%{transform:scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.94)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-synthetic-data .s{animation:pxi-synthetic-data-s 1.05s}@keyframes pxi-synthetic-data-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:rotate(-60deg) scale(.5)}36%{transform:rotate(-60deg) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(96deg) scale(1.2)}84%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-synthetic-data .b{stroke-dasharray:2.68 2.15}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSyntheticData = forwardRef(function IconSyntheticData2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-synthetic-data", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-synthetic-data ${className}` : "pxi pxi-synthetic-data",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 12.75A3.25 3.25 0 0 1 5.75 9.5L10.75 9.5A3.25 3.25 0 0 1 14 12.75L14 18.25A3.25 3.25 0 0 1 10.75 21.5L5.75 21.5A3.25 3.25 0 0 1 2.5 18.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10 6V5.75A3.25 3.25 0 0 1 13.25 2.5H18.25A3.25 3.25 0 0 1 21.5 5.75V11.25A3.25 3.25 0 0 1 18.25 14.5H17.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.25 12Q9.09 14.66 11.75 15.5Q9.09 16.34 8.25 19Q7.41 16.34 4.75 15.5Q7.41 14.66 8.25 12Z" })
        ]
      }
    )
  ] });
});
export {
  IconSyntheticData
};

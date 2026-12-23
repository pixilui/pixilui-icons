/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-repository{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-repository *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repository .b{animation:pxi-repository-b .85s}@keyframes pxi-repository-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewY(5deg) scale(.8,1)}36%{transform:skewY(5deg) scale(.8,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:skewY(-1.5deg) scale(1.04,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repository .t{animation:pxi-repository-t .85s}@keyframes pxi-repository-t{0%,16%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{stroke-dashoffset:-1;opacity:1}26.1%,50%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}51%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repository .r{animation:pxi-repository-r .85s}@keyframes pxi-repository-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.4px) scale(.8,.35)}50%{transform:scale(1,.35);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:scale(1,1.25);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1,.94)}}}.pxi-repository [pathLength]{stroke-dasharray:1}.pxi-repository .b{transform-box:view-box;transform-origin:4px 12px}.pxi-repository .r{transform-box:view-box;transform-origin:12.25px 16.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRepository = forwardRef(function IconRepository2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-repository", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-repository ${className}` : "pxi pxi-repository",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M20 17.25V4.5A2.25 2.25 0 0 0 17.75 2.25H7.25A3.25 3.25 0 0 0 4 5.5V18.5A3 3 0 0 0 7 21.5H8.5M4 18.75A2.75 2.75 0 0 1 6.75 16.25H20V19.25A2.25 2.25 0 0 1 17.75 21.5H16" }),
            /* @__PURE__ */ jsx("path", { className: "t", pathLength: "1", d: "M8.75 6.75H13.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M10.25 16.25V22L12.25 20.5L14.25 22V16.25" })
        ]
      }
    )
  ] });
});
export {
  IconRepository
};

/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dollar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dollar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dollar .s{animation:pxi-dollar-s .9s}@keyframes pxi-dollar-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dollar .a{animation:pxi-dollar-a .9s}@keyframes pxi-dollar-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1.6px)}24%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dollar .b{animation:pxi-dollar-b .9s}@keyframes pxi-dollar-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(1,0)}58%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,1.4)}92%{transform:none}}}.pxi-dollar [pathLength]{stroke-dasharray:1}.pxi-dollar .b{transform-box:view-box;transform-origin:12px 19.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDollar = forwardRef(function IconDollar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dollar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dollar ${className}` : "pxi pxi-dollar",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M17 7.5C16.4 5.7 14.5 4.75 12 4.75C9 4.75 6.9 6.1 6.9 8.3C6.9 13.4 17.5 10.6 17.5 15.7C17.5 17.9 15.2 19.25 12 19.25C9.3 19.25 7.2 18.2 6.5 16.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 2.25V4.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 19.25V21.75" })
        ]
      }
    )
  ] });
});
export {
  IconDollar
};

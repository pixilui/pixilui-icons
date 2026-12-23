/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-trophy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-trophy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trophy .t{animation:pxi-trophy-t .9s}@keyframes pxi-trophy-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.5px) scale(1.02,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(-2px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-2px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateY(.5px) rotate(0deg) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:translateY(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trophy .b{animation:pxi-trophy-b .9s}@keyframes pxi-trophy-b{0%,70%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.05,.85)}96%{transform:none}}}.pxi-trophy .t{transform-box:view-box;transform-origin:12px 17.75px}.pxi-trophy .b{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrophy = forwardRef(function IconTrophy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-trophy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-trophy ${className}` : "pxi pxi-trophy",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M7 3.25H17V9.5A5 5 0 0 1 7 9.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7 5.25H4.5A1.5 1.5 0 0 0 3 6.75A4.5 4.5 0 0 0 7.4 11.25M17 5.25H19.5A1.5 1.5 0 0 1 21 6.75A4.5 4.5 0 0 1 16.6 11.25" }),
            /* @__PURE__ */ jsx("path", { d: "M12 14.5V17.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8 21.25A4 3.5 0 0 1 16 21.25ZM6.5 21.25H17.5" })
        ]
      }
    )
  ] });
});
export {
  IconTrophy
};

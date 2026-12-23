/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cherry-pick{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cherry-pick *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .k{animation:pxi-cherry-pick-k 1.2s}@keyframes pxi-cherry-pick-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(7.8px)}46%{transform:translateY(7.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(-1px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(0) rotate(2deg)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .c{animation:pxi-cherry-pick-c 1.2s}@keyframes pxi-cherry-pick-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.2,1)}34%{transform:scale(1.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.94,1)}80%{transform:scale(.94,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .n{animation:pxi-cherry-pick-n 1.2s}@keyframes pxi-cherry-pick-n{0%{opacity:1;animation-timing-function:steps(1)}1%{opacity:1}12%{transform:scale(.4);opacity:0}26%{transform:scale(.4);opacity:0;animation-timing-function:steps(1)}34%{transform:scale(1);opacity:1}100%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cherry-pick .l{animation:pxi-cherry-pick-l 1.2s}@keyframes pxi-cherry-pick-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(.8px) scale(1.03,1)}64%{transform:none}}}.pxi-cherry-pick .k{transform-box:view-box;transform-origin:12px 2px}.pxi-cherry-pick .c{transform-box:view-box;transform-origin:12px 4.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCherryPick = forwardRef(function IconCherryPick2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cherry-pick", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cherry-pick ${className}` : "pxi pxi-cherry-pick",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { className: "c", d: "M12 2V4.5M7.25 11.5V9.25A4.75 4.75 0 0 1 16.75 9.25V11.5" }),
            /* @__PURE__ */ jsx("path", { className: "n", d: "M9.75 11a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.25 19H7.75M16.25 19H21.75" })
        ]
      }
    )
  ] });
});
export {
  IconCherryPick
};

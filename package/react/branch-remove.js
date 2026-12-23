/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-branch-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-branch-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-remove .s{animation:pxi-branch-remove-s .9s}@keyframes pxi-branch-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-2px) rotate(-20deg) scale(1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(1px) rotate(90deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(90deg) scale(1.15)}74%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-remove .l{animation:pxi-branch-remove-l .9s}@keyframes pxi-branch-remove-l{0%,30%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(1px);opacity:1}56%{transform:translateY(8px) rotate(24deg);opacity:0}57%,64%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}65%{opacity:1}88%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-remove .a{animation:pxi-branch-remove-a .9s}@keyframes pxi-branch-remove-a{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.12)}80%{transform:none}}}.pxi-branch-remove [pathLength]{stroke-dasharray:1}.pxi-branch-remove .l{transform-box:view-box;transform-origin:6px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBranchRemove = forwardRef(function IconBranchRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-branch-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-branch-remove ${className}` : "pxi pxi-branch-remove",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M6 8L6 16" }),
          /* @__PURE__ */ jsx("path", { d: "M3.25 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.25 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6 16A7 7 0 0 1 12 11.5C14.5 11.3 17 10.9 17.75 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.75 2.5L20.25 7M20.25 2.5L15.75 7" })
        ]
      }
    )
  ] });
});
export {
  IconBranchRemove
};

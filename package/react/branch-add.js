/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-branch-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-branch-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-add .l{animation:pxi-branch-add-l .9s}@keyframes pxi-branch-add-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-add .a{animation:pxi-branch-add-a .9s}@keyframes pxi-branch-add-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.6)}22%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.3)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-add .t{animation:pxi-branch-add-t .9s}@keyframes pxi-branch-add-t{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.25)}44%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-branch-add .s{animation:pxi-branch-add-s .9s}@keyframes pxi-branch-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:rotate(180deg) scale(0)}48%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(10deg) scale(1.35)}92%{transform:scale(.98)}}}.pxi-branch-add [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBranchAdd = forwardRef(function IconBranchAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-branch-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-branch-add ${className}` : "pxi pxi-branch-add",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M6 8L6 16" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M3.25 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.25 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6 16A7 7 0 0 1 12 11.5C14.5 11.3 17 10.9 17.75 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18 2.25L18 7.75M15.25 5L20.75 5" })
        ]
      }
    )
  ] });
});
export {
  IconBranchAdd
};

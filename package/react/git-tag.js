/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-tag{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-tag *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-tag .t{animation:pxi-git-tag-t 1s}@keyframes pxi-git-tag-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1.4px) rotate(14deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(5px) rotate(26deg);opacity:0}35%{transform:translateX(5px) rotate(-24deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}60%{transform:translateX(-1px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-tag .n{animation:pxi-git-tag-n 1s}@keyframes pxi-git-tag-n{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.18);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-tag .l{animation:pxi-git-tag-l 1s}@keyframes pxi-git-tag-l{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}.pxi-git-tag .t{transform-box:view-box;transform-origin:10.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitTag = forwardRef(function IconGitTag2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-tag", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-tag ${className}` : "pxi pxi-git-tag",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.25 2.5V9.5M5.25 14.5V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M2.75 12a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.69 12.63A1.1 1.1 0 0 1 10.69 11.37L13.27 7.68A1.6 1.6 0 0 1 14.58 7L19.15 7A2.6 2.6 0 0 1 21.75 9.6L21.75 14.4A2.6 2.6 0 0 1 19.15 17L14.58 17A1.6 1.6 0 0 1 13.27 16.32Z" }),
            /* @__PURE__ */ jsx("path", { d: "M14.2 12a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM14.9 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.2 12L15.21 12" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconGitTag
};

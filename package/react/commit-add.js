/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-commit-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-commit-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-commit-add .n{animation:pxi-commit-add-n .95s}@keyframes pxi-commit-add-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.62)}30%{transform:scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-commit-add .p{animation:pxi-commit-add-p .95s}@keyframes pxi-commit-add-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(-90deg) scale(.2);opacity:0}34%{transform:rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:rotate(8deg) scale(1.12)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-commit-add .l{animation:pxi-commit-add-l .95s}@keyframes pxi-commit-add-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.86,1)}30%{transform:scale(.86,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.05,1)}78%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCommitAdd = forwardRef(function IconCommitAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-commit-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-commit-add ${className}` : "pxi pxi-commit-add",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M1.75 12H6.25M17.75 12H22.25" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M6.25 12a5.75 5.75 0 1 1 11.5 0a5.75 5.75 0 1 1 -11.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M12 9.6L12 14.4M9.6 12L14.4 12" })
        ]
      }
    )
  ] });
});
export {
  IconCommitAdd
};

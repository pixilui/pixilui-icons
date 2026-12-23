/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-git{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-git *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-git .w{animation:pxi-brand-git-w 1.05s}@keyframes pxi-brand-git-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-14deg)}26%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-4deg)}92%{transform:none}}}.pxi-brand-git .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-git path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-git path{fill:#F03C2E}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGit = forwardRef(function IconBrandGit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-git", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-brand-git ${className}` : "pxi pxi-brand-git",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12.91 21.62A1.28 1.28 0 0 1 11.09 21.62L2.38 12.91A1.28 1.28 0 0 1 2.38 11.09L8.37 5.1L10.65 7.38A1.54 1.54 0 0 0 11.45 9.32V14.87A1.54 1.54 0 1 0 12.73 14.87V9.46L14.82 11.55A1.54 1.54 0 1 0 15.73 10.65L13.54 8.45A1.54 1.54 0 0 0 11.55 6.47L9.28 4.19L11.09 2.38A1.28 1.28 0 0 1 12.91 2.38L21.62 11.09A1.28 1.28 0 0 1 21.62 12.91Z" })
      }
    )
  ] });
});
export {
  IconBrandGit
};

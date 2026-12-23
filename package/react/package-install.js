/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-package-install{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-package-install *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-install .a{animation:pxi-package-install-a 1s}@keyframes pxi-package-install-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(7px) scale(.8);opacity:0}37%{transform:translateY(-6px) scale(1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}70%{transform:translateY(.9px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-install .l{animation:pxi-package-install-l 1s}@keyframes pxi-package-install-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:rotate(-40deg)}44%{transform:rotate(-40deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(8deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-install .r{animation:pxi-package-install-r 1s}@keyframes pxi-package-install-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:rotate(40deg)}44%{transform:rotate(40deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(-8deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-install .b{animation:pxi-package-install-b 1s}@keyframes pxi-package-install-b{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(1px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.3px)}82%{transform:none}}}.pxi-package-install .l{transform-box:view-box;transform-origin:4px 11.5px}.pxi-package-install .r{transform-box:view-box;transform-origin:20px 11.5px}.pxi-package-install .b{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPackageInstall = forwardRef(function IconPackageInstall2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-package-install", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-package-install ${className}` : "pxi pxi-package-install",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4 11.5V17.75A3.25 3.25 0 0 0 7.25 21H16.75A3.25 3.25 0 0 0 20 17.75V11.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M4 11.5L1.75 8.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M20 11.5L22.25 8.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 2.5L12 14.75M8.6 12.1L11.72 15.22A0.4 0.4 0 0 0 12.28 15.22L15.4 12.1" })
        ]
      }
    )
  ] });
});
export {
  IconPackageInstall
};

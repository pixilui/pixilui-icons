/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-check .k{animation:pxi-folder-check-k .8s}@keyframes pxi-folder-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}27%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-check .f{animation:pxi-folder-check-f .8s}@keyframes pxi-folder-check-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(3deg)}30%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(2deg)}84%{transform:rotate(-.5deg)}}}.pxi-folder-check [pathLength]{stroke-dasharray:1}.pxi-folder-check .f{transform-box:view-box;transform-origin:5px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderCheck = forwardRef(function IconFolderCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-check ${className}` : "pxi pxi-folder-check",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M8.58 13.99L10.74 16.07A0.4 0.4 0 0 0 11.32 16.03L15.42 11.05" })
        ] })
      }
    )
  ] });
});
export {
  IconFolderCheck
};

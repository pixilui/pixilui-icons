/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-shared{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-shared *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-shared .h{animation:pxi-folder-shared-h .9s}@keyframes pxi-folder-shared-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(6px) scale(.5);opacity:0}26%{transform:translateY(6px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}48%{transform:translateY(-.8px)}60%{transform:translate(-1.1px,-.1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translate(1.1px,-.1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-shared .b{animation:pxi-folder-shared-b .9s}@keyframes pxi-folder-shared-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,0)}24%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1,1.15)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-shared .f{animation:pxi-folder-shared-f .9s}@keyframes pxi-folder-shared-f{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.01,1.03)}62%{transform:none}}}.pxi-folder-shared .b{transform-box:view-box;transform-origin:12px 20.25px}.pxi-folder-shared .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderShared = forwardRef(function IconFolderShared2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-shared", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-shared ${className}` : "pxi pxi-folder-shared",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.9 20.25V19.4A4.1 3.6 0 0 1 16.1 19.4V20.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10 12.3a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconFolderShared
};

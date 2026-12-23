/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-clock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-clock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-clock .m{animation:pxi-folder-clock-m 1.05s}@keyframes pxi-folder-clock-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(748deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(715deg)}94%{transform:rotate(720deg)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-clock .h{animation:pxi-folder-clock-h 1.05s}@keyframes pxi-folder-clock-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(64deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(-5deg)}100%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-clock .f{animation:pxi-folder-clock-f 1.05s}@keyframes pxi-folder-clock-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-2deg)}94%{transform:none}}}.pxi-folder-clock .m{transform-box:view-box;transform-origin:17px 16.25px}.pxi-folder-clock .h{transform-box:view-box;transform-origin:17px 16.25px}.pxi-folder-clock .f{transform-box:view-box;transform-origin:2.5px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderClock = forwardRef(function IconFolderClock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-clock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-clock ${className}` : "pxi pxi-folder-clock",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M10 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16L2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L19 7A2.5 2.5 0 0 1 21.5 9.5L21.5 9.5" }),
          /* @__PURE__ */ jsx("path", { d: "M12.25 16.25a4.75 4.75 0 1 1 9.5 0a4.75 4.75 0 1 1 -9.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M17 13.75V16.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M17 16.25L18.75 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconFolderClock
};

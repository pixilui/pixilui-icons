/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-remove .u{animation:pxi-file-remove-u .8s}@keyframes pxi-file-remove-u{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}38%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-remove .v{animation:pxi-file-remove-v .8s}@keyframes pxi-file-remove-v{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-remove .p{animation:pxi-file-remove-p .8s}@keyframes pxi-file-remove-p{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateX(.7px) rotate(1.5deg)}42%{transform:translateX(.7px) rotate(1.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(-.9px) rotate(-2deg)}72%{transform:translateX(.3px) rotate(.5deg)}}}.pxi-file-remove [pathLength]{stroke-dasharray:1}.pxi-file-remove .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileRemove = forwardRef(function IconFileRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-remove ${className}` : "pxi pxi-file-remove",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "u", pathLength: "1", d: "M9.4 12.4L14.6 17.6" }),
          /* @__PURE__ */ jsx("path", { className: "v", pathLength: "1", d: "M14.6 12.4L9.4 17.6" })
        ] })
      }
    )
  ] });
});
export {
  IconFileRemove
};

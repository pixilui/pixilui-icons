/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-zip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-zip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-zip .z{animation:pxi-folder-zip-z 1s}@keyframes pxi-folder-zip-z{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-5.6px)}32%{transform:translateY(-5.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-zip .f{animation:pxi-folder-zip-f 1s}@keyframes pxi-folder-zip-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.05,1.03)}34%{transform:scale(1.05,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.93,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.01)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-zip .t{animation:pxi-folder-zip-t 1s}@keyframes pxi-folder-zip-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1,.2);opacity:0}44%{transform:scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}66%{transform:scale(1,1.15)}84%{transform:none}}}.pxi-folder-zip .t{transform-box:view-box;transform-origin:16px 7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderZip = forwardRef(function IconFolderZip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-zip", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-zip ${className}` : "pxi pxi-folder-zip",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M16 7V8.5M16 10.75V12" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M14.6 14.85A1.1 1.1 0 0 1 15.7 13.75L16.3 13.75A1.1 1.1 0 0 1 17.4 14.85L17.4 16.4A1.1 1.1 0 0 1 16.3 17.5L15.7 17.5A1.1 1.1 0 0 1 14.6 16.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconFolderZip
};

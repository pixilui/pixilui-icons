/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-user{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-user *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-user .h{animation:pxi-folder-user-h .95s}@keyframes pxi-folder-user-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(7px) scale(.4);opacity:0}30%{transform:translateY(7px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}54%{transform:translateY(-3px) scale(1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}70%{transform:translateY(.6px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-user .b{animation:pxi-folder-user-b .95s}@keyframes pxi-folder-user-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.4,0)}26%{transform:scale(.4,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.15,1.35)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-user .f{animation:pxi-folder-user-f .95s}@keyframes pxi-folder-user-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-3deg) scale(.96)}30%{transform:rotate(-3deg) scale(.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(2deg)}74%{transform:none}}}.pxi-folder-user .b{transform-box:view-box;transform-origin:17px 20.75px}.pxi-folder-user .f{transform-box:view-box;transform-origin:2.5px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderUser = forwardRef(function IconFolderUser2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-user", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-user ${className}` : "pxi pxi-folder-user",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M10.5 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16L2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L18.5 7A3 3 0 0 1 21.5 10L21.5 10" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M14.9 13.75a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.9 20.75C12.9 18.9 14.6 17.9 17 17.9C19.4 17.9 21.1 18.9 21.1 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconFolderUser
};

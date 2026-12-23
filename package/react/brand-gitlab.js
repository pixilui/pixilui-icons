/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-gitlab{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-gitlab *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-gitlab .w{animation:pxi-brand-gitlab-w .95s}@keyframes pxi-brand-gitlab-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.6px) scale(1.08,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-2.4px) scale(.95,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(.4px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}}.pxi-brand-gitlab .w{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-gitlab path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-gitlab path{fill:#FC6D26}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGitlab = forwardRef(function IconBrandGitlab2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-gitlab", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-gitlab ${className}` : "pxi pxi-brand-gitlab",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M21.67 9.99L21.64 9.92L18.92 2.82A.71 .71 0 0 0 18.64 2.48A.73 .73 0 0 0 17.8 2.52A.75 .75 0 0 0 17.56 2.89L15.72 8.52H8.28L6.44 2.89A.72 .72 0 0 0 6.2 2.52A.73 .73 0 0 0 5.37 2.48A.72 .72 0 0 0 5.09 2.82L2.36 9.92L2.33 9.99A5.05 5.05 0 0 0 4.01 15.83L4.02 15.84L4.04 15.86L8.19 18.96L10.24 20.52L11.49 21.46A.84 .84 0 0 0 12.51 21.46L13.76 20.52L15.81 18.96L19.98 15.84L19.99 15.83A5.06 5.06 0 0 0 21.67 9.99" })
      }
    )
  ] });
});
export {
  IconBrandGitlab
};

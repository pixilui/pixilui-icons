/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-school{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-school *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-school .f{animation:pxi-school-f 1.05s}@keyframes pxi-school-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0,1)}30%{transform:translateY(2.4px) scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(0) skewY(-8deg) scale(1.25,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewY(7deg) scale(.9,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-school .p{animation:pxi-school-p 1.05s}@keyframes pxi-school-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,.1)}24%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,1.15)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-school .m{animation:pxi-school-m 1.05s}@keyframes pxi-school-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.08,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.97,1.09)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-school .c{animation:pxi-school-c 1.05s}@keyframes pxi-school-c{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.18)}56%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.12)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-school .w{animation:pxi-school-w 1.05s}@keyframes pxi-school-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.04,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.98,1.1)}64%{transform:none}}}.pxi-school .f{transform-box:view-box;transform-origin:12px 3.25px}.pxi-school .p{transform-box:view-box;transform-origin:12px 6.25px}.pxi-school .m{transform-box:view-box;transform-origin:12px 21px}.pxi-school .w{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSchool = forwardRef(function IconSchool2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-school", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-school ${className}` : "pxi pxi-school",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M7 12.5H4.75A2.25 2.25 0 0 0 2.5 14.75V21H21.5V14.75A2.25 2.25 0 0 0 19.25 12.5H17" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7 21L7 10.48A1.4 1.4 0 0 1 7.6 9.33L11.43 6.65A1 1 0 0 1 12.57 6.65L16.4 9.33A1.4 1.4 0 0 1 17 10.48L17 21" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10.3 12a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M10.25 21V18.25H13.75V21" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M12 6.25V2.25" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 2.25H15.5V4.25H12" })
        ]
      }
    )
  ] });
});
export {
  IconSchool
};

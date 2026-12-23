/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-reddit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-reddit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-reddit .h{animation:pxi-brand-reddit-h 1.1s}@keyframes pxi-brand-reddit-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.6px) scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-2px) rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.3px) scale(1.04,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.8px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}82%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-reddit .e{animation:pxi-brand-reddit-e 1.1s}@keyframes pxi-brand-reddit-e{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:none}}}.pxi-brand-reddit .h{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-reddit path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-reddit path{fill:#FF4500}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandReddit = forwardRef(function IconBrandReddit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-reddit", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-reddit ${className}` : "pxi pxi-brand-reddit",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 2C6.478 2 2 6.478 2 12C2 14.762 3.119 17.262 4.929 19.071L3.024 20.976A.6 .6 0 0 0 3.448 22H12C17.523 22 22 17.523 22 12S17.523 2 12 2M15.657 4.666A1.666 1.666 0 1 1 14.034 6.716V6.718A1.975 1.975 0 0 0 12.341 8.668V8.674C13.821 8.73 15.174 9.147 16.246 9.81A2.335 2.335 0 1 1 18.669 13.771C18.596 16.484 15.638 18.668 12.005 18.668C8.371 18.668 5.418 16.487 5.34 13.776A2.333 2.333 0 0 1 6.331 9.326C6.868 9.326 7.363 9.507 7.758 9.813C8.82 9.155 10.158 8.737 11.624 8.676V8.667A2.692 2.692 0 0 1 14.024 5.995A1.667 1.667 0 0 1 15.657 4.666M12.005 14.99C11.193 14.99 10.416 15.03 9.697 15.102A.185 .185 0 0 0 9.544 15.357A2.667 2.667 0 0 0 12.005 16.993A2.667 2.667 0 0 0 14.466 15.357A.185 .185 0 0 0 14.312 15.102A23.333 23.333 0 0 0 12.005 14.99" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.919 11.646C8.266 11.646 7.703 12.296 7.664 13.143S8.197 14.334 8.852 14.334S9.995 14.027 10.034 13.18S9.573 11.646 8.919 11.646M15.091 11.646C14.436 11.646 13.937 12.332 13.976 13.18S14.504 14.334 15.157 14.334C15.812 14.334 16.385 13.99 16.346 13.143C16.307 12.296 15.745 11.646 15.091 11.646" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandReddit
};

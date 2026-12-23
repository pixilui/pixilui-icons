/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-posthog{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-posthog *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-posthog .h{animation:pxi-brand-posthog-h 1.05s}@keyframes pxi-brand-posthog-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.5px) scale(1.08,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-2.8px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(.3px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-1.2px) rotate(4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-posthog .s{animation:pxi-brand-posthog-s .56s calc(var(--i)*80ms)}@keyframes pxi-brand-posthog-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translate(-1.1px,-1.1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translate(.3px,.3px)}100%{transform:none}}}.pxi-brand-posthog .h{transform-box:view-box;transform-origin:18.5px 17.5px}.pxi-brand-posthog path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPosthog = forwardRef(function IconBrandPosthog2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-posthog", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-posthog ${className}` : "pxi pxi-brand-posthog",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M10.21 14.08L6.17 10.04L2.71 6.58A.42 .42 0 0 0 2 6.88V9.03A.42 .42 0 0 0 2.12 9.33L6.17 13.37L6.29 13.49L10.21 17.42L10.33 17.54V17.5Q10.42 17.54 10.51 17.54H12.66A.42 .42 0 0 0 12.96 16.83Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "3" }, d: "M10.21 9.92L6.88 6.58A.41 .41 0 0 0 6.54 6.46A.43 .43 0 0 0 6.24 6.64A.42 .42 0 0 0 6.17 6.88V9.03A.42 .42 0 0 0 6.29 9.33L13.79 16.83A.42 .42 0 0 0 14.5 16.53V14.38A.42 .42 0 0 0 14.38 14.08Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "4" }, d: "M11.04 6.58A.42 .42 0 0 0 10.33 6.88V9.03A.42 .42 0 0 0 10.46 9.33L13.79 12.66A.42 .42 0 0 0 14.5 12.37V10.21A.42 .42 0 0 0 14.38 9.92Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M21.58 16.18A3.22 3.22 0 0 1 19.72 15.26L15.8 11.34A.42 .42 0 0 0 15.09 11.64V17.12A.42 .42 0 0 0 15.51 17.54H21.58A.42 .42 0 0 0 22 17.12V16.62C22 16.39 21.81 16.21 21.58 16.18M17.09 16.21A.67 .67 0 1 1 17.09 14.87A.67 .67 0 0 1 17.09 16.21" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M2.71 14.92A.42 .42 0 0 0 2 15.21V17.12A.42 .42 0 0 0 2.42 17.54H4.33C4.51 17.54 4.65 17.43 4.71 17.28A.41 .41 0 0 0 4.62 16.83Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M6.17 14.21L2.71 10.75A.42 .42 0 0 0 2 11.04V13.2A.42 .42 0 0 0 2.12 13.49L6.04 17.42L6.17 17.54H8.49A.42 .42 0 0 0 8.79 16.83Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandPosthog
};

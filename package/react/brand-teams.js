/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-teams{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-teams *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-teams .h{animation:pxi-brand-teams-h .95s}@keyframes pxi-brand-teams-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-1px,1.6px)}30%{transform:translate(-1px,1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(.4px,-1.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-teams .b{animation:pxi-brand-teams-b .95s}@keyframes pxi-brand-teams-b{0%,14%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-teams .b{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-teams path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-teams path{fill:#6264A7}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandTeams = forwardRef(function IconBrandTeams2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-teams", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-teams ${className}` : "pxi pxi-brand-teams",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M19.19 8.77Q18.73 8.77 18.33 8.6T17.64 8.13T17.17 7.44T17 6.58Q17 6.13 17.17 5.73T17.64 5.04Q17.94 4.74 18.33 4.57Q18.73 4.4 19.19 4.4Q19.64 4.4 20.04 4.57T20.73 5.04Q21.03 5.33 21.2 5.73T21.37 6.58Q21.37 7.04 21.2 7.44T20.73 8.13Q20.44 8.43 20.04 8.6T19.19 8.77M19.19 5.65Q18.8 5.65 18.52 5.92T18.25 6.58T18.52 7.25T19.19 7.52T19.85 7.25T20.12 6.58T19.85 5.92T19.19 5.65" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M22 10.34V14.98Q22 15.63 21.76 16.2T21.09 17.2Q20.66 17.62 20.09 17.86Q19.52 18.11 18.88 18.11Q18.5 18.11 18.12 18.02Q17.73 17.93 17.41 17.75Q17.17 18.54 16.7 19.19T15.6 20.3T14.21 21.02T12.62 21.27Q11.67 21.27 10.82 20.94Q9.98 20.61 9.32 20.02T8.23 18.64T7.66 16.9H2.83Q2.49 16.9 2.24 16.65T2 16.07V7.73Q2 7.39 2.24 7.14T2.83 6.9H9.99Q9.71 6.3 9.71 5.65Q9.71 5.04 9.93 4.51Q10.16 3.98 10.56 3.58Q10.96 3.19 11.49 2.96Q12.02 2.73 12.63 2.73T13.76 2.96T14.69 3.58Q15.09 3.98 15.32 4.51Q15.55 5.04 15.55 5.65T15.32 6.79Q15.09 7.32 14.69 7.71Q14.3 8.11 13.76 8.34Q13.23 8.57 12.62 8.57Q12.47 8.57 12.31 8.55Q12.16 8.53 12 8.5V9.4H21.06Q21.45 9.4 21.73 9.67T22 10.34M12.62 3.98Q12.28 3.98 11.98 4.11Q11.67 4.24 11.44 4.47Q11.22 4.7 11.09 5Q10.96 5.31 10.96 5.65T11.09 6.3Q11.22 6.6 11.44 6.83Q11.67 7.05 11.98 7.19T12.62 7.32T13.27 7.19Q13.57 7.05 13.8 6.83Q14.03 6.6 14.16 6.3T14.29 5.65T14.16 5Q14.03 4.7 13.8 4.47Q13.57 4.24 13.27 4.11Q12.97 3.98 12.63 3.98M7.78 10.18H9.66V8.62H4.35V10.18H6.22V15.18H7.78ZM16.38 16.27V10.65H12V16.07Q12 16.41 11.76 16.65T11.17 16.9H8.92Q9.05 17.57 9.39 18.15Q9.72 18.72 10.21 19.14Q10.69 19.55 11.31 19.79Q11.92 20.02 12.62 20.02Q13.4 20.02 14.08 19.73Q14.76 19.44 15.28 18.92Q15.79 18.41 16.08 17.73Q16.38 17.05 16.38 16.27M20.75 14.98V10.65H17.62V16.36Q17.88 16.61 18.2 16.74Q18.52 16.86 18.88 16.86Q19.27 16.86 19.61 16.71Q19.95 16.57 20.2 16.31Q20.46 16.06 20.6 15.72T20.75 14.98" })
        ]
      }
    )
  ] });
});
export {
  IconBrandTeams
};

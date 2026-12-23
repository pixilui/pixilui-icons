/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cubes{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cubes *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cubes .c{animation:pxi-cubes-c .95s}@keyframes pxi-cubes-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.08,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-4px) scale(.96,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.9px) scale(1.09,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cubes .a{animation:pxi-cubes-a .95s}@keyframes pxi-cubes-a{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(-1.8px,.4px) rotate(-8deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cubes .b{animation:pxi-cubes-b .95s}@keyframes pxi-cubes-b{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(1.8px,.4px) rotate(8deg)}86%{transform:none}}}.pxi-cubes .c{transform-box:view-box;transform-origin:12px 11.6px}.pxi-cubes .a{transform-box:view-box;transform-origin:6.9px 21px}.pxi-cubes .b{transform-box:view-box;transform-origin:17.1px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCubes = forwardRef(function IconCubes2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cubes", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cubes ${className}` : "pxi pxi-cubes",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.46 12.05A0.9 0.9 0 0 1 7.34 12.05L10.54 13.84A0.9 0.9 0 0 1 11 14.63L11 18.17A0.9 0.9 0 0 1 10.54 18.96L7.34 20.75A0.9 0.9 0 0 1 6.46 20.75L3.26 18.96A0.9 0.9 0 0 1 2.8 18.17L2.8 14.63A0.9 0.9 0 0 1 3.26 13.84ZM3 14.2L6.75 16.32A0.3 0.3 0 0 0 7.05 16.32L10.8 14.2M6.9 16.4L6.9 20.9" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.66 12.05A0.9 0.9 0 0 1 17.54 12.05L20.74 13.84A0.9 0.9 0 0 1 21.2 14.63L21.2 18.17A0.9 0.9 0 0 1 20.74 18.96L17.54 20.75A0.9 0.9 0 0 1 16.66 20.75L13.46 18.96A0.9 0.9 0 0 1 13 18.17L13 14.63A0.9 0.9 0 0 1 13.46 13.84ZM13.2 14.2L16.95 16.32A0.3 0.3 0 0 0 17.25 16.32L21 14.2M17.1 16.4L17.1 20.9" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M11.56 2.75A0.9 0.9 0 0 1 12.44 2.75L15.64 4.54A0.9 0.9 0 0 1 16.1 5.33L16.1 8.87A0.9 0.9 0 0 1 15.64 9.66L12.44 11.45A0.9 0.9 0 0 1 11.56 11.45L8.36 9.66A0.9 0.9 0 0 1 7.9 8.87L7.9 5.33A0.9 0.9 0 0 1 8.36 4.54ZM8.1 4.9L11.85 7.02A0.3 0.3 0 0 0 12.15 7.02L15.9 4.9M12 7.1L12 11.6" })
        ]
      }
    )
  ] });
});
export {
  IconCubes
};

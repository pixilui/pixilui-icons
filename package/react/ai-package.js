/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-package{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-package *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-package .s{animation:pxi-ai-package-s .9s}@keyframes pxi-ai-package-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(7px) scale(.3);opacity:0}28%{transform:translateY(8px) rotate(-180deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}56%{transform:translateY(-2.2px) rotate(0deg) scale(1.2);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.7px) scale(.96)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-package .b{animation:pxi-ai-package-b .9s}@keyframes pxi-ai-package-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.09,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(.94,1.1)}60%{transform:scale(1.03,.97)}78%{transform:none}}}.pxi-ai-package .b{transform-box:view-box;transform-origin:12px 22px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiPackage = forwardRef(function IconAiPackage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-package", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-package ${className}` : "pxi pxi-ai-package",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.5 11.75L11.64 15.82A0.8 0.8 0 0 0 12.36 15.82L20.5 11.75M12 16V22" }),
            /* @__PURE__ */ jsx("path", { d: "M3.5 11.75V16A2 2 0 0 0 4.6 17.8L11 21.4A2 2 0 0 0 13 21.4L19.4 17.8A2 2 0 0 0 20.5 16V11.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 2.25Q13.08 5.67 16.5 6.75Q13.08 7.83 12 11.25Q10.92 7.83 7.5 6.75Q10.92 5.67 12 2.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiPackage
};

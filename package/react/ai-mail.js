/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-mail{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-mail *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-mail .e{animation:pxi-ai-mail-e .85s}@keyframes pxi-ai-mail-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(1.02,.95)}40%{transform:translateY(1px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-2px) scale(.99,1.02);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.5px) scale(1.02,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-mail .f{animation:pxi-ai-mail-f .85s}@keyframes pxi-ai-mail-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.08,.7)}42%{transform:scale(1.08,.7);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-mail .s{animation:pxi-ai-mail-s .85s}@keyframes pxi-ai-mail-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-30deg) scale(.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(90deg) scale(.72);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}70%{transform:rotate(90deg) scale(1.12)}100%{transform:rotate(90deg)}}}.pxi-ai-mail .e{transform-box:view-box;transform-origin:12px 19.75px}.pxi-ai-mail .f{transform-box:view-box;transform-origin:12px 6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiMail = forwardRef(function IconAiMail2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-mail", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-mail ${className}` : "pxi pxi-ai-mail",
        children: /* @__PURE__ */ jsxs("g", { className: "e", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 15.25A4.5 4.5 0 0 1 17.25 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3.6 6.4L8.1 10M20.4 6.4L15.9 10" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8.7Q12.89 11.51 15.7 12.4Q12.89 13.29 12 16.1Q11.11 13.29 8.3 12.4Q11.11 11.51 12 8.7Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAiMail
};

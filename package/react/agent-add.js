/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-add .h{animation:pxi-agent-add-h .95s}@keyframes pxi-agent-add-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(6px) scale(.5);opacity:0}17%,22%{transform:translateY(8px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}48%{transform:translateY(-1.4px) scale(1.05)}66%{transform:translateY(.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-add .e{animation:pxi-agent-add-e .95s}@keyframes pxi-agent-add-e{0%,50%{transform:none}56%{transform:scale(1,.1)}64%{transform:scale(1)}70%{transform:scale(1,.1)}78%{transform:scale(1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-add .s{animation:pxi-agent-add-s .95s}@keyframes pxi-agent-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}46%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(10deg) scale(1.3)}92%{transform:scale(.98)}}}.pxi-agent-add .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentAdd = forwardRef(function IconAgentAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-add ${className}` : "pxi pxi-agent-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.25 15.25L18.25 21.25M15.25 18.25L21.25 18.25" })
        ]
      }
    )
  ] });
});
export {
  IconAgentAdd
};

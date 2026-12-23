/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-snowflake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-snowflake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-snowflake .r{animation:pxi-brand-snowflake-r 1.2s}@keyframes pxi-brand-snowflake-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-30deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(5deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-snowflake .c{animation:pxi-brand-snowflake-c 1.2s}@keyframes pxi-brand-snowflake-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(94deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-brand-snowflake .r{transform-box:view-box;transform-origin:11.5px 12px}.pxi-brand-snowflake path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-snowflake path{fill:#29B5E8}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSnowflake = forwardRef(function IconBrandSnowflake2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-snowflake", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-snowflake ${className}` : "pxi pxi-brand-snowflake",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M22 4.883C22 5.421 21.652 5.866 21.049 5.866S20.098 5.421 20.098 4.883C20.098 4.343 20.447 3.899 21.049 3.899S22 4.343 22 4.883M21.81 4.883C21.81 4.438 21.493 4.09 21.049 4.09S20.288 4.407 20.288 4.882C20.288 5.326 20.605 5.675 21.049 5.675C21.524 5.675 21.81 5.326 21.81 4.883M20.668 4.438H21.081C21.302 4.438 21.461 4.565 21.461 4.755C21.461 4.883 21.397 4.946 21.302 5.009L21.461 5.231V5.263H21.239L21.081 5.041H20.89V5.263H20.668ZM21.081 4.628H20.89V4.851H21.081C21.176 4.851 21.207 4.819 21.207 4.756C21.239 4.692 21.176 4.628 21.081 4.628" }),
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { className: "a", d: "M8.335 12.333A1.667 1.667 0 0 0 8.398 11.953C8.398 11.858 8.367 11.763 8.367 11.668C8.272 11.383 8.113 11.129 7.828 10.97L3.77 8.656C3.199 8.339 2.47 8.529 2.153 9.1C1.836 9.671 2.026 10.4 2.597 10.717L4.848 12.017L2.597 13.317C2.026 13.633 1.836 14.363 2.152 14.933C2.469 15.504 3.199 15.695 3.769 15.378L7.796 13.063C8.082 12.841 8.272 12.619 8.335 12.333M9.445 14.522C9.223 14.49 8.97 14.553 8.748 14.68L4.721 16.994C4.15 17.311 3.96 18.041 4.278 18.611C4.594 19.183 5.323 19.373 5.894 19.055L8.145 17.755V20.355C8.145 21.022 8.684 21.528 9.35 21.528S10.523 20.989 10.523 20.355V15.695C10.523 15.061 10.048 14.553 9.445 14.522M13.567 9.448C13.788 9.48 14.042 9.417 14.264 9.29L18.291 6.976C18.862 6.659 19.052 5.929 18.734 5.359C18.418 4.788 17.688 4.598 17.117 4.915L14.867 6.215V3.646C14.867 2.98 14.328 2.473 13.662 2.473S12.457 2.98 12.457 3.646V8.275C12.457 8.908 12.964 9.417 13.567 9.448ZM4.721 6.975L8.747 9.289C8.969 9.416 9.192 9.447 9.445 9.447C10.048 9.416 10.554 8.878 10.554 8.275V3.646C10.554 2.98 10.016 2.473 9.382 2.473C8.716 2.473 8.177 3.012 8.177 3.646V6.246L5.926 4.946C5.355 4.629 4.626 4.819 4.309 5.39C3.96 5.928 4.151 6.658 4.721 6.975M18.291 16.962L14.264 14.648C14.042 14.521 13.789 14.489 13.567 14.521C12.964 14.553 12.457 15.091 12.457 15.694V20.323C12.457 20.989 12.996 21.496 13.63 21.496C14.296 21.496 14.835 20.957 14.835 20.323V17.723L17.085 19.023C17.657 19.339 18.386 19.149 18.702 18.578C19.052 18.04 18.861 17.311 18.291 16.962M20.415 10.684L18.164 11.984L20.414 13.284C20.986 13.601 21.176 14.331 20.858 14.901C20.542 15.472 19.812 15.662 19.242 15.345L15.215 13.03A1.367 1.367 0 0 1 14.676 12.365C14.645 12.237 14.612 12.111 14.612 11.984C14.612 11.889 14.645 11.794 14.645 11.699C14.74 11.413 14.93 11.16 15.183 11.002L19.21 8.687C19.781 8.37 20.51 8.56 20.827 9.131C21.207 9.638 20.985 10.367 20.415 10.684" }),
            /* @__PURE__ */ jsx("path", { className: "c", d: "M12.298 11.984A.333 .333 0 0 0 12.203 11.763L11.728 11.287A.292 .292 0 0 0 11.506 11.192A.333 .333 0 0 0 11.284 11.287L10.808 11.762A.333 .333 0 0 0 10.713 11.984C10.713 12.048 10.745 12.143 10.808 12.207L11.283 12.682A.292 .292 0 0 0 11.506 12.777A.333 .333 0 0 0 11.727 12.682L12.203 12.207A.333 .333 0 0 0 12.298 11.984M13.63 12.428L11.95 14.108C11.918 14.14 11.822 14.203 11.759 14.203H11.252A.333 .333 0 0 1 11.03 14.108L9.35 12.428A.333 .333 0 0 1 9.287 12.238V11.731C9.287 11.668 9.318 11.572 9.382 11.508L11.062 9.828A.333 .333 0 0 1 11.284 9.733H11.791A.333 .333 0 0 1 12.013 9.828L13.693 11.508A.292 .292 0 0 1 13.788 11.731V12.238C13.725 12.302 13.693 12.396 13.63 12.428" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconBrandSnowflake
};

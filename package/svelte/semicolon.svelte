<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-semicolon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-semicolon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-semicolon .s{animation:pxi-semicolon-s 1s}@keyframes pxi-semicolon-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1px) scale(1.1,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translate(-7px,-4px) rotate(-16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(-13px,0) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translate(-6px,-3.6px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}86%{transform:translate(0,.5px) scale(1.08,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-semicolon .l{animation:pxi-semicolon-l 1s}@keyframes pxi-semicolon-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(4px) scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(7px) scale(.2,1)}52%{transform:translateX(6px) scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:scale(1.03,1)}100%{transform:none}}}.pxi-semicolon .l{transform-box:view-box;transform-origin:2.5px 17.5px}.pxi-semicolon .s{transform-box:view-box;transform-origin:18px 21px}";
  const shapes = "<path class=\"l\" d=\"M2.5 17.5H12\"/><g class=\"s\"><path d=\"M16.65 8a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z\"/><path class=\"t\" d=\"M18.6 15.5A1.4 1.4 0 1 0 18.3 18.1C18.3 19.6 17.4 20.7 16.2 21.4C18.6 20.8 19.8 19.2 19.6 16.9C19.5 16.2 19.1 15.7 18.6 15.5Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="semicolon" {css} {shapes} {...props} />

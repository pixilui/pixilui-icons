<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-phone-outgoing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-phone-outgoing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-outgoing .h{animation:pxi-phone-outgoing-h .85s}@keyframes pxi-phone-outgoing-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(.6px,-.6px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(-2deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-outgoing .a{animation:pxi-phone-outgoing-a .85s}@keyframes pxi-phone-outgoing-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-1px,1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(-1px,1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translate(5px,-5px);opacity:0}45%{transform:translate(-3px,3px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:translate(.6px,-.6px) scale(1.04)}90%{transform:none}}}.pxi-phone-outgoing .h{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"h\" d=\"M5.25 3.25H7.4A1.75 1.75 0 0 1 9.06 4.45L10 7.3A1.75 1.75 0 0 1 9.55 9.1L8.1 10.5A13 13 0 0 0 13.5 15.9L14.9 14.45A1.75 1.75 0 0 1 16.7 14L19.55 14.94A1.75 1.75 0 0 1 20.75 16.6V18.75A2 2 0 0 1 18.75 20.75A15.5 15.5 0 0 1 3.25 5.25A2 2 0 0 1 5.25 3.25Z\"/><g class=\"a\"><path d=\"M15.25 8.75L20.75 3.25M16.25 3L20 3A1 1 0 0 1 21 4L21 7.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="phone-outgoing" {css} {shapes} {...props} />

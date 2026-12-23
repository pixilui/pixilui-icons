<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mask{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mask *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mask .c{animation:pxi-mask-c .95s}@keyframes pxi-mask-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-40deg) scale(.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(194deg) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(176deg) scale(.98)}94%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mask .f{animation:pxi-mask-f .95s}@keyframes pxi-mask-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.95)}34%{transform:scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.04)}80%{transform:none}}}.pxi-mask .c{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"f\" d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><g class=\"c\"><path d=\"M7.25 12a4.75 4.75 0 1 1 9.5 0a4.75 4.75 0 1 1 -9.5 0Z\"/><path d=\"M5.75 18.25L8.4 15.6M15.6 8.4L18.25 5.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mask" {css} {shapes} {...props} />

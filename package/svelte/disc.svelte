<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-disc{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-disc *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-disc .d{animation:pxi-disc-d 1.1s}@keyframes pxi-disc-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-20deg) scale(.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(380deg) scale(1.08,.98);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(356deg)}95%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-disc .s{animation:pxi-disc-s 1.1s}@keyframes pxi-disc-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.12)}88%{transform:none}}}.pxi-disc .d{transform-box:view-box;transform-origin:12px 12px}.pxi-disc .s{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"d\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path d=\"M9.6 12a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z\"/><path class=\"s\" d=\"M12 6A6 6 0 0 1 18 12M12 18A6 6 0 0 1 6 12\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="disc" {css} {shapes} {...props} />

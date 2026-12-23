<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-igloo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-igloo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-igloo .i{animation:pxi-igloo-i 1s}@keyframes pxi-igloo-i{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.1,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2px) scale(.92,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:scale(1.08,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(.98,1.05)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-igloo .d{animation:pxi-igloo-d 1s}@keyframes pxi-igloo-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.12,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-1.4px) scale(.86,1.2);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:scale(1.15,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(.96,1.06)}94%{transform:none}}}.pxi-igloo .i{transform-box:view-box;transform-origin:12px 19.5px}.pxi-igloo .d{transform-box:view-box;transform-origin:12px 19.5px}";
  const shapes = "<g class=\"i\"><path d=\"M2.5 19.5V15.75A9.5 9.5 0 0 1 21.5 15.75V19.5Z\"/><path class=\"d\" d=\"M8.5 19.5V17.25A3.5 3.5 0 0 1 15.5 17.25V19.5\"/><path d=\"M3 13H7.5M16.5 13H21M12 6.25V9.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="igloo" {css} {shapes} {...props} />

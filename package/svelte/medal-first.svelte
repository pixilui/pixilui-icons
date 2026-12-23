<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-medal-first{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-medal-first *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-medal-first .m{animation:pxi-medal-first-m 1.15s}@keyframes pxi-medal-first-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-medal-first .n{animation:pxi-medal-first-n 1.15s}@keyframes pxi-medal-first-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.3,1.15)}84%{transform:none}}}.pxi-medal-first .m{transform-box:view-box;transform-origin:12px 2.75px}.pxi-medal-first .n{transform-box:view-box;transform-origin:11.9px 14.75px}";
  const shapes = "<g class=\"m\"><path d=\"M8.1 9.5L4.75 2.75H9L12 8M15.9 9.5L19.25 2.75H15L12 8\"/><path d=\"M5.5 14.75a6.5 6.5 0 1 1 13 0a6.5 6.5 0 1 1 -13 0Z\"/><path class=\"n\" d=\"M10.6 13.1L12.4 11.9V17.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="medal-first" {css} {shapes} {...props} />

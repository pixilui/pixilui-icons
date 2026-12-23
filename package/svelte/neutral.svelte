<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-neutral{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-neutral *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neutral .e{animation:pxi-neutral-e 1.15s}@keyframes pxi-neutral-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3px)}32%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(3px)}62%{transform:translateX(3px)}66%{transform:translateX(3px) scale(1,.1)}70%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neutral .m{animation:pxi-neutral-m 1.15s}@keyframes pxi-neutral-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-1.6px) scale(.85,1)}32%{transform:translateX(-1.6px) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(1.6px) scale(.6,1)}64%{transform:translateX(1.6px) scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-neutral .f{animation:pxi-neutral-f 1.15s}@keyframes pxi-neutral-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-.8px) rotate(-15deg)}32%{transform:translateX(-.8px) rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(.8px) rotate(15deg)}64%{transform:translateX(.8px) rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-neutral .f{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"f\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"e\" d=\"M8.75 8.75V10.25M15.25 8.75V10.25\"/><path class=\"m\" d=\"M8 15.25H16\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="neutral" {css} {shapes} {...props} />

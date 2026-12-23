<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sleepy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sleepy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sleepy .f{animation:pxi-sleepy-f 1.35s}@keyframes pxi-sleepy-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(-.6px) rotate(-11deg)}50%{transform:translateY(-.6px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(1px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sleepy .m{animation:pxi-sleepy-m 1.35s}@keyframes pxi-sleepy-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.4,1.5)}50%{transform:scale(1.4,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.7)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sleepy .e{animation:pxi-sleepy-e 1.35s}@keyframes pxi-sleepy-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(-1.3px) scale(1.1,.5)}50%{transform:translateY(-1.3px) scale(1.1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.6px) scale(1,1.2)}96%{transform:none}}}.pxi-sleepy .f{transform-box:view-box;transform-origin:12px 14px}";
  const shapes = "<g class=\"f\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"e\" d=\"M7 10A1.7 1.7 0 0 0 10 10M14 10A1.7 1.7 0 0 0 17 10\"/><path class=\"m\" d=\"M10.5 15.5a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sleepy" {css} {shapes} {...props} />

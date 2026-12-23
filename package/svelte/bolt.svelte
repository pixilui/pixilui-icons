<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bolt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bolt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bolt .b{animation:pxi-bolt-b .85s}@keyframes pxi-bolt-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(.7px,-1.4px) scale(.96,1.04);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(-1.6px,3.6px) scale(.9,1.1);opacity:0}31%,40%{transform:translate(4px,-9px) scale(.8,1.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}54%{transform:translate(-.5px,1px) scale(1.08,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.5px) rotate(3deg);animation-timing-function:ease-in-out}70%{transform:translateX(-.4px) rotate(-2deg);animation-timing-function:ease-in-out}80%{transform:translateX(.2px) rotate(1deg);animation-timing-function:ease-in-out}90%{transform:none}}}.pxi-bolt .b{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"b\" d=\"M13.49 4.32A1 1 0 0 0 11.74 3.59L4.7 11.77A1.2 1.2 0 0 0 5.61 13.75L10.13 13.75A0.8 0.8 0 0 1 10.93 14.62L10.51 19.68A1 1 0 0 0 12.26 20.41L19.3 12.23A1.2 1.2 0 0 0 18.39 10.25L13.87 10.25A0.8 0.8 0 0 1 13.07 9.38Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bolt" {css} {shapes} {...props} />

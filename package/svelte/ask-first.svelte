<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ask-first{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ask-first *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ask-first .h{animation:pxi-ask-first-wave .8s ease-in-out}@keyframes pxi-ask-first-wave{15%{transform:translateY(-1.6px) rotate(-14deg)}40%{transform:translateY(-1.6px) rotate(10deg)}65%{transform:rotate(-6deg)}85%{transform:rotate(2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ask-first .f{animation:pxi-ask-first-f .4s calc(var(--i)*60ms)}@keyframes pxi-ask-first-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-1.4px)}65%{transform:translateY(.3px)}}}.pxi-ask-first .h{transform-origin:50% 100%}";
  const shapes = "<g class=\"h\"><path d=\"M17.4 10.5V9A1.7 1.7 0 0 1 20.8 9V14.75A7.25 7.25 0 0 1 13.55 22H12.2A7.25 7.25 0 0 1 6.3 18.97L2.9 14.2A1.75 1.75 0 0 1 5.6 12L7.2 13.9\"/><path class=\"f\" style=\"--i:0\" d=\"M7.2 13.9V5.7A1.7 1.7 0 0 1 10.6 5.7V10.75\"/><path class=\"f\" style=\"--i:1\" d=\"M10.6 10.5V3.7A1.7 1.7 0 0 1 14 3.7V10.5\"/><path class=\"f\" style=\"--i:2\" d=\"M14 10.5V5.2A1.7 1.7 0 0 1 17.4 5.2V11\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ask-first" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-notebook{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-notebook *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-notebook .c{animation:pxi-notebook-c .85s}@keyframes pxi-notebook-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewY(-7deg) scale(.62,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewY(1.5deg) scale(1.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(.99,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-notebook .r{animation:pxi-notebook-r .85s calc(var(--i)*40ms)}@keyframes pxi-notebook-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-.7px) rotate(-10deg)}40%{transform:translateX(-.7px) rotate(-10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.4px) rotate(3deg)}80%{transform:none}}}.pxi-notebook .c{transform-box:view-box;transform-origin:4.75px 12px}";
  const shapes = "<g class=\"c\"><path d=\"M4.75 6.5A4 4 0 0 1 8.75 2.5L16.25 2.5A4 4 0 0 1 20.25 6.5L20.25 17.5A4 4 0 0 1 16.25 21.5L8.75 21.5A4 4 0 0 1 4.75 17.5Z\"/><path d=\"M11 7.5H16\"/></g><path class=\"r\" style=\"--i:0\" d=\"M2.75 7.25L6.5 7.25\"/><path class=\"r\" style=\"--i:1\" d=\"M2.75 12L6.5 12\"/><path class=\"r\" style=\"--i:2\" d=\"M2.75 16.75L6.5 16.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="notebook" {css} {shapes} {...props} />

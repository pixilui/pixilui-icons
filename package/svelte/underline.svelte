<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-underline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-underline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-underline .u{animation:pxi-underline-u .8s}@keyframes pxi-underline-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(1.2px) scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.4px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-underline .l{animation:pxi-underline-l .8s}@keyframes pxi-underline-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.2,1)}40%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.5px) scale(1.1,1)}80%{transform:translateY(-.1px) scale(.98,1)}}}.pxi-underline .u{transform-box:view-box;transform-origin:12px 16.5px}";
  const shapes = "<path class=\"u\" d=\"M6.25 3.5V10.75A5.75 5.75 0 0 0 17.75 10.75V3.5\"/><path class=\"l\" d=\"M5 20.75H19\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="underline" {css} {shapes} {...props} />

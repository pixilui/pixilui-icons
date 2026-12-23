<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-brackets{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brackets *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brackets .a{animation:pxi-brackets-a .75s}@keyframes pxi-brackets-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.8px)}82%{transform:translateX(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brackets .b{animation:pxi-brackets-b .75s}@keyframes pxi-brackets-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.8px)}82%{transform:translateX(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brackets .l{animation:pxi-brackets-l .75s}@keyframes pxi-brackets-l{0%,22%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.4,1)}84%{transform:scale(.96,1)}}}";
  const shapes = "<path class=\"a\" d=\"M8.5 3L5.5 3A2 2 0 0 0 3.5 5L3.5 19A2 2 0 0 0 5.5 21L8.5 21\"/><path class=\"b\" d=\"M15.5 3L18.5 3A2 2 0 0 1 20.5 5L20.5 19A2 2 0 0 1 18.5 21L15.5 21\"/><path class=\"l\" d=\"M9.5 12H14.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brackets" {css} {shapes} {...props} />

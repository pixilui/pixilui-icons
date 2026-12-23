<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-pull-request-draft{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pull-request-draft *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-draft .q{animation:pxi-pull-request-draft-q .6s calc(var(--i)*90ms)}@keyframes pxi-pull-request-draft-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(-3px);opacity:0}25%,34%{transform:translateY(3.5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}70%{transform:translateY(-.5px);opacity:1}86%{transform:translateY(.1px);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-draft .a{animation:pxi-pull-request-draft-a .85s}@keyframes pxi-pull-request-draft-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.06,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.96,1.1)}68%{transform:none}}}.pxi-pull-request-draft .a{transform-box:view-box;transform-origin:18.25px 21.5px}";
  const shapes = "<path d=\"M5.75 8L5.75 16\"/><path d=\"M3 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path d=\"M3 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"a\" d=\"M15.5 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"q\" style=\"--i:0\" d=\"M18.25 13.5V12\"/><path class=\"q\" style=\"--i:1\" d=\"M18.25 8.75V7.25\"/><path class=\"q\" style=\"--i:2\" d=\"M17.95 3.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 3.5L18.26 3.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="pull-request-draft" {css} {shapes} {...props} />

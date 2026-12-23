<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-call-stack{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-call-stack *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-call-stack .a{animation:pxi-call-stack-a 1s}@keyframes pxi-call-stack-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.4px) rotate(-3deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(5px,-1.5px) rotate(-6deg);opacity:0}33%{transform:translate(-1px,-3.6px) rotate(6deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{opacity:1}54%{transform:translateY(.9px) rotate(0deg) scale(1.03,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-call-stack .b{animation:pxi-call-stack-b 1s}@keyframes pxi-call-stack-b{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.8px) scale(1.03,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-call-stack .c{animation:pxi-call-stack-c 1s}@keyframes pxi-call-stack-c{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.4px) scale(1.03,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}";
  const shapes = "<path class=\"c\" d=\"M3 18.75A2 2 0 0 1 5 16.75L19 16.75A2 2 0 0 1 21 18.75L21 19.75A2 2 0 0 1 19 21.75L5 21.75A2 2 0 0 1 3 19.75Z\"/><path class=\"b\" d=\"M3 11.75A2 2 0 0 1 5 9.75L19 9.75A2 2 0 0 1 21 11.75L21 12.75A2 2 0 0 1 19 14.75L5 14.75A2 2 0 0 1 3 12.75Z\"/><g class=\"a\"><path d=\"M3 4.75A2 2 0 0 1 5 2.75L19 2.75A2 2 0 0 1 21 4.75L21 5.75A2 2 0 0 1 19 7.75L5 7.75A2 2 0 0 1 3 5.75Z\"/><path d=\"M6.75 5.25H11.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="call-stack" {css} {shapes} {...props} />

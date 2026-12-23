<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bullet-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bullet-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bullet-list .d{animation:pxi-bullet-list-d .64s calc(var(--i)*90ms)}@keyframes pxi-bullet-list-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(0)}24%{transform:translateX(-3px) scale(0);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateX(1.5px) scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bullet-list .l{animation:pxi-bullet-list-l .64s calc(var(--i)*90ms)}@keyframes pxi-bullet-list-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,42%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}}.pxi-bullet-list [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"d\" style=\"--i:0\" d=\"M3.25 5.25a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0ZM4.2 5.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 5.25L4.51 5.25\"/><path class=\"l\" pathLength=\"1\" style=\"--i:0\" d=\"M9.5 5.25L20.75 5.25\"/><path class=\"d\" style=\"--i:1\" d=\"M3.25 12a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0ZM4.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 12L4.51 12\"/><path class=\"l\" pathLength=\"1\" style=\"--i:1\" d=\"M9.5 12L20.75 12\"/><path class=\"d\" style=\"--i:2\" d=\"M3.25 18.75a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0ZM4.2 18.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.5 18.75L4.51 18.75\"/><path class=\"l\" pathLength=\"1\" style=\"--i:2\" d=\"M9.5 18.75L20.75 18.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bullet-list" {css} {shapes} {...props} />

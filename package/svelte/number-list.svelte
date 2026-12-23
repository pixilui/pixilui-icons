<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-number-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-number-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-list .n{animation:pxi-number-list-n .68s calc(var(--i)*120ms)}@keyframes pxi-number-list-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-3.5px) scale(1,.4);opacity:0}23%{transform:translateY(4px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}62%{transform:translateY(-.6px) scale(1,1.05)}82%{transform:translateY(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-list .l{animation:pxi-number-list-l .68s calc(var(--i)*120ms)}@keyframes pxi-number-list-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}39%{opacity:1}80%{stroke-dashoffset:0;opacity:1}}}.pxi-number-list [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"n\" style=\"--i:0\" d=\"M3.25 4.5L5 3.25V9\"/><path class=\"l\" pathLength=\"1\" style=\"--i:0\" d=\"M10.5 6.25H20.75\"/><path class=\"n\" style=\"--i:1\" d=\"M3 15.9A1.75 1.75 0 0 1 6.4 16.4C6.4 17.7 4.6 18.7 3.1 20.5H6.6\"/><path class=\"l\" pathLength=\"1\" style=\"--i:1\" d=\"M10.5 17.75H20.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="number-list" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-card-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-card-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-check .c{animation:pxi-card-check-c .95s}@keyframes pxi-card-check-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.4px) rotate(-3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(2.4px) rotate(3deg)}42%{transform:translateY(2.4px) rotate(3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.5px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-check .k{animation:pxi-card-check-k .95s}@keyframes pxi-card-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}}.pxi-card-check [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"c\" d=\"M10.5 19.75H7A4.75 4.75 0 0 1 2.25 15V9A4.75 4.75 0 0 1 7 4.25H17A4.75 4.75 0 0 1 21.75 9V11M2.25 9.5H21.75\"/><path class=\"k\" pathLength=\"1\" d=\"M14 17.8L16.29 20A0.4 0.4 0 0 0 16.87 19.97L21.2 14.7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="card-check" {css} {shapes} {...props} />

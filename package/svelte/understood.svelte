<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-understood{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-understood *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-understood .k{animation:pxi-understood-k .95s}@keyframes pxi-understood-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-understood .h{animation:pxi-understood-h .95s}@keyframes pxi-understood-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(.6px) rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(2deg)}94%{transform:none}}}.pxi-understood [pathLength]{stroke-dasharray:1}.pxi-understood .h{transform-box:view-box;transform-origin:11px 21.5px}";
  const shapes = "<g class=\"h\"><path d=\"M8.25 21.5V18.4C5.2 17 3 14 3 10.5A8 8 0 0 1 11 2.5C15.3 2.5 18.7 5.7 19 9.9L20.75 13A.95 .95 0 0 1 19.95 14.4H18.75V16A2.75 2.75 0 0 1 16 18.75H14.5V21.5\"/><path class=\"k\" pathLength=\"1\" d=\"M7.3 10.6L9.59 12.8A0.4 0.4 0 0 0 10.17 12.77L14.5 7.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="understood" {css} {shapes} {...props} />

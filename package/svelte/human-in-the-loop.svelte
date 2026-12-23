<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-human-in-the-loop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-human-in-the-loop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-human-in-the-loop .r{animation:pxi-human-in-the-loop-r 1.1s}@keyframes pxi-human-in-the-loop-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(385deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(356deg)}94%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-human-in-the-loop .h{animation:pxi-human-in-the-loop-h 1.1s}@keyframes pxi-human-in-the-loop-h{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(1px) scale(1.03,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-1px) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-human-in-the-loop .r{transform-box:view-box;transform-origin:12px 12px}.pxi-human-in-the-loop .h{transform-box:view-box;transform-origin:12px 17px}";
  const shapes = "<path class=\"r\" d=\"M20.4 8.4A9.25 9.25 0 1 0 21.25 12M21 4.25L20.78 8.09A0.5 0.5 0 0 1 20.24 8.56L16.5 8.3\"/><g class=\"h\"><path d=\"M9.4 9.4a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z\"/><path d=\"M7.1 17.25A5 5 0 0 1 16.9 17.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="human-in-the-loop" {css} {shapes} {...props} />

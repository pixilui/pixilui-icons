<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cut-out-subject{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cut-out-subject *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut-out-subject .o{animation:pxi-cut-out-subject-o 1.1s}@keyframes pxi-cut-out-subject-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(96deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(88deg)}98%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cut-out-subject .h{animation:pxi-cut-out-subject-h 1.1s}@keyframes pxi-cut-out-subject-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.6px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-.8px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-cut-out-subject .h{transform-box:view-box;transform-origin:12px 17.75px}.pxi-cut-out-subject .o{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"o\" d=\"M21.5 12A9.5 9.5 0 0 1 21.18 14.46M20.23 16.75A9.5 9.5 0 0 1 18.72 18.72M16.75 20.23A9.5 9.5 0 0 1 14.46 21.18M12 21.5A9.5 9.5 0 0 1 9.54 21.18M7.25 20.23A9.5 9.5 0 0 1 5.28 18.72M3.77 16.75A9.5 9.5 0 0 1 2.82 14.46M2.5 12A9.5 9.5 0 0 1 2.82 9.54M3.77 7.25A9.5 9.5 0 0 1 5.28 5.28M7.25 3.77A9.5 9.5 0 0 1 9.54 2.82M12 2.5A9.5 9.5 0 0 1 14.46 2.82M16.75 3.77A9.5 9.5 0 0 1 18.72 5.28M20.23 7.25A9.5 9.5 0 0 1 21.18 9.54\"/><g class=\"h\"><path d=\"M9.25 9.5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path d=\"M6.75 17.75A5.35 5.35 0 0 1 17.25 17.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cut-out-subject" {css} {shapes} {...props} />

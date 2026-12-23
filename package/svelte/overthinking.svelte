<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-overthinking{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-overthinking *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overthinking .s{animation:pxi-overthinking-s 1.2s}@keyframes pxi-overthinking-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(740deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(714deg)}98%{transform:rotate(720deg)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overthinking .h{animation:pxi-overthinking-h 1.2s}@keyframes pxi-overthinking-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-2deg)}94%{transform:none}}}.pxi-overthinking .s{transform-box:view-box;transform-origin:10.9px 10.4px}.pxi-overthinking .h{transform-box:view-box;transform-origin:11px 21.5px}";
  const shapes = "<g class=\"h\"><path d=\"M8.25 21.5V18.4C5.2 17 3 14 3 10.5A8 8 0 0 1 11 2.5C15.3 2.5 18.7 5.7 19 9.9L20.75 13A.95 .95 0 0 1 19.95 14.4H18.75V16A2.75 2.75 0 0 1 16 18.75H14.5V21.5\"/><path class=\"s\" d=\"M10.9 10.4A1.3 1.3 0 0 1 12.2 11.7A2.9 2.9 0 0 1 7.6 11A4 4 0 0 1 10.6 6.6A4.9 4.9 0 0 1 15.6 11.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="overthinking" {css} {shapes} {...props} />

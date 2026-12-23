<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sim-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sim-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sim-card .c{animation:pxi-sim-card-c .95s}@keyframes pxi-sim-card-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-1px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-2deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sim-card .s{animation:pxi-sim-card-s .95s}@keyframes pxi-sim-card-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.12,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.04)}94%{transform:none}}}.pxi-sim-card .c{transform-box:view-box;transform-origin:12px 22px}";
  const shapes = "<g class=\"c\"><path d=\"M5 5.5A3.5 3.5 0 0 1 8.5 2L12.67 2A1.4 1.4 0 0 1 13.66 2.41L18.59 7.34A1.4 1.4 0 0 1 19 8.33L19 18.5A3.5 3.5 0 0 1 15.5 22L8.5 22A3.5 3.5 0 0 1 5 18.5Z\"/><g class=\"s\"><path d=\"M8.25 13A2 2 0 0 1 10.25 11L13.75 11A2 2 0 0 1 15.75 13L15.75 16A2 2 0 0 1 13.75 18L10.25 18A2 2 0 0 1 8.25 16Z\"/><path d=\"M12 11V18M8.25 14.5H15.75\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sim-card" {css} {shapes} {...props} />

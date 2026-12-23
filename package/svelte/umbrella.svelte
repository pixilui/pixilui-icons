<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-umbrella{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-umbrella *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-umbrella .c{animation:pxi-umbrella-c .8s}@keyframes pxi-umbrella-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(2.6px) scale(.48,1.07);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.2px) scale(1.1,.88)}74%{transform:scale(.96,1.05)}88%{transform:scale(1.01,.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-umbrella .s{animation:pxi-umbrella-s .8s}@keyframes pxi-umbrella-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.4px)}78%{transform:translateY(.3px)}}}.pxi-umbrella .c{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"c\"><path d=\"M12 3.4C6.6 3.4 2.6 7.2 2.3 12.3A.55 .55 0 0 0 3.2 12.75A3.4 3.4 0 0 1 7.9 12.6A.7 .7 0 0 0 8.9 12.55A4.1 4.1 0 0 1 15.1 12.55A.7 .7 0 0 0 16.1 12.6A3.4 3.4 0 0 1 20.8 12.75A.55 .55 0 0 0 21.7 12.3C21.4 7.2 17.4 3.4 12 3.4ZM12 3.4V1.9\"/></g><path class=\"s\" d=\"M12 11.2V18.75A2.4 2.4 0 0 0 16.8 18.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="umbrella" {css} {shapes} {...props} />

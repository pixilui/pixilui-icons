<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cloud-sync{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-sync *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-sync .s{animation:pxi-cloud-sync-s 1s}@keyframes pxi-cloud-sync-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-400deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(-352deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-sync .c{animation:pxi-cloud-sync-c 1s}@keyframes pxi-cloud-sync-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-1.8px) scale(1.05,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(.8px) scale(.97,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-cloud-sync .s{transform-box:view-box;transform-origin:12.2px 16.6px}.pxi-cloud-sync .c{transform-box:view-box;transform-origin:12px 15px}";
  const shapes = "<path class=\"c\" d=\"M6.25 15.6A4.75 4.75 0 0 1 6.4 6.3A5.9 5.9 0 0 1 17.9 7.1A4.35 4.35 0 0 1 18.4 15.6\"/><path class=\"s\" d=\"M8.72 15.67A3.6 3.6 0 0 1 15.15 14.54M15.68 17.53A3.6 3.6 0 0 1 9.25 18.66M15.5 12.5L15.5 14.5A0.4 0.4 0 0 1 15.1 14.9L13.1 14.9M8.9 20.7L8.9 18.7A0.4 0.4 0 0 1 9.3 18.3L11.3 18.3\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cloud-sync" {css} {shapes} {...props} />

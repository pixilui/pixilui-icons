<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-line-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-line-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-line-chart .l{animation:pxi-line-chart-l .85s}@keyframes pxi-line-chart-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-line-chart .a{animation:pxi-line-chart-a .85s}@keyframes pxi-line-chart-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.94)}30%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}}.pxi-line-chart [pathLength]{stroke-dasharray:1}.pxi-line-chart .a{transform-box:view-box;transform-origin:3.25px 20.75px}";
  const shapes = "<path class=\"a\" d=\"M3.25 3L3.25 16.75A4 4 0 0 0 7.25 20.75L21 20.75\"/><path class=\"l\" pathLength=\"1\" d=\"M7.25 15.5L10.45 11.02A0.9 0.9 0 0 1 11.74 10.83L13.78 12.44A0.9 0.9 0 0 0 15.05 12.28L20.25 5.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="line-chart" {css} {shapes} {...props} />

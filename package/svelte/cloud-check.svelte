<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cloud-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-check .c{animation:pxi-cloud-check-c .8s}@keyframes pxi-cloud-check-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-1px)}34%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(1.2px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.6px) scale(.99,1.02)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-check .k{animation:pxi-cloud-check-k .8s}@keyframes pxi-cloud-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}33%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}}.pxi-cloud-check [pathLength]{stroke-dasharray:1}.pxi-cloud-check .c{transform-box:view-box;transform-origin:12px 18.75px}";
  const shapes = "<g class=\"c\"><path d=\"M7 18.75A4.75 4.75 0 0 1 6.4 9.3A5.9 5.9 0 0 1 17.9 10.1A4.35 4.35 0 0 1 17.25 18.75Z\"/><path class=\"k\" pathLength=\"1\" d=\"M8.94 13.92L10.84 15.75A0.4 0.4 0 0 0 11.42 15.72L15.06 11.29\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cloud-check" {css} {shapes} {...props} />

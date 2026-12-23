<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-check .k{animation:pxi-check-k .75s}@keyframes pxi-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}23%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-check .g{animation:pxi-check-g .75s}@keyframes pxi-check-g{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.8px) rotate(-4deg) scale(1.06)}84%{transform:none}}}.pxi-check [pathLength]{stroke-dasharray:1}.pxi-check .g{transform-box:view-box;transform-origin:9.5px 17.5px}";
  const shapes = "<g class=\"g\"><path class=\"k\" pathLength=\"1\" d=\"M5 13L9.5 17.5L19 7\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="check" {css} {shapes} {...props} />

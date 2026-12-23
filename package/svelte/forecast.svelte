<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-forecast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-forecast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forecast .a{animation:pxi-forecast-a 1.1s}@keyframes pxi-forecast-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forecast .d{animation:pxi-forecast-d .56s calc(var(--i)*120ms)}@keyframes pxi-forecast-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(0)}70%{transform:translate(-2px,2px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:scale(1.2)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forecast .x{animation:pxi-forecast-x 1.1s}@keyframes pxi-forecast-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.02,1)}80%{transform:none}}}.pxi-forecast [pathLength]{stroke-dasharray:1}.pxi-forecast .x{transform-box:view-box;transform-origin:2.5px 21.25px}";
  const shapes = "<path class=\"a\" pathLength=\"1\" d=\"M2.5 17L7 11.5L10.75 14.25\"/><path class=\"d\" style=\"--i:0\" d=\"M13.25 11.5L14.3 10.35\"/><path class=\"d\" style=\"--i:1\" d=\"M16.4 8L17.45 6.85\"/><path class=\"d\" style=\"--i:2\" d=\"M19.6 4.5L20.6 3.4\"/><path class=\"x\" d=\"M2.5 21.25H21.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="forecast" {css} {shapes} {...props} />

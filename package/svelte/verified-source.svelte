<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-verified-source{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-verified-source *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-verified-source .k{animation:pxi-verified-source-k .95s}@keyframes pxi-verified-source-k{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-verified-source .l{animation:pxi-verified-source-l .95s}@keyframes pxi-verified-source-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(-.8px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-verified-source .r{animation:pxi-verified-source-r .95s}@keyframes pxi-verified-source-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(.8px)}76%{transform:none}}}.pxi-verified-source [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"l\" d=\"M7.25 3.5H6A3 3 0 0 0 3 6.5V17.5A3 3 0 0 0 6 20.5H7.25\"/><path class=\"r\" d=\"M16.75 3.5H18A3 3 0 0 1 21 6.5V17.5A3 3 0 0 1 18 20.5H16.75\"/><path class=\"k\" pathLength=\"1\" d=\"M8.04 12.42L10.59 14.87A0.4 0.4 0 0 0 11.17 14.84L15.96 9.01\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="verified-source" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-database-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-check .t{animation:pxi-database-check-t .9s}@keyframes pxi-database-check-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(3.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1.6px)}70%{transform:translateY(.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-check .m{animation:pxi-database-check-m .9s}@keyframes pxi-database-check-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.6px)}30%{transform:translateY(1.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.9px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-check .k{animation:pxi-database-check-k .9s}@keyframes pxi-database-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}49%{opacity:1}76%{stroke-dashoffset:0;opacity:1}}}.pxi-database-check [pathLength]{stroke-dasharray:1}";
  const shapes = "<path d=\"M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V11\"/><path class=\"m\" d=\"M4 12A8 3 0 0 0 12 15\"/><path class=\"t\" d=\"M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z\"/><path class=\"k\" pathLength=\"1\" d=\"M14.33 17.94L16.49 20.02A0.4 0.4 0 0 0 17.07 19.98L21.17 15\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="database-check" {css} {shapes} {...props} />

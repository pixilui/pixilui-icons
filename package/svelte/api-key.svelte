<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-api-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-api-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-key .k{animation:pxi-api-key-k 1.05s}@keyframes pxi-api-key-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px)}24%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) scale(-1,1)}58%{transform:translateY(-1.4px) scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1,1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-key .l{animation:pxi-api-key-l 1.05s}@keyframes pxi-api-key-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1.4px)}26%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-key .r{animation:pxi-api-key-r 1.05s}@keyframes pxi-api-key-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1.4px)}26%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-api-key .k{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"l\" d=\"M6 6.5L2.13 11.51A0.8 0.8 0 0 0 2.13 12.49L6 17.5\"/><path class=\"r\" d=\"M18 6.5L21.87 11.51A0.8 0.8 0 0 1 21.87 12.49L18 17.5\"/><g class=\"k\"><path d=\"M9.25 7a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path d=\"M12 9.75V19.5H14.5M12 16H14\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="api-key" {css} {shapes} {...props} />

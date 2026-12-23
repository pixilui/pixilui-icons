<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-option-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-option-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-option-key .l{animation:pxi-option-key-l .9s}@keyframes pxi-option-key-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-option-key .d{animation:pxi-option-key-d .9s}@keyframes pxi-option-key-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(8px);opacity:0}19%,44%{transform:translateX(-9px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:translateX(1.6px)}90%{transform:none}}}.pxi-option-key [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"l\" pathLength=\"1\" d=\"M3 6H7.75L14.5 18H21\"/><path class=\"d\" d=\"M14.5 6H21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="option-key" {css} {shapes} {...props} />

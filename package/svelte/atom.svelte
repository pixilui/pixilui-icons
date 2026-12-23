<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-atom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-atom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-atom .o{animation:pxi-atom-o .95s}@keyframes pxi-atom-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-14deg) scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(130deg) scale(1.02);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(118deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-atom .n{animation:pxi-atom-n .95s}@keyframes pxi-atom-n{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(2.2)}44%{transform:scale(1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(2.2)}82%{transform:none}}}.pxi-atom .o{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"o\" d=\"M2 12A10 4.1 0 1 1 22 12A10 4.1 0 1 1 2 12ZM7 3.34A10 4.1 60 1 1 17 20.66A10 4.1 60 1 1 7 3.34ZM17 3.34A10 4.1 120 1 1 7 20.66A10 4.1 120 1 1 17 3.34Z\"/><path class=\"n\" d=\"M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="atom" {css} {shapes} {...props} />

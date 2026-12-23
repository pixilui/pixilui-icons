<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-gradient-descent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gradient-descent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gradient-descent .b{animation:pxi-gradient-descent-b 1.3s}@keyframes pxi-gradient-descent-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(5.6px,-6.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(0,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translate(-4.3px,-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translate(0,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(2.4px,-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}86%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}93%{transform:translateX(-.8px)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gradient-descent .v{animation:pxi-gradient-descent-v 1.3s}@keyframes pxi-gradient-descent-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(3.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(1.4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-gradient-descent .v{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<path class=\"v\" d=\"M2.75 4.25C4 13.5 7.4 20 12 20C16.6 20 20 13.5 21.25 4.25\"/><path class=\"b\" d=\"M9.65 15.75a2.35 2.35 0 1 1 4.7 0a2.35 2.35 0 1 1 -4.7 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="gradient-descent" {css} {shapes} {...props} />

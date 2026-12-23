<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-confidence{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-confidence *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .c{animation:pxi-confidence-c 1.15s}@keyframes pxi-confidence-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.45)}38%{transform:scale(1,.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,1.05)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .l{animation:pxi-confidence-l 1.15s}@keyframes pxi-confidence-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-4.8px)}38%{transform:translateX(-4.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(.7px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .r{animation:pxi-confidence-r 1.15s}@keyframes pxi-confidence-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(4.8px)}38%{transform:translateX(4.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(-.7px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-confidence .m{animation:pxi-confidence-m 1.15s}@keyframes pxi-confidence-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(2.07,1)}38%{transform:scale(2.07,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(.84,1)}86%{transform:none}}}.pxi-confidence .c{transform-box:view-box;transform-origin:12px 15.25px}.pxi-confidence .m{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<path class=\"c\" d=\"M2 15.25C8.6 15.25 7.6 2.75 12 2.75C16.4 2.75 15.4 15.25 22 15.25\"/><path class=\"m\" d=\"M7.5 20H16.5\"/><path class=\"l\" d=\"M7.5 18.25V21.75\"/><path class=\"r\" d=\"M16.5 18.25V21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="confidence" {css} {shapes} {...props} />

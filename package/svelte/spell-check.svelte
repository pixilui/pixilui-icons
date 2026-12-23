<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-spell-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-spell-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spell-check .a{animation:pxi-spell-check-a .95s}@keyframes pxi-spell-check-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(.8px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-3px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(.6px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spell-check .b{animation:pxi-spell-check-b .95s}@keyframes pxi-spell-check-b{0%,12%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.8px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-3px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.6px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spell-check .k{animation:pxi-spell-check-k .95s}@keyframes pxi-spell-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}49%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-spell-check [pathLength]{stroke-dasharray:1}.pxi-spell-check .a{transform-box:view-box;transform-origin:6.25px 12.5px}.pxi-spell-check .b{transform-box:view-box;transform-origin:15.5px 12.5px}";
  const shapes = "<path class=\"a\" d=\"M2.26 12.5L5.79 4.1A0.5 0.5 0 0 1 6.71 4.1L10.24 12.5M3.62 9.27H8.88\"/><path class=\"b\" d=\"M12.5 12.5V3H15.4A2.35 2.35 0 0 1 15.4 7.7H12.5H16A2.4 2.4 0 0 1 16 12.5Z\"/><path class=\"k\" pathLength=\"1\" d=\"M10.5 18L13.63 20.91A0.5 0.5 0 0 0 14.34 20.89L21.25 13.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="spell-check" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-gavel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gavel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gavel .h{animation:pxi-gavel-h .95s}@keyframes pxi-gavel-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(38deg)}24%{transform:rotate(38deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gavel .b{animation:pxi-gavel-b .95s}@keyframes pxi-gavel-b{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(1px) scale(.8,1)}48%{transform:translateY(0) scale(1.1,1)}56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.8px) scale(.88,1)}80%{transform:none}}}.pxi-gavel .h{transform-box:view-box;transform-origin:19px 18.1px}.pxi-gavel .b{transform-box:view-box;transform-origin:7.5px 21.25px}";
  const shapes = "<g class=\"h\"><path d=\"M4.33 8.64A0.9 0.9 0 0 1 4.33 7.36L8.21 3.48A0.9 0.9 0 0 1 9.49 3.48L12.17 6.16A0.9 0.9 0 0 1 12.17 7.44L8.29 11.32A0.9 0.9 0 0 1 7.01 11.32Z\"/><path d=\"M7.3 1.9L13.8 8.4M2.8 6.4L9.3 12.9\"/><path d=\"M10.6 9.75L19 18.1\"/></g><path class=\"b\" d=\"M3 21.25H12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="gavel" {css} {shapes} {...props} />

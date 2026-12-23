<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-step-into{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-into *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-into .a{animation:pxi-step-into-a .85s}@keyframes pxi-step-into-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-2px) scale(.95,1.05);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(6px) scale(.6);opacity:0}37%{transform:translateY(-8px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}56%{transform:translateY(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.8px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-into .d{animation:pxi-step-into-d .85s}@keyframes pxi-step-into-d{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(1.4px) scale(1.4,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(0) scale(1)}54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(1.6px) scale(1.4,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateY(-.4px) scale(.95,1.05)}96%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M12 2.75L12 13M7.75 9.25L11.36 12.86A0.9 0.9 0 0 0 12.64 12.86L16.25 9.25\"/><path class=\"d\" d=\"M9.9 19a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="step-into" {css} {shapes} {...props} />

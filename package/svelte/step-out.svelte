<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-step-out{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-out *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-out .d{animation:pxi-step-out-d .85s}@keyframes pxi-step-out-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.4px) scale(1.4,.6);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-3px) scale(.8,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(.8px) scale(1.1,.9)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-out .a{animation:pxi-step-out-a .85s}@keyframes pxi-step-out-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(3px) scale(1.08,.85);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-10px);opacity:0}39%{transform:translateY(8px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateY(-1.8px)}88%{transform:translateY(.3px)}}}";
  const shapes = "<path class=\"a\" d=\"M12 13.5L12 3.25M7.75 7L11.36 3.39A0.9 0.9 0 0 1 12.64 3.39L16.25 7\"/><path class=\"d\" d=\"M9.9 19a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="step-out" {css} {shapes} {...props} />

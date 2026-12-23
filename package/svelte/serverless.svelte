<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-serverless{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-serverless *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-serverless .l{animation:pxi-serverless-l 1s}@keyframes pxi-serverless-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2.6px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.8px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-serverless .b{animation:pxi-serverless-b 1s}@keyframes pxi-serverless-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-6deg)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-serverless .a{animation:pxi-serverless-a 1s}@keyframes pxi-serverless-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(2deg)}78%{transform:none}}}.pxi-serverless .b{transform-box:view-box;transform-origin:12px 9.4px}.pxi-serverless .a{transform-box:view-box;transform-origin:10.5px 5px}.pxi-serverless .l{transform-box:view-box;transform-origin:12px 20.25px}";
  const shapes = "<g class=\"l\"><path class=\"a\" d=\"M6.75 3.75H8.4A2.2 2.2 0 0 1 10.4 5L16.4 18.6A2.6 2.6 0 0 0 18.8 20.25H19.25\"/><path class=\"b\" d=\"M12 9.4L6 20.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="serverless" {css} {shapes} {...props} />

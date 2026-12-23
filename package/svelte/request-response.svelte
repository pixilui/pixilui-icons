<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-request-response{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-request-response *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .x{animation:pxi-request-response-x 1.15s}@keyframes pxi-request-response-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateX(2px);opacity:0}16%{transform:translateX(-4px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{opacity:1}42%{transform:translateX(1.6px)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .y{animation:pxi-request-response-y 1.15s}@keyframes pxi-request-response-y{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateX(-2px);opacity:0}46%{transform:translateX(4px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:translateX(-1.6px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .b{animation:pxi-request-response-b 1.15s}@keyframes pxi-request-response-b{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{transform:translateX(1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-request-response .a{animation:pxi-request-response-a 1.15s}@keyframes pxi-request-response-a{0%,64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}73%{transform:translateX(-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-request-response .x{transform-box:view-box;transform-origin:6.75px 8px}.pxi-request-response .y{transform-box:view-box;transform-origin:17.25px 16px}";
  const shapes = "<path class=\"a\" d=\"M3 3V21\"/><path class=\"b\" d=\"M21 3V21\"/><path class=\"x\" d=\"M6.75 8L16.5 8M14.7 5.6L16.82 7.72A0.4 0.4 0 0 1 16.82 8.28L14.7 10.4\"/><path class=\"y\" d=\"M17.25 16L7.5 16M9.3 13.6L7.18 15.72A0.4 0.4 0 0 0 7.18 16.28L9.3 18.4\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="request-response" {css} {shapes} {...props} />

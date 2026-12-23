<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-test-tube{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-test-tube *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-tube .t{animation:pxi-test-tube-t 1.05s}@keyframes pxi-test-tube-t{0%{animation-timing-function:ease-in-out}8%{transform:rotate(-13deg);animation-timing-function:ease-in-out}18%{transform:translate(-1.4px,1.4px) rotate(12deg);animation-timing-function:ease-in-out}28%{transform:rotate(-13deg);animation-timing-function:ease-in-out}38%{transform:translate(-1.4px,1.4px) rotate(11deg);animation-timing-function:ease-in-out}48%{transform:rotate(-8deg);animation-timing-function:ease-in-out}58%{transform:rotate(5deg);animation-timing-function:ease-in-out}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-tube .b{animation:pxi-test-tube-b .64s calc(var(--i)*110ms)}@keyframes pxi-test-tube-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px);opacity:0}17%,44%{transform:translate(-4px,-5px) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{opacity:1}76%{transform:translateY(.8px) scale(1.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translate(0,0) scale(1)}}}.pxi-test-tube .t{transform-box:view-box;transform-origin:11px 12px}";
  const shapes = "<g class=\"t\"><path d=\"M14.25 3.25L20.75 9.75M15.5 4.5L4.9 15.1A2.9 2.9 0 0 0 8.9 19.1L19.5 8.5M9 11H16.9\"/></g><path class=\"b\" style=\"--i:0\" d=\"M17.95 15a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 15L18.26 15\"/><path class=\"b\" style=\"--i:1\" d=\"M14.7 19.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 19.5L15.01 19.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="test-tube" {css} {shapes} {...props} />

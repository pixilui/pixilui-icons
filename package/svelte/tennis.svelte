<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tennis{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tennis *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tennis .r{animation:pxi-tennis-r 1s}@keyframes pxi-tennis-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-34deg)}28%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(-5deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tennis .b{animation:pxi-tennis-b 1s}@keyframes pxi-tennis-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-2px,3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(-3px,3px);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(4px,-6px);opacity:0}51%,60%{transform:translate(-3px,-4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{opacity:1}82%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}}.pxi-tennis .r{transform-box:view-box;transform-origin:20.5px 20.5px}";
  const shapes = "<g class=\"r\"><path d=\"M2.75 9.25a6.5 6.5 0 1 1 13 0a6.5 6.5 0 1 1 -13 0Z\"/><path d=\"M13.9 13.9L20.5 20.5M5 6.75L13.5 6.75M3.5 11.25H15M7 3.25V15.25M11.5 3.25V15.25\"/></g><path class=\"b\" d=\"M17.6 5.5a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tennis" {css} {shapes} {...props} />

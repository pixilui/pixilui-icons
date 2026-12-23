<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-user-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-remove .m{animation:pxi-user-remove-m .8s}@keyframes pxi-user-remove-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(4px) scale(.3,1);opacity:0}19%,26%{transform:translateX(4px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}52%{transform:translateX(-1.2px) scale(1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-remove .u{animation:pxi-user-remove-u .8s}@keyframes pxi-user-remove-u{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-1.6px) rotate(-3deg) scale(.96)}78%{transform:translateX(.3px) rotate(.6deg)}}}.pxi-user-remove .u{transform-box:view-box;transform-origin:10.75px 20.75px}";
  const shapes = "<g class=\"u\"><path class=\"b\" d=\"M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35\"/><path class=\"h\" d=\"M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z\"/></g><path class=\"m\" d=\"M14.75 18H21.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="user-remove" {css} {shapes} {...props} />

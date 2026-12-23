<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-user-switch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-switch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-switch .w{animation:pxi-user-switch-w .95s}@keyframes pxi-user-switch-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(-6px);opacity:0}25%,28%{transform:translateX(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateX(-1px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-switch .u{animation:pxi-user-switch-u .95s}@keyframes pxi-user-switch-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(3px)}40%{transform:translateX(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.6px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-switch .v{animation:pxi-user-switch-v .95s}@keyframes pxi-user-switch-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(-3px)}40%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.6px)}82%{transform:none}}}";
  const shapes = "<g class=\"w\"><path class=\"b\" d=\"M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35\"/><path class=\"h\" d=\"M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z\"/></g><path class=\"u\" d=\"M15.75 16H21.25M18.9 13.4L21.5 16\"/><path class=\"v\" d=\"M21.25 20H15.75M18.1 22.6L15.5 20\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="user-switch" {css} {shapes} {...props} />

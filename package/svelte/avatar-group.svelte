<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-avatar-group{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-avatar-group *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-avatar-group .a{animation:pxi-avatar-group-a 1.05s}@keyframes pxi-avatar-group-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(.8px) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateX(-.8px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-avatar-group .b{animation:pxi-avatar-group-b 1.05s}@keyframes pxi-avatar-group-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3.4px)}26%{transform:translateX(-3.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-avatar-group .c{animation:pxi-avatar-group-c 1.05s}@keyframes pxi-avatar-group-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-7px)}30%{transform:translateX(-7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}";
  const shapes = "<g class=\"a\"><path d=\"M2 12a5.75 5.75 0 1 1 11.5 0a5.75 5.75 0 1 1 -11.5 0Z\"/><path d=\"M6.1 10.4a1.65 1.65 0 1 1 3.3 0a1.65 1.65 0 1 1 -3.3 0Z\"/><path d=\"M4.9 16.6C5.4 15.1 6.4 14.4 7.75 14.4C9.1 14.4 10.1 15.1 10.6 16.6\"/></g><path class=\"b\" d=\"M14.53 6.53A5.75 5.75 0 0 1 14.53 17.47\"/><path class=\"c\" d=\"M18.84 6.75A5.75 5.75 0 0 1 18.84 17.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="avatar-group" {css} {shapes} {...props} />

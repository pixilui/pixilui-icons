<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-emoji-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-emoji-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .f{animation:pxi-emoji-add-f 1.05s}@keyframes pxi-emoji-add-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(.6px) rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-.4px) rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-4deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .m{animation:pxi-emoji-add-m 1.05s}@keyframes pxi-emoji-add-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.5,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .e{animation:pxi-emoji-add-e 1.05s}@keyframes pxi-emoji-add-e{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .p{animation:pxi-emoji-add-p 1.05s}@keyframes pxi-emoji-add-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-90deg) scale(.4)}28%{transform:rotate(-90deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(8deg) scale(1.14)}74%{transform:none}}}.pxi-emoji-add .f{transform-box:view-box;transform-origin:10.75px 13.25px}.pxi-emoji-add .p{transform-box:view-box;transform-origin:18.75px 5.25px}";
  const shapes = "<g class=\"f\"><path d=\"M19.24 13.55A8.5 8.5 0 1 1 10.45 4.76\"/><path class=\"e\" d=\"M8 11V12M13.5 11V12\"/><path class=\"m\" d=\"M7.25 15.75A4.2 4.2 0 0 0 14.25 15.75\"/></g><path class=\"p\" d=\"M18.75 2.25L18.75 8.25M15.75 5.25L21.75 5.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="emoji-add" {css} {shapes} {...props} />

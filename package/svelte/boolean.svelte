<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-boolean{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-boolean *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boolean .f{animation:pxi-boolean-f 1.05s}@keyframes pxi-boolean-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(-.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(-1,1.04)}52%{transform:scale(-1,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:scale(1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boolean .a{animation:pxi-boolean-a 1.05s}@keyframes pxi-boolean-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(3px) scale(.2,1);opacity:0}78%{transform:translateX(3px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}81%{opacity:1}92%{transform:scale(1.12)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-boolean .b{animation:pxi-boolean-b 1.05s}@keyframes pxi-boolean-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.2,1);opacity:0}78%{transform:translateX(-3px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}81%{opacity:1}92%{transform:scale(1.12)}100%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M1.75 11.75A5.5 5.5 0 0 1 7.25 6.25L16.75 6.25A5.5 5.5 0 0 1 22.25 11.75L22.25 12.25A5.5 5.5 0 0 1 16.75 17.75L7.25 17.75A5.5 5.5 0 0 1 1.75 12.25ZM12 6.25V17.75\"/><path class=\"a\" d=\"M4.41 12.24L5.97 13.74A0.4 0.4 0 0 0 6.55 13.71L9.59 10.01\"/><path class=\"b\" d=\"M15.3 10.3L18.7 13.7M18.7 10.3L15.3 13.7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="boolean" {css} {shapes} {...props} />

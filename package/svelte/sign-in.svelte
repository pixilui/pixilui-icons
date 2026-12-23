<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sign-in{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sign-in *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-in .a{animation:pxi-sign-in-a .8s}@keyframes pxi-sign-in-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-1.2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(5.5px) scale(.5,.8);opacity:0}41%{transform:translateX(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateX(1px)}88%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-in .d{animation:pxi-sign-in-d .8s}@keyframes pxi-sign-in-d{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateX(.9px)}62%{transform:none}}}.pxi-sign-in .a{transform-box:view-box;transform-origin:14.75px 12px}";
  const shapes = "<path class=\"d\" d=\"M8.5 7.25L8.5 7A4.25 4.25 0 0 1 12.75 2.75L16.75 2.75A4.25 4.25 0 0 1 21 7L21 17A4.25 4.25 0 0 1 16.75 21.25L12.75 21.25A4.25 4.25 0 0 1 8.5 17L8.5 16.75\"/><path class=\"a\" d=\"M2.75 12L14.5 12M11.25 8.5L14.11 11.36A0.9 0.9 0 0 1 14.11 12.64L11.25 15.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sign-in" {css} {shapes} {...props} />

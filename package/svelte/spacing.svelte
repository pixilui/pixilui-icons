<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-spacing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-spacing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spacing .m{animation:pxi-spacing-m .9s}@keyframes pxi-spacing-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.15,1)}32%{transform:scale(.15,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.22,1)}74%{transform:scale(.97,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spacing .a{animation:pxi-spacing-a .9s}@keyframes pxi-spacing-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(6px)}34%{transform:translateX(6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(-1.6px)}76%{transform:translateX(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spacing .b{animation:pxi-spacing-b .9s}@keyframes pxi-spacing-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-6px)}34%{transform:translateX(-6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(1.6px)}76%{transform:translateX(-.3px)}90%{transform:none}}}.pxi-spacing .m{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"a\" d=\"M3 3.5V20.5\"/><path class=\"b\" d=\"M21 3.5V20.5\"/><g class=\"m\"><path d=\"M7 12H17\"/><path d=\"M9.25 9.25L6.92 11.58A0.6 0.6 0 0 0 6.92 12.42L9.25 14.75\"/><path d=\"M14.75 9.25L17.08 11.58A0.6 0.6 0 0 1 17.08 12.42L14.75 14.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="spacing" {css} {shapes} {...props} />

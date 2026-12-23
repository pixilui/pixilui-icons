<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mustache{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mustache *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mustache .a{animation:pxi-mustache-a 1s}@keyframes pxi-mustache-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mustache .b{animation:pxi-mustache-b 1s}@keyframes pxi-mustache-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-mustache .a{transform-box:view-box;transform-origin:12px 11.5px}.pxi-mustache .b{transform-box:view-box;transform-origin:12px 11.5px}";
  const shapes = "<path class=\"a\" d=\"M12 9.4C10.4 7.5 7.4 7.9 6 10.3C5 12 3.5 12.3 2.25 11.6C2.9 15.6 8.7 17.4 12 12.75\"/><path class=\"b\" d=\"M12 9.4C13.6 7.5 16.6 7.9 18 10.3C19 12 20.5 12.3 21.75 11.6C21.1 15.6 15.3 17.4 12 12.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mustache" {css} {shapes} {...props} />

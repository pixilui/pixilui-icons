<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-broom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-broom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-broom .b{animation:pxi-broom-b 1.1s}@keyframes pxi-broom-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-broom .d{animation:pxi-broom-d 1.1s}@keyframes pxi-broom-d{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateX(3px) scale(.3,1);opacity:0}33%,42%{transform:translateX(-7px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}66%{transform:translateX(1.6px) scale(1.3,1)}84%{transform:none}}}.pxi-broom .b{transform-box:view-box;transform-origin:19.75px 3px}";
  const shapes = "<g class=\"b\"><path d=\"M19.75 3L13.25 10.5\"/><path d=\"M10.5 9.25L15.25 13.4L13.9 14.9L9 10.75Z\"/><path d=\"M9 10.75C7.8 13.4 5.4 15.1 2.75 15.75C4.2 18.2 6.5 20.25 9.75 21.25C12 19.8 13.5 17.5 13.9 14.9M6.6 18.9L9 16.4\"/></g><path class=\"d\" d=\"M17.5 21.25H21.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="broom" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-beach{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-beach *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beach .c{animation:pxi-beach-c 1.1s}@keyframes pxi-beach-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.3,1)}26%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.1,1.05)}68%{transform:scale(.98)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beach .u{animation:pxi-beach-u 1.1s}@keyframes pxi-beach-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-beach .w{animation:pxi-beach-w 1.1s}@keyframes pxi-beach-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(2px) scale(1,-.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-1.6px) scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-beach .u{transform-box:view-box;transform-origin:15.75px 18.5px}.pxi-beach .c{transform-box:view-box;transform-origin:11.4px 8.7px}";
  const shapes = "<g class=\"u\"><path class=\"c\" d=\"M4 11.5A8.3 8.3 0 0 1 18.5 6L4 11.5M8.8 9.7C8.3 6.6 8.7 4 10 2.7C12 3 13.7 4.9 14.4 7.6\"/><path d=\"M11.4 8.7L15.75 18.5\"/></g><path class=\"w\" d=\"M2.5 20.5C4 19 5.6 19 7.25 20.5C8.9 22 10.4 22 12 20.5C13.6 19 15.1 19 16.75 20.5C18.4 22 20 22 21.5 20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="beach" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-link-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-link-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-add .a{animation:pxi-link-add-a .95s}@keyframes pxi-link-add-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-2.4px,2.4px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(1px,-1px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-.3px,.3px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-add .b{animation:pxi-link-add-b .95s}@keyframes pxi-link-add-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(2px,-2px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(-1px,1px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(.3px,-.3px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-add .m{animation:pxi-link-add-m .95s}@keyframes pxi-link-add-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.1)}34%{transform:scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.25)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link-add .k{animation:pxi-link-add-k .95s}@keyframes pxi-link-add-k{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}42%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(8deg) scale(1.4)}88%{transform:scale(.97)}}}.pxi-link-add .k{transform-box:view-box;transform-origin:19.25px 18.75px}";
  const shapes = "<path class=\"a\" d=\"M7.05 10.23L5.11 12.18A4.75 4.75 0 0 0 11.82 18.89L13.77 16.95\"/><path class=\"b\" d=\"M10.23 7.05L12.18 5.11A4.75 4.75 0 0 1 18.89 11.82L16.95 13.77\"/><path class=\"m\" d=\"M9.5 14.5L14.5 9.5\"/><path class=\"k\" d=\"M19.25 16.25L19.25 21.25M16.75 18.75L21.75 18.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="link-add" {css} {shapes} {...props} />

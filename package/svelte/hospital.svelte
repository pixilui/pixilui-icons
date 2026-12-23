<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-hospital{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hospital *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hospital .b{animation:pxi-hospital-b .95s}@keyframes pxi-hospital-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.06,.78)}24%{transform:scale(1.06,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.96,1.07)}62%{transform:scale(1.01,.98)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hospital .s{animation:pxi-hospital-s .95s}@keyframes pxi-hospital-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.6px) rotate(0deg) scale(.7)}24%{transform:translateY(2.6px) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-.7px) rotate(180deg) scale(1.4)}72%{transform:rotate(180deg) scale(.97)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-hospital .b{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<g class=\"b\"><path d=\"M4.5 21.25V6.5A3.75 3.75 0 0 1 8.25 2.75H15.75A3.75 3.75 0 0 1 19.5 6.5V21.25\"/><path d=\"M9.25 21.25V17.25A1.5 1.5 0 0 1 10.75 15.75H13.25A1.5 1.5 0 0 1 14.75 17.25V21.25\"/></g><path d=\"M2.5 21.25H21.5\"/><path class=\"s\" d=\"M12 6L12 11.5M9.25 8.75L14.75 8.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="hospital" {css} {shapes} {...props} />

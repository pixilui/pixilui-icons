<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-eclipse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eclipse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eclipse .m{animation:pxi-eclipse-m 1.25s}@keyframes pxi-eclipse-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-3.6px,3.6px) scale(1.12)}50%{transform:translate(-3.6px,3.6px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translate(.6px,-.6px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eclipse .s{animation:pxi-eclipse-s 1.25s}@keyframes pxi-eclipse-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-52deg) scale(.96)}50%{transform:rotate(-52deg) scale(.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(4deg)}96%{transform:none}}}.pxi-eclipse .s{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"s\" d=\"M12 2.75A9.25 9.25 0 1 0 21.25 12\"/><path class=\"m\" d=\"M9.95 8.4a5.65 5.65 0 1 1 11.3 0a5.65 5.65 0 1 1 -11.3 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="eclipse" {css} {shapes} {...props} />

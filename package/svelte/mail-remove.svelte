<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mail-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-remove .s{animation:pxi-mail-remove-s .95s}@keyframes pxi-mail-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(2px) scale(1.2,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(-6px)}44%{transform:translateX(-5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-remove .m{animation:pxi-mail-remove-m .95s}@keyframes pxi-mail-remove-m{0%,20%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateX(-3px) rotate(-12deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1px) rotate(4deg)}76%{transform:rotate(-1deg)}90%{transform:none}}}.pxi-mail-remove .m{transform-box:view-box;transform-origin:6px 19.75px}";
  const shapes = "<g class=\"m\"><path d=\"M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25\"/><path class=\"f\" d=\"M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6\"/></g><path class=\"s\" d=\"M15.25 18.5L21.25 18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mail-remove" {css} {shapes} {...props} />

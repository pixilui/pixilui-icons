<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-ignore{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-ignore *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-ignore .s{animation:pxi-git-ignore-s 1.05s}@keyframes pxi-git-ignore-s{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-ignore .d{animation:pxi-git-ignore-d 1.05s}@keyframes pxi-git-ignore-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03)}34%{transform:scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.86);opacity:.25;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1);opacity:1}}}.pxi-git-ignore [pathLength]{stroke-dasharray:1}";
  const shapes = "<g class=\"d\"><path d=\"M4.25 8V6.75A4 4 0 0 1 8.25 2.75M12 2.75H13.25L19.25 8.75V10M19.75 14V17.25A4 4 0 0 1 17 21M13 21.25H8.25A4 4 0 0 1 4.25 17.25V16M4.25 13V11\"/></g><path class=\"s\" pathLength=\"1\" d=\"M2.75 21.25L21.25 2.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-ignore" {css} {shapes} {...props} />

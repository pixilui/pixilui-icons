<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tree-view{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tree-view *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tree-view .r{animation:pxi-tree-view-r .95s}@keyframes pxi-tree-view-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(.96,1.12)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tree-view .l{animation:pxi-tree-view-l .95s}@keyframes pxi-tree-view-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tree-view .b{animation:pxi-tree-view-b .8s calc(var(--i)*110ms)}@keyframes pxi-tree-view-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.3);opacity:0}34%{transform:translateX(-5px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}68%{transform:translateX(1px) scale(1.05)}100%{transform:translateX(0) scale(1)}}}.pxi-tree-view [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"r\" d=\"M2.5 4.3A1.8 1.8 0 0 1 4.3 2.5L7.7 2.5A1.8 1.8 0 0 1 9.5 4.3L9.5 5.7A1.8 1.8 0 0 1 7.7 7.5L4.3 7.5A1.8 1.8 0 0 1 2.5 5.7Z\"/><path class=\"l\" pathLength=\"1\" d=\"M6 7.5V17A2 2 0 0 0 8 19H12.5M6 11.5H12.5\"/><path class=\"b\" style=\"--i:0\" d=\"M12.5 10.8A1.8 1.8 0 0 1 14.3 9L19.7 9A1.8 1.8 0 0 1 21.5 10.8L21.5 12.2A1.8 1.8 0 0 1 19.7 14L14.3 14A1.8 1.8 0 0 1 12.5 12.2Z\"/><path class=\"b\" style=\"--i:1\" d=\"M12.5 18.3A1.8 1.8 0 0 1 14.3 16.5L19.7 16.5A1.8 1.8 0 0 1 21.5 18.3L21.5 19.7A1.8 1.8 0 0 1 19.7 21.5L14.3 21.5A1.8 1.8 0 0 1 12.5 19.7Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tree-view" {css} {shapes} {...props} />

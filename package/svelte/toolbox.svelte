<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-toolbox{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-toolbox *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbox .t{animation:pxi-toolbox-t 1s}@keyframes pxi-toolbox-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-.8px) rotate(15deg)}36%{transform:translateY(-.8px) rotate(15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.4px) rotate(-1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbox .l{animation:pxi-toolbox-l 1s}@keyframes pxi-toolbox-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1.8px)}48%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbox .b{animation:pxi-toolbox-b 1s}@keyframes pxi-toolbox-b{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.04,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(.99,1.03)}86%{transform:none}}}.pxi-toolbox .t{transform-box:view-box;transform-origin:21.5px 12.75px}.pxi-toolbox .b{transform-box:view-box;transform-origin:12px 20.75px}";
  const shapes = "<g class=\"t\"><path d=\"M7.75 7.25V5.75A2.5 2.5 0 0 1 10.25 3.25H13.75A2.5 2.5 0 0 1 16.25 5.75V7.25\"/><path d=\"M2.5 12.75V10.25A3 3 0 0 1 5.5 7.25H18.5A3 3 0 0 1 21.5 10.25V12.75Z\"/><path class=\"l\" d=\"M8 11.25V15M16 11.25V15\"/></g><path class=\"b\" d=\"M3.5 12.75V17.75A3 3 0 0 0 6.5 20.75H17.5A3 3 0 0 0 20.5 17.75V12.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="toolbox" {css} {shapes} {...props} />

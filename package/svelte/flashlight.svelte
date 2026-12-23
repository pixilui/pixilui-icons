<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-flashlight{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flashlight *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flashlight .f{animation:pxi-flashlight-f 1s}@keyframes pxi-flashlight-f{0%{animation-timing-function:ease-in-out}8%{transform:rotate(-15deg);animation-timing-function:ease-in-out}18%{transform:rotate(13deg);animation-timing-function:ease-in-out}28%{transform:rotate(-9deg);animation-timing-function:ease-in-out}38%{transform:rotate(4deg);animation-timing-function:ease-in-out}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flashlight .r{animation:pxi-flashlight-r .76s calc(var(--i)*40ms)}@keyframes pxi-flashlight-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:scale(0)}40%{transform:translate(-2px,2px) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(.4px,-.4px) scale(1.3)}78%{transform:scale(.9)}100%{transform:translate(0,0) scale(1)}}}.pxi-flashlight .f{transform-box:view-box;transform-origin:6px 18px}";
  const shapes = "<g class=\"f\"><path d=\"M13.25 6.5L17.5 10.75L14.6 13.6L7.4 20.6A2 2 0 0 1 4.6 20.6L3.4 19.4A2 2 0 0 1 3.4 16.6L10.4 9.4Z\"/><path class=\"s\" d=\"M8.75 14.25L9.75 15.25\"/></g><path class=\"r\" style=\"--i:0\" d=\"M16 3.75L16.25 2.5\"/><path class=\"r\" style=\"--i:1\" d=\"M18.75 5.25L20.75 3.25\"/><path class=\"r\" style=\"--i:2\" d=\"M20.25 8L21.5 7.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="flashlight" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-genie-lamp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-genie-lamp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-genie-lamp .l{animation:pxi-genie-lamp-l 1.15s}@keyframes pxi-genie-lamp-l{0%{animation-timing-function:ease-in-out}9%{transform:translateX(-1px) rotate(-5deg);animation-timing-function:ease-in-out}18%{transform:translateX(1px) rotate(5deg);animation-timing-function:ease-in-out}27%{transform:translateX(-1px) rotate(-5deg);animation-timing-function:ease-in-out}36%{transform:translateX(1px) rotate(5deg);animation-timing-function:ease-in-out}46%{transform:scale(1.03,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.99,1.03)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-genie-lamp .s{animation:pxi-genie-lamp-s 1.15s}@keyframes pxi-genie-lamp-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-2px) scale(.5);opacity:0}15%,42%{transform:translate(4px,7px) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}72%{transform:translateY(-.8px) rotate(100deg) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-genie-lamp .l{transform-box:view-box;transform-origin:12px 21.75px}.pxi-genie-lamp .s{transform-box:view-box;transform-origin:17.25px 5.4px}";
  const shapes = "<g class=\"l\"><path d=\"M8 14.5C10 13.5 14 13.5 15.75 14.25C18 15 19.5 13.4 21.75 11.5C21.5 16.5 17.75 19 13.5 19H10.5C7.75 19 5.75 17.6 5.25 15.5\"/><path d=\"M6.25 17.25C3.5 17.5 2 15.75 2.25 13.75C2.5 12 5 11.75 6 13.25C6.4 13.9 7 14.5 8 14.5\"/><path d=\"M9.25 21.75H15M12 19V21.75\"/><path d=\"M10.25 13.75A1.9 1.9 0 0 1 13.9 13.75\"/></g><path class=\"s\" d=\"M17.25 1.5Q18.03 4.62 21.15 5.4Q18.03 6.18 17.25 9.3Q16.47 6.18 13.35 5.4Q16.47 4.62 17.25 1.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="genie-lamp" {css} {shapes} {...props} />

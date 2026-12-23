<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-presentation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-presentation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-presentation .s{animation:pxi-presentation-s .9s}@keyframes pxi-presentation-s{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,.25)}36%{transform:scale(1,.25);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.06)}74%{transform:scale(1,.99)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-presentation .l{animation:pxi-presentation-l .9s}@keyframes pxi-presentation-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,52%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-presentation .b{animation:pxi-presentation-b .9s}@keyframes pxi-presentation-b{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.6px)}64%{transform:none}}}.pxi-presentation [pathLength]{stroke-dasharray:1}.pxi-presentation .s{transform-box:view-box;transform-origin:12px 3.5px}";
  const shapes = "<path class=\"b\" d=\"M2.25 3.5H21.75\"/><path d=\"M12 16.5V18.25L8.25 21.5M12 18.25L15.75 21.5\"/><path class=\"s\" d=\"M3.75 3.5L3.75 13.5A3 3 0 0 0 6.75 16.5L17.25 16.5A3 3 0 0 0 20.25 13.5L20.25 3.5\"/><path class=\"l\" pathLength=\"1\" d=\"M7.75 12.25L10.28 9.5A0.7 0.7 0 0 1 11.26 9.46L12.49 10.54A0.7 0.7 0 0 0 13.47 10.5L16.25 7.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="presentation" {css} {shapes} {...props} />

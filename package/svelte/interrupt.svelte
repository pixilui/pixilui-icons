<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-interrupt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-interrupt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-interrupt .b{animation:pxi-interrupt-b .95s}@keyframes pxi-interrupt-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-3px) rotate(-6deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(-9px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}25%{transform:translateY(-9px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(1.6px) scale(1.05,.94);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.8px) rotate(3deg)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-interrupt .l{animation:pxi-interrupt-l .95s}@keyframes pxi-interrupt-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(1.5,1)}34%{transform:scale(1.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-1.4px) scale(.8,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-interrupt .r{animation:pxi-interrupt-r .95s}@keyframes pxi-interrupt-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(1.5,1)}34%{transform:scale(1.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.4px) scale(.8,1)}78%{transform:none}}}.pxi-interrupt .l{transform-box:view-box;transform-origin:2px 12px}.pxi-interrupt .r{transform-box:view-box;transform-origin:22px 12px}";
  const shapes = "<path class=\"l\" d=\"M2 12H6.75\"/><path class=\"r\" d=\"M17.25 12H22\"/><path class=\"b\" d=\"M13.18 6.16A0.5 0.5 0 0 0 12.27 5.77L7.72 12.71A0.5 0.5 0 0 0 8.14 13.48L11.21 13.48A0.5 0.5 0 0 1 11.69 14.1L10.82 17.84A0.5 0.5 0 0 0 11.73 18.23L16.28 11.29A0.5 0.5 0 0 0 15.86 10.52L12.79 10.52A0.5 0.5 0 0 1 12.31 9.9Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="interrupt" {css} {shapes} {...props} />

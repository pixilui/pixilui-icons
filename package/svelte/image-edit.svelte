<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-image-edit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-image-edit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-edit .e{animation:pxi-image-edit-e 1.05s}@keyframes pxi-image-edit-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-13px,6px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-8px,2.6px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-1px,8px) rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.8px,-1px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-edit .h{animation:pxi-image-edit-h 1.05s}@keyframes pxi-image-edit-h{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}9%{stroke-dashoffset:-1;opacity:1}9.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}}.pxi-image-edit [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"f\" d=\"M12 3H8A5 5 0 0 0 3 8V16A5 5 0 0 0 8 21H16A5 5 0 0 0 21 16V12\"/><path class=\"h\" pathLength=\"1\" d=\"M3.75 18.25L8.27 13.73A1.6 1.6 0 0 1 10.53 13.73L17.8 21\"/><path class=\"e\" d=\"M19.08 2.65A1.4 1.4 0 0 1 21.06 2.65L21.55 3.14A1.4 1.4 0 0 1 21.55 5.12L17.04 9.64A0.5 0.5 0 0 1 16.82 9.76L14.36 10.46A0.5 0.5 0 0 1 13.74 9.84L14.44 7.38A0.5 0.5 0 0 1 14.56 7.16Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="image-edit" {css} {shapes} {...props} />

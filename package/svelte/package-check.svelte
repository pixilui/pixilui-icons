<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-package-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-package-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-check .b{animation:pxi-package-check-b .95s}@keyframes pxi-package-check-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.06,1)}24%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.06,1)}64%{transform:scale(.98,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package-check .k{animation:pxi-package-check-k .95s}@keyframes pxi-package-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}49%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-package-check [pathLength]{stroke-dasharray:1}.pxi-package-check .b{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"b\"><path d=\"M11 21.2L4.32 17.46A1.6 1.6 0 0 1 3.5 16.06L3.5 7.94A1.6 1.6 0 0 1 4.32 6.54L11.22 2.69A1.6 1.6 0 0 1 12.78 2.69L19.68 6.54A1.6 1.6 0 0 1 20.5 7.94L20.5 11\"/><path d=\"M3.9 7.2L12 11.75L20.1 7.2M12 11.75V15\"/></g><path class=\"k\" pathLength=\"1\" d=\"M14.18 18.09L16.34 20.17A0.4 0.4 0 0 0 16.92 20.13L21.02 15.14\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="package-check" {css} {shapes} {...props} />

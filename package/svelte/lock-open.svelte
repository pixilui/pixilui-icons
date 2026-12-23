<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-lock-open{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lock-open *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock-open .s{animation:pxi-lock-open-s .85s}@keyframes pxi-lock-open-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.6px) rotate(14deg)}40%{transform:translateY(.6px) rotate(14deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.9px) rotate(-15deg)}80%{transform:rotate(3deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock-open .b{animation:pxi-lock-open-b .85s}@keyframes pxi-lock-open-b{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(.7px) scale(1.02,.97)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock-open .k{animation:pxi-lock-open-k .85s}@keyframes pxi-lock-open-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(98deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:rotate(90deg)}62%{transform:rotate(90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(0deg)}}}.pxi-lock-open .s{transform-box:view-box;transform-origin:8px 8.75px}.pxi-lock-open .b{transform-box:view-box;transform-origin:12px 21.75px}.pxi-lock-open .k{transform-box:view-box;transform-origin:12px 14.6px}";
  const shapes = "<path class=\"s\" d=\"M8 8.75V6.25A4 4 0 0 1 15.7 4.8\"/><g class=\"b\"><path d=\"M4.85 14.6a7.15 7.15 0 1 1 14.3 0a7.15 7.15 0 1 1 -14.3 0Z\"/><path class=\"k\" d=\"M12 13.25V16\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="lock-open" {css} {shapes} {...props} />

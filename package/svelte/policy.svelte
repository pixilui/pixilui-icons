<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-policy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-policy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-policy .g{animation:pxi-policy-hit .65s}@keyframes pxi-policy-hit{0%{animation-timing-function:ease-out}30%{transform:rotate(-34deg)}48%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(-3deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-policy .s{animation:pxi-policy-s .65s}@keyframes pxi-policy-s{48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.93)}}}.pxi-policy .g{transform-box:view-box;transform-origin:8.5px 15.5px}";
  const shapes = "<path class=\"s\" d=\"M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z\"/><g class=\"g\"><path d=\"M11.91 8.28A0.9 0.9 0 0 1 13.18 8.28L15.72 10.82A0.9 0.9 0 0 1 15.72 12.09L14.59 13.22A0.9 0.9 0 0 1 13.32 13.22L10.78 10.68A0.9 0.9 0 0 1 10.78 9.41ZM12.05 11.95L8.5 15.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="policy" {css} {shapes} {...props} />

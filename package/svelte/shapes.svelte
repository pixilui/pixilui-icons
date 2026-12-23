<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-shapes{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shapes *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shapes .t{animation:pxi-shapes-t .85s}@keyframes pxi-shapes-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1.6px) rotate(60deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.5px) rotate(120deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.2px) rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shapes .s{animation:pxi-shapes-s .85s}@keyframes pxi-shapes-s{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(96deg) scale(.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shapes .c{animation:pxi-shapes-c .85s}@keyframes pxi-shapes-c{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(.7px) scale(1.08,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-2.6px) scale(.97,1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.6px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.5px)}}}.pxi-shapes .t{transform-box:view-box;transform-origin:12px 7.65px}.pxi-shapes .c{transform-box:view-box;transform-origin:17.25px 21.1px}";
  const shapes = "<path class=\"t\" d=\"M10.55 4.34A1.7 1.7 0 0 1 13.45 4.34L15.65 7.91A1.7 1.7 0 0 1 14.2 10.5L9.8 10.5A1.7 1.7 0 0 1 8.35 7.91Z\"/><path class=\"s\" d=\"M3 15.7A2.2 2.2 0 0 1 5.2 13.5L8.3 13.5A2.2 2.2 0 0 1 10.5 15.7L10.5 18.8A2.2 2.2 0 0 1 8.3 21L5.2 21A2.2 2.2 0 0 1 3 18.8Z\"/><path class=\"c\" d=\"M13.4 17.25a3.85 3.85 0 1 1 7.7 0a3.85 3.85 0 1 1 -7.7 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="shapes" {css} {shapes} {...props} />

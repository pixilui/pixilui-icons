<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mushroom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mushroom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mushroom .c{animation:pxi-mushroom-c 1s}@keyframes pxi-mushroom-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(4px) scale(1.08,.72)}28%{transform:translateY(4px) scale(1.08,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1.8px) scale(.95,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateY(.6px) scale(1.03,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mushroom .s{animation:pxi-mushroom-s 1s}@keyframes pxi-mushroom-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.15,.5)}28%{transform:scale(1.15,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.94,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(1.03,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mushroom .d{animation:pxi-mushroom-d 1s}@keyframes pxi-mushroom-d{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.16)}72%{transform:none}}}.pxi-mushroom .s{transform-box:view-box;transform-origin:12px 21px}.pxi-mushroom .c{transform-box:view-box;transform-origin:12px 13.75px}";
  const shapes = "<g class=\"c\"><path d=\"M2.75 12C2.75 6.6 7 3 12 3C17 3 21.25 6.6 21.25 12A1.75 1.75 0 0 1 19.5 13.75H4.5A1.75 1.75 0 0 1 2.75 12Z\"/><path class=\"d\" d=\"M7.6 8.9a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path class=\"d\" d=\"M14.7 7.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 7.6L15.01 7.6M16.45 10.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.75 10.75L16.76 10.75\"/></g><path class=\"s\" d=\"M9.25 13.75L8.4 18.4A2.25 2.25 0 0 0 10.6 21H13.4A2.25 2.25 0 0 0 15.6 18.4L14.75 13.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mushroom" {css} {shapes} {...props} />

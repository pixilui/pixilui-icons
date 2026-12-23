<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-forklift{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-forklift *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forklift .c{animation:pxi-forklift-c 1.1s}@keyframes pxi-forklift-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(-9px)}48%{transform:translateY(-9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forklift .t{animation:pxi-forklift-t 1.1s}@keyframes pxi-forklift-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-2.4deg)}48%{transform:rotate(-2.4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(1deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-forklift .m{animation:pxi-forklift-m 1.1s}@keyframes pxi-forklift-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(.3px)}88%{transform:none}}}.pxi-forklift .t{transform-box:view-box;transform-origin:5px 21px}";
  const shapes = "<g class=\"t\"><path d=\"M2.75 18.5V13.5A2.25 2.25 0 0 1 5 11.25H6.25V6.25A1.5 1.5 0 0 1 7.75 4.75H9.9A1.5 1.5 0 0 1 11.3 5.7L14 13V18.5\"/><path d=\"M7.4 18.75H9.75M6.25 11.25H9.5\"/><path d=\"M2.9 19a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/><path d=\"M9.9 19a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/></g><path class=\"m\" d=\"M16.5 3V19.5\"/><g class=\"c\"><path d=\"M16.5 19.5H22.25\"/><path d=\"M17.4 14.35A1.1 1.1 0 0 1 18.5 13.25L20.9 13.25A1.1 1.1 0 0 1 22 14.35L22 16.75A1.1 1.1 0 0 1 20.9 17.85L18.5 17.85A1.1 1.1 0 0 1 17.4 16.75Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="forklift" {css} {shapes} {...props} />

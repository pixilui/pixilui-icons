<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-persona{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-persona *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-persona .m{animation:pxi-persona-m 1.1s}@keyframes pxi-persona-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(1.6px) rotate(17deg)}34%{transform:translateY(1.6px) rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-.8px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(2deg)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-persona .e{animation:pxi-persona-e 1.1s}@keyframes pxi-persona-e{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1,.1)}40%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.15,1.6)}78%{transform:none}}}.pxi-persona .m{transform-box:view-box;transform-origin:20px 21.5px}";
  const shapes = "<g class=\"m\"><path d=\"M2.25 8.75C2.25 6.5 3.9 5.25 6 5.25C8.5 5.25 10 6.5 12 6.5C14 6.5 15.5 5.25 18 5.25C20.1 5.25 21.75 6.5 21.75 8.75C21.75 12.75 19.5 15.5 16.5 15.5C14.25 15.5 13.75 13.25 12 13.25C10.25 13.25 9.75 15.5 7.5 15.5C4.5 15.5 2.25 12.75 2.25 8.75Z\"/><path class=\"e\" d=\"M6.25 10.25A1.9 1.9 0 0 1 9.4 10.25M14.6 10.25A1.9 1.9 0 0 1 17.75 10.25\"/><path d=\"M20 13.4V21.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="persona" {css} {shapes} {...props} />

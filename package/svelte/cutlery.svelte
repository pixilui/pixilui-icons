<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cutlery{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cutlery *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cutlery .f{animation:pxi-cutlery-f 1s}@keyframes pxi-cutlery-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px) rotate(-20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(1px) rotate(17deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-2deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cutlery .k{animation:pxi-cutlery-k 1s}@keyframes pxi-cutlery-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1px) rotate(20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(-1px) rotate(-17deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(2deg)}90%{transform:none}}}.pxi-cutlery .f{transform-box:view-box;transform-origin:8px 21.25px}.pxi-cutlery .k{transform-box:view-box;transform-origin:17.75px 21.25px}";
  const shapes = "<path class=\"f\" d=\"M5 2.75V7A3 3 0 0 0 11 7V2.75M8 2.75V21.25\"/><path class=\"k\" d=\"M17.75 21.25V2.75C15.4 3.9 14 6.6 14 10.5V14H17.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cutlery" {css} {shapes} {...props} />

<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-snowflake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-snowflake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snowflake .s{animation:pxi-snowflake-s 1.1s}@keyframes pxi-snowflake-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(6px) rotate(60deg) scale(.7);opacity:0}21%,24%{transform:translateY(-7px) rotate(-120deg) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}60%{transform:translateY(1px) rotate(8deg) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-3deg)}92%{transform:none}}}.pxi-snowflake .s{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"s\"><path d=\"M12 2.5L12 21.5\"/><path d=\"M20.23 7.25L3.77 16.75\"/><path d=\"M20.23 16.75L3.77 7.25\"/><path d=\"M9.4 3.6L11.78 6.16A0.3 0.3 0 0 0 12.22 6.16L14.6 3.6\"/><path d=\"M17.97 5.55L16.94 8.89A0.3 0.3 0 0 0 17.16 9.27L20.57 10.05\"/><path d=\"M20.57 13.95L17.16 14.73A0.3 0.3 0 0 0 16.94 15.11L17.97 18.45\"/><path d=\"M14.6 20.4L12.22 17.84A0.3 0.3 0 0 0 11.78 17.84L9.4 20.4\"/><path d=\"M6.03 18.45L7.06 15.11A0.3 0.3 0 0 0 6.84 14.73L3.43 13.95\"/><path d=\"M3.43 10.05L6.84 9.27A0.3 0.3 0 0 0 7.06 8.89L6.03 5.55\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="snowflake" {css} {shapes} {...props} />

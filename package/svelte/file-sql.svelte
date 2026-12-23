<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-sql{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-sql *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-sql .a{animation:pxi-file-sql-a .56s calc(var(--i)*90ms)}@keyframes pxi-file-sql-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.4px) scale(1,.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-4px) scale(1,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-sql .p{animation:pxi-file-sql-p .9s}@keyframes pxi-file-sql-p{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-file-sql .a{transform-box:view-box;transform-origin:12px 20.5px}";
  const shapes = "<path class=\"p\" d=\"M4.25 11V6.75A4.25 4.25 0 0 1 8.5 2.5H12.75A2.2 2.2 0 0 1 14.3 3.15L19.1 7.95A2.2 2.2 0 0 1 19.75 9.5V11M13.25 2.75V7A2 2 0 0 0 15.25 9H19.5\"/><path class=\"a\" style=\"--i:0\" d=\"M7.5 15.2C7.15 14.7 6.55 14.5 5.75 14.5C4.75 14.5 4 15.1 4 16C4 18 7.5 17 7.5 19C7.5 19.9 6.75 20.5 5.75 20.5C4.95 20.5 4.25 20.2 3.9 19.6\"/><path class=\"a\" style=\"--i:1\" d=\"M10.25 16.5A2 2 0 0 1 14.25 16.5V18.5A2 2 0 0 1 10.25 18.5ZM13 19L14.75 20.9\"/><path class=\"a\" style=\"--i:2\" d=\"M17 14.5V20.5H19.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-sql" {css} {shapes} {...props} />

<script>
  import { inside } from "./markup.js";

  let { id, css, shapes, size = 24, still = false, class: className = "", ...rest } = $props();
  let named = $derived(rest["aria-label"] != null || rest["aria-labelledby"] != null);
</script>

<svg
  viewBox="0 0 24 24"
  width={size}
  height={size}
  fill="none"
  stroke="currentColor"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden={named ? undefined : "true"}
  role={named ? "img" : undefined}
  {...rest}
  data-pxi-still={still ? "" : undefined}
  class={"pxi pxi-" + id + (className ? " " + className : "")}
>{@html inside(css, shapes, still)}</svg>

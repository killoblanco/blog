import { visit } from "unist-util-visit";

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function remarkMermaid() {
  return function (tree) {
    visit(tree, "code", (node, index, parent) => {
      if (
        !parent ||
        index === undefined ||
        node.lang?.toLowerCase() !== "mermaid"
      ) {
        return;
      }

      parent.children[index] = {
        type: "html",
        value: `<pre class="mermaid">${escapeHtml(node.value)}</pre>`,
      };
    });
  };
}

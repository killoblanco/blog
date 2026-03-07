import { createMermaidRenderer } from "mermaid-isomorphic";
import { visit } from "unist-util-visit";

const renderMermaidDiagram = createMermaidRenderer();

function encodeSvgDataUri(svg) {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function escapeAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function createImageMarkup(result, variant) {
  return `<img alt="" aria-hidden="true" class="mermaid-diagram__image mermaid-diagram__image--${variant}" decoding="async" height="${result.height}" loading="lazy" src="${encodeSvgDataUri(result.svg)}" width="${result.width}">`;
}

function createWrapperMarkup(lightResult, darkResult) {
  const label = lightResult.description || lightResult.title || "";
  const accessibility = label
    ? ` aria-label="${escapeAttribute(label)}" role="img"`
    : "";

  return `<div class="mermaid-diagram"${accessibility}>${createImageMarkup(lightResult, "light")}${createImageMarkup(darkResult, "dark")}</div>`;
}

async function renderVariant(source, variant, prefix) {
  const [result] = await renderMermaidDiagram([source], {
    mermaidOptions: {
      darkMode: variant === "dark",
      deterministicIds: true,
      deterministicIDSeed: prefix,
      fontFamily: "Plus Jakarta Sans Variable, Arial, sans-serif",
      theme: variant === "dark" ? "dark" : "base",
    },
    prefix,
  });

  if (result.status !== "fulfilled") {
    throw result.reason;
  }

  return result.value;
}

export function remarkMermaid() {
  return async function (tree, file) {
    const renderJobs = [];
    let diagramIndex = 0;

    visit(tree, "code", (node, index, parent) => {
      if (
        !parent ||
        index === undefined ||
        node.lang?.toLowerCase() !== "mermaid"
      ) {
        return;
      }

      const source = node.value?.trim();

      if (!source) {
        return;
      }

      const currentIndex = diagramIndex;
      diagramIndex += 1;
      const prefixBase = `mermaid-${currentIndex}`;

      renderJobs.push(
        Promise.all([
          renderVariant(source, "light", `${prefixBase}-light`),
          renderVariant(source, "dark", `${prefixBase}-dark`),
        ]).then(([lightResult, darkResult]) => {
          parent.children[index] = {
            type: "html",
            value: createWrapperMarkup(lightResult, darkResult),
          };
        }),
      );
    });

    try {
      await Promise.all(renderJobs);
    } catch (error) {
      const filePath = file.path || file.history?.[0] || "unknown file";
      const message = error instanceof Error ? error.message : String(error);

      throw new Error(
        `Failed to render Mermaid diagram in ${filePath}: ${message}`,
      );
    }
  };
}

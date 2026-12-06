/**
 * Injected into the page via chrome.scripting.executeScript.
 * Must be fully self-contained: it is serialized, so it cannot reference outer scope.
 */
export function replaceTextNodes(replacementText: string, ignoreSelectors: string[]): void {
  const selectors = ignoreSelectors.map((s) => s.trim()).filter(Boolean);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node: Node) {
      const parent = node.parentElement;
      if (parent && selectors.some((selector) => parent.closest(selector) !== null)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.textContent && node.textContent.trim()) {
      node.textContent = replacementText;
    }
  }
}

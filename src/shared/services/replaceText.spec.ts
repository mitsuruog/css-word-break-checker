import { replaceTextNodes } from "./replaceText";

describe("replaceTextNodes", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <p id="a">hello</p>
      <p id="b">  </p>
      <button id="c"><span>click</span></button>
      <div class="x"><p id="d">ignored</p></div>`;
  });

  test("replaces non-blank text nodes", () => {
    replaceTextNodes("0123", []);
    expect(document.getElementById("a").textContent).toBe("0123");
    expect(document.getElementById("b").textContent).toBe("  ");
  });

  test("skips nodes inside ignored selectors", () => {
    replaceTextNodes("0123", ["button", "", ".x"]);
    expect(document.getElementById("a").textContent).toBe("0123");
    expect(document.getElementById("c").textContent).toBe("click");
    expect(document.getElementById("d").textContent).toBe("ignored");
  });
});

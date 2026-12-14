import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
test("Strona główna rozdziela FAQ, artykuły i trzy zatwierdzone przykłady", async () => {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: "custom",
  });
  try {
    const { render } = await vite.ssrLoadModule("/src/render.jsx");
    const page = (ids, articles = []) =>
      render("/", {
        reviews: [],
        articles,
        materials: ids.map((id) => ({ id, featured: true })),
      });
    const heading = "Zobacz, jak wyglądają moje materiały";
    for (const ids of [[], [1, 2], [1, 1, 2], [1, 2, 3, 4]])
      assert.ok(!page(ids).includes(heading));
    assert.ok(page([1, 2, 3]).includes(heading));
    assert.match(page([]), /Angielski dopasowany do Twoich potrzeb/);
    assert.doesNotMatch(page([]), /Baza wiedzy|2140|5,0\/5,0|#jakosc/);
    assert.match(page([], [{}]), /href="\/blog"/);
    assert.match(page([], [{}]), /Najczęstsze pytania/);
  } finally {
    await vite.close();
  }
});

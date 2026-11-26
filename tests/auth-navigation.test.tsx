import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import RootLayout from "@/app/layout";
import { getCurrentUser } from "@/lib/dal";

vi.mock("@/lib/dal", () => ({ getCurrentUser: vi.fn() }));

async function navigation() {
  const markup = renderToStaticMarkup(
    await RootLayout({ children: <main>Catalog</main> }),
  );
  return new DOMParser()
    .parseFromString(markup, "text/html")
    .querySelector('nav[aria-label="Primary navigation"]')!;
}

describe("session-aware navigation", () => {
  beforeEach(() => vi.clearAllMocks());

  it("takes a signed-in user to their account instead of asking them to log in again", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue({
      id: 2,
      email: "aigerim@example.com",
      role: "student",
      studentId: 1,
    });

    const nav = await navigation();

    expect(nav.querySelector('a[href="/account"]')?.textContent).toBe("Account");
    expect(nav.querySelector('a[href="/login"]')).toBeNull();
  });

  it("offers login when there is no authenticated user", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null);

    const nav = await navigation();

    expect(nav.querySelector('a[href="/login"]')?.textContent).toBe("Log in");
    expect(nav.querySelector('a[href="/account"]')).toBeNull();
  });
});

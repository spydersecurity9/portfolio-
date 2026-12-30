"""Browser smoke test against a running preview or container. Usage: smoke.py [url] [screenshot-dir]"""
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173/"
shots = sys.argv[2] if len(sys.argv) > 2 else None

def check(name, ok):
    print(("PASS " if ok else "FAIL ") + name)
    if not ok:
        sys.exit(1)

with sync_playwright() as p:
    browser = p.chromium.launch()
    for label, size in (("desktop", (1280, 800)), ("mobile", (390, 844))):
        page = browser.new_page(viewport={"width": size[0], "height": size[1]}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url)
        page.wait_for_selector("h1")
        check(f"{label}: no sideways scroll", page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        if shots:
            page.screenshot(path=f"{shots}/{label}-home.png")
        for sec in ("about", "projects"):
            page.locator("#" + sec).scroll_into_view_if_needed()
            page.wait_for_timeout(700)
            if shots and label == "desktop":
                page.locator("#" + sec).screenshot(path=f"{shots}/{sec}.png")
        page.get_by_role("button", name="Labs", exact=True).click()
        page.wait_for_timeout(700)
        check(f"{label}: project filter", page.locator("article").count() == 1)
        page.get_by_role("button", name="Toggle theme").click()
        check(f"{label}: theme toggle", page.evaluate("document.documentElement.classList.contains('light')"))
        if label == "mobile":
            page.get_by_role("button", name="Menu").click()
            check("mobile: menu opens", page.get_by_role("button", name="Menu").get_attribute("aria-expanded") == "true")
        check(f"{label}: no page errors", not errors)
    browser.close()

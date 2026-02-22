from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_viewport_size({"width": 1920, "height": 1080})

        try:
            page.goto("http://localhost:5173")
            page.wait_for_selector("text=AgroCare AI", timeout=10000)
            time.sleep(2)
            page.screenshot(path="verification/dashboard.png", full_page=True)
            print("Screenshot saved to verification/dashboard.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()

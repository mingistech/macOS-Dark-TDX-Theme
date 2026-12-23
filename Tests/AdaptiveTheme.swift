// Run from the repo root with swift Tests/AdaptiveTheme.swift
import AppKit
import WebKit

let app = NSApplication.shared
let resources = "Shared (Extension)/Resources/"
func resource(_ name: String) throws -> String {
    try String(contentsOfFile: resources + name, encoding: .utf8)
}
let popupHTML = try resource("popup.html").components(separatedBy: "<body>")[1]
    .components(separatedBy: "</body>")[0]
let popupJS = try resource("popup.js")
let script = """
// Model extension storage and run the real popup against a separate document.
let settings = {}, onChange;
window.browser = { storage: {
    local: {
        get: async () => settings,
        set: async values => {
            settings = values;
            onChange({ paused: { newValue: values.paused } }, "local");
        }
    },
    onChanged: { addListener: listener => { onChange = listener; } }
} };
window.openPopup = () => {
    const document = new DOMParser().parseFromString(`\(popupHTML)`, "text/html");
    \(popupJS)
    return document;
};
""" + (try resource("content.js"))
let web = WKWebView(frame: NSRect(x: 0, y: 0, width: 900, height: 600))

final class ThemeCheck: NSObject, WKNavigationDelegate {
    func webView(_ view: WKWebView, didFinish navigation: WKNavigation!) {
        view.evaluateJavaScript(script) { _, error in
            if let error { print(error); exit(1) }
            view.callAsyncJavaScript("""
                const errors = [];
                function check(selector, property, expected) {
                    const actual = getComputedStyle(document.querySelector(selector))[property];
                    if (actual !== expected) errors.push([selector, property, actual, expected]);
                }
                const bg = "backgroundColor", ink = "webkitTextFillColor";
                const surface = "rgb(40, 44, 52)", text = "rgb(171, 178, 191)";
                // Exercise the hover cascade without moving the user's pointer.
                const theme = document.getElementById("tdx-no-more-purple-page");
                const hover = document.createElement("style");
                hover.textContent = theme.textContent.replaceAll(":hover", ".test-hover");
                document.head.append(hover);
                const tab = document.querySelector("#tabContainer > :first-child");
                check("#tabContainer > :first-child", bg, "rgb(46, 51, 60)");
                tab.classList.add("test-hover");
                check("#tabContainer > :first-child", bg, surface);
                tab.classList.remove("test-hover");
                check("#tabContainer > :first-child", bg, "rgb(46, 51, 60)");
                check("#tabContainer > :last-child", bg, surface);
                const monitor = document.querySelector(".js-open-monitor .btn");
                monitor.classList.add("test-hover");
                check(".js-open-monitor .btn", bg, "rgb(46, 51, 60)");
                check(".js-open-monitor i", ink, "rgb(30, 144, 255)");
                check(".js-open-monitor .label-success", ink, "rgb(145, 230, 182)");
                monitor.classList.remove("test-hover");
                check(".js-open-monitor .btn", bg, "rgba(0, 0, 0, 0)");
                check(".cke_combo_text", ink, "rgb(220, 226, 236)");
                check(".cke_button_icon", "filter", "invert(1) grayscale(1) brightness(1.2)");
                check(".cke_button_disabled .cke_button_icon", "opacity", "0.5");
                check(".cke_button_on", bg, "rgb(56, 86, 121)");
                check(".cke_button_off", bg, "rgb(66, 76, 94)");
                check("[contenteditable] img", "filter", "none");
                check("#homeTab", bg, surface);
                document.querySelector("#homeTab").classList.remove("tdx-navigation-tabs__home-tab--active");
                await new Promise(resolve => setTimeout(resolve, 100));
                check("#homeTab", bg, "rgba(0, 0, 0, 0)");
                document.querySelector("#homeTab").classList.add("test-hover");
                check("#homeTab", bg, surface);
                document.querySelector("#homeTab").classList.remove("test-hover");
                check("#homeTab", bg, "rgba(0, 0, 0, 0)");
                const dashboard = document.querySelector('[aria-label="Change Dashboard"]');
                dashboard.classList.add("test-hover");
                check('[aria-label="Change Dashboard"]', bg, "rgb(46, 51, 60)");
                check('[aria-label="Change Dashboard"] > .tdx-dropdown__selected', bg, "rgb(46, 51, 60)");
                dashboard.classList.remove("test-hover");
                dashboard.setAttribute("aria-expanded", "true");
                check('[aria-label="Change Dashboard"]', bg, "rgb(46, 51, 60)");
                check('[aria-label="Change Dashboard"] > .tdx-dropdown__selected', bg, "rgb(46, 51, 60)");
                dashboard.setAttribute("aria-expanded", "false");
                check('[aria-label="Change Dashboard"] > .tdx-dropdown__selected', bg, "rgba(0, 0, 0, 0)");
                hover.remove();
                const activeClass = "tdx-navigation-tabs__tab--active";
                tab.nextElementSibling.classList.remove(activeClass);
                tab.classList.add(activeClass);
                check("#tabContainer > :first-child", bg, surface);
                check("#tabContainer > :last-child", bg, "rgb(46, 51, 60)");
                check("article", bg, surface);
                check("article", "borderBottomColor", "rgb(84, 94, 111)");
                check("p", ink, text);
                check("button", bg, "rgb(46, 51, 60)");
                check("a", ink, "rgb(30, 144, 255)");
                check(".status", bg, "rgb(255, 240, 240)");
                check("svg rect", "fill", "rgb(255, 255, 255)");
                check("th", bg, surface);
                const menu = document.querySelector(".dropdown-menu");
                menu.hidden = false;
                for (const q of [".dropdown-menu", ".dropdown-menu li", ".dropdown-menu a", ".dropdown-menu span li", ".dropdown-menu button"]) {
                    check(q, bg, surface);
                }
                check(".dropdown-menu a", ink, "rgb(30, 144, 255)");
                const row = document.createElement("section");
                row.className = "unseen";
                document.body.append(row);
                const settle = () => new Promise(resolve =>
                    setTimeout(resolve, 100));
                await settle();
                check("section", bg, surface);
                check("section", ink, text);
                row.innerHTML = '<div role="menu"><button role="menuitem">Update</button></div>';
                check('[role="menuitem"]', bg, surface);
                row.className = "warning";
                await settle();
                check("section", bg, "rgb(255, 190, 0)");
                check("section", ink, "rgb(0, 0, 0)");
                const actions = document.querySelector("#actions");
                actions.style.marginLeft = "5px";
                check("#actions", bg, "rgb(37, 41, 48)");
                for (let cycle = 0; cycle < 2; cycle++) {
                    const popup = openPopup();
                    await settle();
                    const toggle = popup.querySelector("button");
                    if (toggle.textContent !== "Pause dark mode") errors.push("Missing pause action");
                    toggle.click();
                    window.dispatchEvent(new Event("focus"));
                    row.className = "unseen";
                    await settle();
                    check("article", bg, "rgb(244, 243, 251)");
                    check("section", bg, "rgb(244, 243, 251)");
                    check("#actions", bg, "rgb(255, 255, 255)");
                    check("#actions", "marginLeft", "5px");
                    if (document.querySelector("[data-tdx-tone], [data-tdx-painted], [data-tdx-theme-observed]")) {
                        errors.push("Theme markers left behind");
                    }
                    const reopened = openPopup();
                    await settle();
                    const resume = reopened.querySelector("button");
                    if (resume.textContent !== "Resume dark mode") errors.push("Pause not saved");
                    resume.click();
                    await settle();
                    check("section", bg, surface);
                    check("#actions", bg, "rgb(37, 41, 48)");
                }
                return errors;
                """, arguments: [:], in: nil, in: .page) { result in
                    guard case .success(let value) = result, let failures = value as? [Any],
                          failures.isEmpty else { print(result); exit(1) }
                    print("Adaptive theme checks passed")
                    exit(0)
                }
        }
    }
}

let delegate = ThemeCheck()
web.navigationDelegate = delegate
web.loadHTMLString("""
    <style>
        .unseen, th, button { background: #f4f3fb; color: #202045; border: 1px solid #ddd }
        p { color: #181838 }
        .dropdown-menu li, .dropdown-menu a, .dropdown-menu button, [role=menuitem] { background: white !important }
        .warning { background: #ffbe00; color: black }
        .tdx-navigation-tabs__tab.test-hover { background: white !important }
        .tdx-navigation-tabs__home-tab.test-hover { background: white !important }
        [aria-label="Change Dashboard"].test-hover > .tdx-dropdown__selected { background: white !important }
        [aria-label="Change Dashboard"].test-hover { background: white !important }
        .btn.test-hover { background: #ebeaf4 !important }
        .status { background: #fff0f0 }
    </style>
    <ul id="tabContainer">
        <li class="tdx-navigation-tabs__tab"><span role="tab">Search</span></li>
        <li class="tdx-navigation-tabs__tab tdx-navigation-tabs__tab--active"><span role="tab">Assets</span></li>
    </ul>
    <ul id="tabContainer"><li id="homeTab" class="tdx-navigation-tabs__home-tab tdx-navigation-tabs__home-tab--active" role="tab"></li></ul>
    <div aria-label="Change Dashboard" aria-expanded="false"><div class="tdx-dropdown__selected">Dashboard</div></div>
    <article class="unseen"><p>Value</p><a href="#">Link</a><button>Options</button></article>
    <div class="cke_top">
        <a href="#"><span class="cke_combo_text">Format</span></a>
        <a class="cke_button cke_button_off test-hover"><span class="cke_button_icon"></span></a>
        <a class="cke_button cke_button_on">Bold</a>
        <a class="cke_button cke_button_disabled"><span class="cke_button_icon"></span></a>
    </div>
    <div contenteditable="true"><img alt="Embedded image"></div>
    <div id="upHeader"><span class="js-open-monitor">
        <a class="btn" href="#"><i></i><span class="label label-success">0</span></a>
    </span></div>
    <span class="status">Alert</span><svg><rect fill="white"/></svg>
    <ul class="dropdown-menu" hidden>
        <li><a href="#">Choice</a></li>
        <span><li><button>Update</button></li></span>
    </ul>
    <button id="actions" style="background-color:white">Actions</button>
    <table class="tdclient-grid"><thead><tr><th>Field</th></tr></thead></table>
    """, baseURL: URL(string: "https://teamdynamix.umich.edu/TDNext/Example"))
DispatchQueue.main.asyncAfter(deadline: .now() + 12) { exit(2) }
app.run()

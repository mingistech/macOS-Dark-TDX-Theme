// Run from the repo root with swift Tests/ManifestRoutes.swift on macOS 15.4+.
import Foundation
import WebKit

struct Manifest: Decodable {
    struct Script: Decodable {
        let js: [String]
        let matches: [String]
    }
    let content_scripts: [Script]
}

let file = URL(fileURLWithPath: "Shared (Extension)/Resources/manifest.json")
let manifest = try JSONDecoder().decode(Manifest.self, from: Data(contentsOf: file))
let patterns = try manifest.content_scripts.filter { $0.js.contains("content.js") }
    .flatMap { $0.matches }.map { try WKWebExtension.MatchPattern(string: $0) }

func check(_ address: String, expected: Bool) {
    let url = URL(string: address)!
    let matched = patterns.contains { $0.matches(url) }
    if matched != expected {
        print("Unexpected theme coverage for \(url): \(matched)")
        exit(1)
    }
}

for path in ["", "TDWorkManagement", "TDWorkManagement/", "TDNext", "TDNext/Example",
             "TDClient/30/Portal/", "future/module?view=main#section"] {
    check("https://teamdynamix.umich.edu/\(path)", expected: true)
}

for address in ["http://teamdynamix.umich.edu/", "https://umich.edu/TDNext/",
                "https://other.teamdynamix.umich.edu/", "https://teamdynamix.umich.edu.example.org/"] {
    check(address, expected: false)
}
print("Manifest routes passed")

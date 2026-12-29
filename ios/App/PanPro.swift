import SwiftUI

extension ProPlan {
    static let app = ProPlan(
        name: "Pan Pro", base: "com.nulljosh.grapher.pro", firstVersion: "2.1.0", firstBuild: "202612182000",
        symbol: "point.topleft.down.to.point.bottomright.curvepath",
        points: [("Save as many graphs as you like", "square.stack"),
                 ("Play a slider and watch the curve move", "play.circle"),
                 ("Every ready-made pattern", "sparkles")],
        alwaysFree: "Every kind of equation, as many as you like at once, sliders you drag, image export and one saved graph stay free.",
        privacy: URL(string: "https://pan.jaybulb.com/app/privacy.html")!)
}

/// A named graph you saved: its rows, colours and hidden flags.
struct SavedGraph: Codable, Identifiable {
    struct Row: Codable {
        let source: String
        let colorIndex: Int
        let hidden: Bool
    }

    var id = UUID()
    let name: String
    let rows: [Row]

    init(name: String, equations: [Equation]) {
        self.name = name
        rows = equations.map { Row(source: $0.source, colorIndex: $0.colorIndex, hidden: $0.hidden) }
    }

    var equations: [Equation] {
        rows.map {
            var equation = Equation(source: $0.source, colorIndex: $0.colorIndex)
            equation.hidden = $0.hidden
            return equation
        }
    }

    private static var file: URL? {
        guard let folder = try? FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true) else { return nil }
        return folder.appendingPathComponent("graphs.json")
    }

    static func load() -> [SavedGraph] {
        guard let file, let data = try? Data(contentsOf: file) else { return [] }
        if let graphs = try? JSONDecoder().decode([SavedGraph].self, from: data) { return graphs }
        // Keep a copy of a file we cannot read, so the next save cannot destroy it.
        try? FileManager.default.copyItem(at: file, to: file.appendingPathExtension("unreadable-\(Int(Date().timeIntervalSince1970))"))
        return []
    }

    static func save(_ graphs: [SavedGraph]) {
        guard let file, let data = try? JSONEncoder().encode(graphs) else { return }
        try? data.write(to: file, options: .atomic)
    }
}

/// Your graphs: one is free, the rest are Pan Pro. Opening one replaces the rows on screen.
struct SavedGraphsView: View {
    @Binding var equations: [Equation]
    let onChange: () -> Void
    @State private var graphs = SavedGraph.load()
    @State private var naming = false
    @State private var name = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("YOUR GRAPHS")
                .font(Theme.font(11, .semibold)).tracking(1.2).foregroundStyle(Theme.secondary)
                .padding(.top, 8)
            FlowRow(spacing: 6) {
                ForEach(graphs) { graph in
                    chip(graph.name) { equations = graph.equations; onChange() }
                        .contextMenu {
                            Button("Delete", systemImage: "trash", role: .destructive) {
                                graphs.removeAll { $0.id == graph.id }
                                SavedGraph.save(graphs)
                            }
                        }
                        .accessibilityHint("Opens this graph in place of the one on screen")
                }
                chip("Save this graph") {
                    Task {
                        if !graphs.isEmpty { guard await ProStore.shared.allows() else { return } }
                        name = ""
                        naming = true
                    }
                }
            }
        }
        .alert("Name this graph", isPresented: $naming) {
            TextField("Homework, rose, anything", text: $name)
            Button("Save") {
                let trimmed = name.trimmingCharacters(in: .whitespaces)
                graphs.append(SavedGraph(name: trimmed.isEmpty ? "Graph \(graphs.count + 1)" : trimmed, equations: equations))
                SavedGraph.save(graphs)
            }
            Button("Cancel", role: .cancel) {}
        }
    }

    private func chip(_ title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(Theme.font(13)).foregroundStyle(Theme.secondary)
                .padding(.horizontal, 12).frame(minHeight: 32)
                .background(Theme.fill, in: Capsule())
                .overlay(Capsule().strokeBorder(Theme.border, lineWidth: 1))
        }
        .buttonStyle(.plain)
    }
}

/// The last thing in the list: get Pro, or that you have it.
struct ProCard: View {
    var body: some View {
        if ProStore.canSell {
            VStack(alignment: .leading, spacing: 8) {
                Text("PAN PRO").font(Theme.font(11, .semibold)).tracking(1.2).foregroundStyle(Theme.secondary)
                ProRow().font(Theme.font(15, .medium))
                ProFooter().font(Theme.font(13)).foregroundStyle(Theme.secondary).fixedSize(horizontal: false, vertical: true)
            }
            .padding(.top, 16)
        }
    }
}

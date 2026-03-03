
//
//  EditorCanvasView.swift
//  Lesfreres
//

import SwiftUI
import UniformTypeIdentifiers

struct EditorCanvasView: View {
    @EnvironmentObject private var editorStore: EditorStore
    @Binding var insertIndex: Int?
    @State private var gestureScale: CGFloat = 1.0
    @State private var isDragging: Bool = false
    @State private var contentSize: CGSize = .zero
    
    private let baseSize: CGFloat = 44
    private let gapWidth: CGFloat = 30
    /// Höhe der Zone unterhalb der Kette: hier wird getriggert, Lücke öffnet sich, Kette bleibt sichtbar
    private let dropZoneExtensionBelow: CGFloat = 56
    private let headerApproxHeight: CGFloat = 90
    private let verticalSpacing: CGFloat = 0
    private let minZoom: Double = 0.4
    private let maxZoom: Double = 2.5

    // Clamp insertIndex to valid range
    private var validInsertIndex: Int? {
        guard let idx = insertIndex else { return nil }
        let maxIndex = editorStore.chainDesign.dots.count
        if idx < 0 || idx > maxIndex {
            return nil
        }
        return idx
    }

    /// Nutzt den gesamten verfügbaren Platz für die Kettenzeile (mehr Höhe beim Zoomen).
    private func chainRowHeight(in totalHeight: CGFloat) -> CGFloat {
        max(72, totalHeight - verticalSpacing - headerApproxHeight - dropZoneExtensionBelow)
    }

    /// Computed base size that includes zoom
    private var effectiveBaseSize: CGFloat {
        baseSize * editorStore.zoomScale * gestureScale
    }
    
    /// Computed gap width that includes zoom
    private var effectiveGapWidth: CGFloat {
        gapWidth * editorStore.zoomScale * gestureScale
    }
    
    var body: some View {
        GeometryReader { geo in
            let chainHeight = chainRowHeight(in: geo.size.height)
            VStack(alignment: .leading, spacing: verticalSpacing) {
                HStack {
                    Text("Länge: \(String(format: "%.1f cm", editorStore.chainDesign.length))")
                    Spacer()
                    Text("Preis: \(String(format: "%.2f €", editorStore.priceEstimate))")
                }
                .font(.subheadline.weight(.semibold))
                .padding(.horizontal)
                .padding(.bottom, 6)

                VStack(spacing: 0) {
                    ScrollView(.horizontal, showsIndicators: false) {
                        chainContentView(chainHeight: chainHeight, screenWidth: geo.size.width)
                    }
                    .frame(height: chainHeight + dropZoneExtensionBelow)
                    .contentShape(Rectangle())
                    .simultaneousGesture(
                        MagnificationGesture()
                            .onChanged { value in
                                gestureScale = value
                            }
                            .onEnded { value in
                                editorStore.zoomScale = max(minZoom, min(maxZoom, editorStore.zoomScale * Double(value)))
                                gestureScale = 1.0
                            }
                    )
                }
                .frame(height: chainHeight + dropZoneExtensionBelow)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(
                Color.white.opacity(0.001)
                    .onTapGesture {
                        insertIndex = nil
                    }
            )
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    
    // MARK: - Extracted Chain Content
    @ViewBuilder
    private func chainContentView(chainHeight: CGFloat, screenWidth: CGFloat) -> some View {
        HStack(spacing: -2 * editorStore.zoomScale * gestureScale) {
            // Closure image on the left
            let closureImage = editorStore.chainDesign.closureType == .gold ? "GoldClose.png" : "SilverClose.png"
            RemoteImageView(fileName: closureImage, storageFolder: "closer")
                .rotationEffect(.degrees(-90))
                .frame(height: effectiveBaseSize * 0.65)
                .padding(.trailing, 4 * editorStore.zoomScale * gestureScale)
            
            ForEach(Array(editorStore.chainDesign.dots.enumerated()), id: \.element.id) { index, dot in
                let width = effectiveBaseSize * dot.bead.sizeX
                let height = effectiveBaseSize * dot.bead.sizeY

                // Slot nimmt 0 Breite ein, Overlay = Perlenbreite + hohe Zone nach unten
                ChainDropSlotView(
                    slotWidth: width,
                    chainHeight: chainHeight,
                    dropZoneExtensionBelow: dropZoneExtensionBelow,
                    showGap: validInsertIndex == index,
                    gapWidth: effectiveGapWidth,
                    baseSize: effectiveBaseSize,
                    onIndexChanged: {
                        isDragging = true
                        insertIndex = index
                    },
                    onDrop: { beadName in
                        isDragging = false
                        insertIndex = nil
                        if let bead = editorStore.beads.first(where: { $0.name == beadName }) {
                            editorStore.insert(bead: bead, at: index)
                            DispatchQueue.main.asyncAfter(deadline: .now() + 0.05) {
                                insertIndex = index + editorStore.insertCount
                            }
                        }
                    },
                    onDropExit: {
                        insertIndex = nil
                        isDragging = false
                    }
                )

                if validInsertIndex == index {
                    insertionGap
                }
                Button {
                    if editorStore.isDeleteMode {
                        editorStore.remove(dot: dot)
                        Haptics.tap()
                    } else {
                        if insertIndex == index {
                            insertIndex = nil
                        } else {
                            insertIndex = index
                        }
                    }
                } label: {
                    RemoteImageView(fileName: dot.bead.image, storageFolder: "beads")
                        .frame(width: width, height: height)
                }
                .buttonStyle(.plain)
                .onTapGesture(count: 2) {
                    // Double-tap to delete
                    editorStore.remove(dot: dot)
                    Haptics.tap()
                }
            }
            // Letzter Slot (nach letzter Perle)
            if let lastDot = editorStore.chainDesign.dots.last {
                ChainDropSlotView(
                    slotWidth: effectiveBaseSize * lastDot.bead.sizeX,
                    chainHeight: chainHeight,
                    dropZoneExtensionBelow: dropZoneExtensionBelow,
                    showGap: validInsertIndex == editorStore.chainDesign.dots.count,
                    gapWidth: effectiveGapWidth,
                    baseSize: effectiveBaseSize,
                    onIndexChanged: {
                        isDragging = true
                        insertIndex = editorStore.chainDesign.dots.count
                    },
                    onDrop: { beadName in
                        isDragging = false
                        insertIndex = nil
                        if let bead = editorStore.beads.first(where: { $0.name == beadName }) {
                            editorStore.insert(bead: bead, at: editorStore.chainDesign.dots.count)
                            DispatchQueue.main.asyncAfter(deadline: .now() + 0.05) {
                                insertIndex = editorStore.chainDesign.dots.count
                            }
                        }
                    },
                    onDropExit: {
                        insertIndex = nil
                        isDragging = false
                    }
                )
            }
            if validInsertIndex == editorStore.chainDesign.dots.count {
                insertionGap
            }
        }
        .padding(.horizontal, 16 * editorStore.zoomScale * gestureScale)
        .frame(minWidth: screenWidth, alignment: .center)
        .background(
            Color.white.opacity(0.001)
                .onTapGesture {
                    insertIndex = nil
                }
        )
        .animation(.easeInOut(duration: 0.15), value: validInsertIndex)
    }
    
    private var insertionGap: some View {
        Color.clear
            .frame(width: effectiveGapWidth, height: effectiveBaseSize)
    }
}

// MARK: - Drop-Slot: 0 Breite im Layout, Hit-Bereich = Perlenbreite, reicht nach unten

private struct ChainDropSlotView: View {
    /// Breite des Hit-Bereichs (= Perlenbreite)
    let slotWidth: CGFloat
    let chainHeight: CGFloat
    let dropZoneExtensionBelow: CGFloat
    let showGap: Bool
    let gapWidth: CGFloat
    let baseSize: CGFloat
    let onIndexChanged: () -> Void
    let onDrop: (String) -> Void
    let onDropExit: () -> Void

    private var fullHeight: CGFloat { chainHeight + dropZoneExtensionBelow }

    var body: some View {
        Color.clear
            .frame(width: 0, height: fullHeight)
            .overlay(alignment: .leading) {
                ZStack(alignment: .top) {
                    if showGap {
                        Color.clear
                            .frame(width: gapWidth, height: baseSize)
                    }
                    Color.clear
                        .frame(width: slotWidth, height: fullHeight)
                        .contentShape(Rectangle())
                        .onDrop(of: [UTType.text], delegate: SlotDropDelegate(
                            onIndexChanged: onIndexChanged,
                            onDrop: onDrop,
                            onDropExit: onDropExit
                        ))
                }
                .frame(width: slotWidth, height: fullHeight)
            }
    }
}

// MARK: - Drop Delegate pro Slot

private struct SlotDropDelegate: DropDelegate {
    let onIndexChanged: () -> Void
    let onDrop: (String) -> Void
    let onDropExit: () -> Void

    func dropEntered(info: DropInfo) {
        onIndexChanged()
    }

    func dropUpdated(info: DropInfo) -> DropProposal? {
        onIndexChanged()
        return DropProposal(operation: .copy)
    }

    func dropExited(info: DropInfo) {
        onDropExit()
    }

    func performDrop(info: DropInfo) -> Bool {
        guard let provider = info.itemProviders(for: [UTType.text]).first else {
            return false
        }
        _ = provider.loadObject(ofClass: NSString.self) { object, _ in
            if let name = object as? String {
                DispatchQueue.main.async {
                    onDrop(name)
                }
            }
        }
        return true
    }
}

private struct ContentSizePreferenceKey: PreferenceKey {
    static var defaultValue: CGSize = .zero
    static func reduce(value: inout CGSize, nextValue: () -> CGSize) {
        value = nextValue()
    }
}

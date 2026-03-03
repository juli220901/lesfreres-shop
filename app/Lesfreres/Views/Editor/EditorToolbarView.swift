//
//  EditorToolbarView.swift
//  Lesfreres
//

import SwiftUI

struct EditorToolbarView: View {
    @EnvironmentObject private var editorStore: EditorStore

    var body: some View {
        VStack(spacing: 4) {
            Stepper("Anzahl: \(editorStore.insertCount)", value: $editorStore.insertCount, in: 1...10)

            Picker("Verschluss", selection: $editorStore.chainDesign.closureType) {
                ForEach(ClosureType.allCases) { closure in
                    Text(closure.rawValue.capitalized).tag(closure)
                }
            }
            .pickerStyle(.segmented)
        }
        .padding(.vertical, 6)
        .padding(.horizontal, DesignTokens.paddingMedium)
        .background(Color(.secondarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: DesignTokens.cornerRadiusCard))
    }
}

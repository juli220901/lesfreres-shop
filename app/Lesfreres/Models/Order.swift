//
//  Order.swift
//  Lesfreres
//

import Foundation

struct Order: Identifiable, Hashable, Codable {
    let id: UUID
    let date: Date
    let items: [OrderItem]
    let total: Double

    init(items: [CartItem], total: Double) {
        self.id = UUID()
        self.date = Date()
        self.items = items.map { OrderItem(name: $0.displayName, quantity: $0.quantity, unitPrice: $0.unitPrice) }
        self.total = total
    }
}

struct OrderItem: Hashable, Codable {
    let name: String
    let quantity: Int
    let unitPrice: Double
}

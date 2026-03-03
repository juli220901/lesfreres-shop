//
//  CheckoutService.swift
//  Lesfreres
//

import Foundation
import StripePaymentSheet

// MARK: - PaymentSheet Config (returned by server)

struct PaymentSheetConfig {
    let clientSecret: String
    let publishableKey: String
    let amount: Int          // in Cent
    let shippingCents: Int
}

// MARK: - CheckoutService

struct CheckoutService {

    /// Sendet Items an den Server, erhält einen Stripe PaymentIntent clientSecret zurück.
    func preparePaymentSheet(
        items: [CartItem],
        voucherCode: String?,
        baseURL: URL
    ) async throws -> PaymentSheetConfig {
        let endpoint = baseURL.appendingPathComponent("api/stripe/create-payment-intent")
        var request = URLRequest(url: endpoint)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")

        let payload = PaymentIntentRequest(
            items: items.map { item in
                if let design = item.customDesign {
                    let allDots = design.dots.map { dot in
                        CheckoutDot(
                            image: dot.bead.image,
                            length: dot.bead.length,
                            cost: dot.bead.cost,
                            sizeX: dot.bead.sizeX,
                            sizeY: dot.bead.sizeY
                        )
                    }
                    return CheckoutItem(
                        id: item.product.id,
                        description: item.displayName,
                        costItem: item.unitPrice,
                        itemCount: item.quantity,
                        customized: true,
                        allDots: allDots
                    )
                } else {
                    return CheckoutItem(
                        id: item.product.id,
                        description: item.displayName,
                        costItem: item.unitPrice,
                        itemCount: item.quantity,
                        customized: false,
                        allDots: nil
                    )
                }
            },
            voucherCode: voucherCode.flatMap { $0.isEmpty ? nil : $0 }
        )

        request.httpBody = try JSONEncoder().encode(payload)

        let (data, response) = try await URLSession.shared.data(for: request)
        if let http = response as? HTTPURLResponse, !(200..<300).contains(http.statusCode) {
            let msg = (try? JSONDecoder().decode(ServerErrorResponse.self, from: data))?.statusMessage ?? "Serverfehler \(http.statusCode)"
            throw CheckoutError.serverError(msg)
        }

        let result = try JSONDecoder().decode(PaymentIntentResponse.self, from: data)
        guard let clientSecret = result.clientSecret, let publishableKey = result.publishableKey else {
            throw CheckoutError.missingData
        }

        return PaymentSheetConfig(
            clientSecret: clientSecret,
            publishableKey: publishableKey,
            amount: result.amount ?? 0,
            shippingCents: result.shippingCents ?? 0
        )
    }

    /// Speichert die Bestellung nach erfolgreicher Zahlung in Firebase.
    func saveOrder(
        paymentIntentId: String,
        cartItems: [CartItem],
        voucherCode: String?,
        amountCents: Int,
        shippingCents: Int,
        userId: String?,
        baseURL: URL
    ) async {
        let endpoint = baseURL.appendingPathComponent("api/orders/create")
        var request = URLRequest(url: endpoint)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")

        let orderItems: [[String: Any]] = cartItems.map { item in
            var orderItem: [String: Any] = [
                "description": item.displayName,
                "costItem": item.unitPrice,
                "itemCount": item.quantity
            ]
            if let design = item.customDesign {
                let dots = design.dots.map { dot -> [String: Any] in [
                    "image": dot.bead.image,
                    "length": dot.bead.length,
                    "cost": dot.bead.cost,
                    "sizeX": dot.bead.sizeX,
                    "sizeY": dot.bead.sizeY
                ]}
                orderItem["allDots"] = dots
                orderItem["closureType"] = design.closureType.rawValue
            }
            return orderItem
        }

        var body: [String: Any] = [
            "processed": "no",
            "userId": userId ?? "noUser",
            "item": orderItems,
            "stripeDetails": [
                "status": "paid",
                "payment_intent_id": paymentIntentId,
                "amount_total": amountCents,
                "shipping_cost": ["amount_total": shippingCents]
            ],
            "shipping_cost": Double(shippingCents) / 100.0,
            "timestamp": ISO8601DateFormatter().string(from: Date())
        ]

        if let code = voucherCode, !code.isEmpty {
            body["voucher"] = code
        }

        guard let bodyData = try? JSONSerialization.data(withJSONObject: body) else { return }
        request.httpBody = bodyData

        do {
            let (_, resp) = try await URLSession.shared.data(for: request)
            if let http = resp as? HTTPURLResponse, !(200..<300).contains(http.statusCode) {
                print("CheckoutService: Bestellung speichern fehlgeschlagen (\(http.statusCode))")
            }
        } catch {
            print("CheckoutService: saveOrder Fehler: \(error)")
        }
    }
}

// MARK: - Request / Response Models

struct CheckoutDot: Codable {
    let image: String
    let length: Double
    let cost: Double
    let sizeX: Double
    let sizeY: Double
}

struct CheckoutItem: Codable {
    let id: Double
    let description: String
    let costItem: Double
    let itemCount: Int
    let customized: Bool
    let allDots: [CheckoutDot]?
}

struct PaymentIntentRequest: Codable {
    let items: [CheckoutItem]
    let voucherCode: String?
}

struct PaymentIntentResponse: Codable {
    let clientSecret: String?
    let publishableKey: String?
    let amount: Int?
    let shippingCents: Int?
}

struct ServerErrorResponse: Codable {
    let statusMessage: String?
}

// MARK: - Errors

enum CheckoutError: LocalizedError {
    case serverError(String)
    case missingData

    var errorDescription: String? {
        switch self {
        case .serverError(let msg): return msg
        case .missingData: return "Ungültige Antwort vom Server."
        }
    }
}

// MARK: - PaymentSheet Factory

extension CheckoutService {
    /// Erstellt und konfiguriert den Stripe PaymentSheet für die native iOS-Präsentation.
    @MainActor
    static func makePaymentSheet(config: PaymentSheetConfig) -> PaymentSheet {
        StripeAPI.defaultPublishableKey = config.publishableKey

        var configuration = PaymentSheet.Configuration()
        configuration.merchantDisplayName = "Les Freres"
        configuration.allowsDelayedPaymentMethods = false
        
        // Wir fordern Rechnungsadresse, Name und E-Mail immer an, damit wir eine Lieferadresse haben
        configuration.billingDetailsCollectionConfiguration.name = .always
        configuration.billingDetailsCollectionConfiguration.email = .always
        configuration.billingDetailsCollectionConfiguration.address = .full

        return PaymentSheet(paymentIntentClientSecret: config.clientSecret, configuration: configuration)
    }
}

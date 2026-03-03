//
//  CheckoutService.swift
//  Lesfreres
//

import Foundation

struct CheckoutService {
    func createCheckoutURL(items: [CartItem], voucherCode: String?, shippingCost: Double, baseURL: URL) async throws -> URL {
        let endpoint = baseURL.appendingPathComponent("api/create-checkout-session")
        var request = URLRequest(url: endpoint)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")

        let payload = CheckoutRequest(
            items: items.map { CheckoutItem(description: $0.displayName, costItem: Int($0.unitPrice * 100), itemCount: $0.quantity) },
            voucherCode: voucherCode,
            shippingCost: Int(shippingCost * 100),
            successUrl: baseURL.appendingPathComponent("purchaseSuccesfullPage").absoluteString + "?session_id={CHECKOUT_SESSION_ID}",
            cancelUrl: baseURL.appendingPathComponent("einkaufswagen").absoluteString
        )
        request.httpBody = try JSONEncoder().encode(payload)

        let (data, _) = try await URLSession.shared.data(for: request)
        let response = try JSONDecoder().decode(CheckoutResponse.self, from: data)
        if let urlString = response.url, let url = URL(string: urlString) {
            return url
        }
        guard let sessionId = response.id else {
            throw URLError(.badServerResponse)
        }

        return baseURL
            .appendingPathComponent("checkout")
            .appending(queryItems: [URLQueryItem(name: "session_id", value: sessionId)])
    }
}

struct CheckoutItem: Codable {
    let description: String
    let costItem: Int
    let itemCount: Int
}

struct CheckoutRequest: Codable {
    let items: [CheckoutItem]
    let voucherCode: String?
    let shippingCost: Int
    let successUrl: String
    let cancelUrl: String
}

struct CheckoutResponse: Codable {
    let id: String?
    let url: String?
    let error: String?
}

private extension URL {
    func appending(queryItems: [URLQueryItem]) -> URL {
        var components = URLComponents(url: self, resolvingAgainstBaseURL: false)
        components?.queryItems = queryItems
        return components?.url ?? self
    }
}

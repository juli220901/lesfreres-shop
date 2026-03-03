//
//  CheckoutWebView.swift
//  Lesfreres
//

import SwiftUI
import WebKit

struct CheckoutWebView: View {
    let url: URL
    let onSuccess: () -> Void

    var body: some View {
        WebView(url: url, onSuccess: onSuccess)
            .ignoresSafeArea()
    }
}

private struct WebView: View {
    let url: URL
    let onSuccess: () -> Void

    var body: some View {
        Representable(url: url, onSuccess: onSuccess)
    }
}

#if os(macOS)
private struct Representable: NSViewRepresentable {
    let url: URL
    let onSuccess: () -> Void

    func makeNSView(context: Context) -> WKWebView {
        let webView = WKWebView()
        webView.navigationDelegate = context.coordinator
        return webView
    }

    func updateNSView(_ nsView: WKWebView, context: Context) {
        nsView.load(URLRequest(url: url))
    }

    func makeCoordinator() -> Coordinator {
        Coordinator(onSuccess: onSuccess)
    }
}
#else
private struct Representable: UIViewRepresentable {
    let url: URL
    let onSuccess: () -> Void

    func makeUIView(context: Context) -> WKWebView {
        let webView = WKWebView()
        webView.navigationDelegate = context.coordinator
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {
        uiView.load(URLRequest(url: url))
    }

    func makeCoordinator() -> Coordinator {
        Coordinator(onSuccess: onSuccess)
    }
}
#endif

private final class Coordinator: NSObject, WKNavigationDelegate {
    private let onSuccess: () -> Void

    init(onSuccess: @escaping () -> Void) {
        self.onSuccess = onSuccess
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if let url = navigationAction.request.url, url.absoluteString.contains("purchaseSuccesfullPage") {
            onSuccess()
        }
        decisionHandler(.allow)
    }
}

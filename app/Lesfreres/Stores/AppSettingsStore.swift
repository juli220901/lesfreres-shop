//
//  AppSettingsStore.swift
//  Lesfreres
//

import SwiftUI
import Combine

final class AppSettingsStore: ObservableObject {
    @AppStorage("checkout_base_url") var checkoutBaseURL: String = "https://test.d3995srhy0ykxf.amplifyapp.com"
}

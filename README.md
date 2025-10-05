# Geo-Checkin-App
# 🌍 Geo-Checkin App (Expo + React Native)

Ứng dụng check-in vị trí theo GPS và hiển thị trên bản đồ (Map).  
Dự án được viết bằng **React Native + Expo**, hỗ trợ cả **Android** và **Web** (sử dụng OpenStreetMap để miễn phí).

---

## ⚙️ 1. Yêu cầu môi trường

Trước khi bắt đầu, cần cài:

- [Node.js](https://nodejs.org/) (khuyến nghị bản LTS)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- (Tùy chọn) Android Studio nếu muốn chạy giả lập

Kiểm tra:
bash
node -v
npm -v
npx expo --version
Clone dự án:
git clone https://github.com/<your-username>/geo-checkin.git
cd geo-checkin
Cài thư viện:
npm install
| Tên package                                                                            | Mục đích                                                      |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **expo**                                                                               | Framework chính                                               |
| **react-native-maps**                                                                  | Bản đồ cho mobile                                             |
| **react-native-web-maps**                                                              | Bản đồ cho web                                                |
| **react-navigation** + **@react-navigation/native**, **@react-navigation/bottom-tabs** | Điều hướng và tab                                             |
| **@expo/vector-icons**                                                                 | Icon                                                          |
| **expo-location**                                                                      | Lấy vị trí GPS                                                |
| **@react-native-async-storage/async-storage**                                          | Lưu trữ local check-in                                        |
| **react-native-web**                                                                   | Hỗ trợ chạy web                                               |
| **leaflet** + **react-leaflet**                                                        | (tích hợp trong react-native-web-maps) – Bản đồ OpenStreetMap |
npm install @react-navigation/native @react-navigation/bottom-tabs @react-native-async-storage/async-storage @expo/vector-icons expo-location react-native-maps react-native-web-maps
npx expo install react-native-screens react-native-safe-area-context
geo-checkin/
├── App.js
├── index.js
├── app.json
├── package.json
├── components/
│   └── CheckinItem.js
├── screens/
│   ├── CheckinScreen.js
│   ├── MapScreen.js
│   ├── MobileMap.js
│   └── WebMap.js
✅ Check-in

Xin quyền truy cập vị trí.

Nút Check-in lưu {lat, lng, note, time} vào AsyncStorage.

Hiển thị danh sách check-in bằng FlatList.

Có thể mở vị trí trên Google Maps (Linking API).

🗺️ Map View

Mobile: Dùng react-native-maps hiển thị marker.

Web: Dùng react-native-web-maps (OpenStreetMap, miễn phí, không cần API Key).
Cách chạy
npx expo start
App lưu toàn bộ check-in vào AsyncStorage (local device).
Không yêu cầu database hay API server.
Bao Hiệp-22IT084

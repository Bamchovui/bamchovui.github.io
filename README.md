# Bấm Cho Vui

Bản web ưu tiên điện thoại. Cục Lười và Mừng có 100 mẩu truyện đời thường, mỗi mẩu ba khung tranh tĩnh có lời thoại.

## Chạy trên máy

```text
node server.mjs
```

- [Chế độ đọc theo lịch](http://127.0.0.1:5173/)
- [Chế độ xem thử đủ 100 tập](http://127.0.0.1:5173/?thu=1)

Lần đầu, app mở ba truyện và đưa người đọc tới tập 1. Các ngày kế tiếp mở thêm hai truyện mỗi ngày theo lịch địa phương của thiết bị, kể cả khi bỏ qua vài ngày. Người đọc đã dùng bản cũ giữ các tập đã mở và bắt đầu tích hai tập từ ngày sau lần cập nhật đầu tiên. Mở app sẽ gợi ý truyện chưa xem tiếp theo. Bấm **Các tập** để đọc lại. Chế độ xem thử mở đủ 100 tập và giữ nguyên tiến độ của chế độ thường.

**Chia sẻ** ghép ba khung và lời thoại thành một ảnh PNG ngay trên máy. Bấm **Tải ảnh truyện** để lưu tệp, hoặc **Gửi ảnh truyện** nếu trình duyệt hỗ trợ chia sẻ tệp.

Bộ chọn **Tiếng Việt / English** có trên màn đọc và danh sách tập. Lần đầu app dùng tiếng Việt nếu ngôn ngữ thiết bị là tiếng Việt, còn lại dùng tiếng Anh. Lựa chọn được lưu riêng khỏi tiến độ đọc. Bản dịch tập 1–50 nằm trong `english.js`. Tập 51–100 giữ hai bản ngôn ngữ cạnh nhau trong `season-two.js`.

Sau lần tải đầu, service worker lưu toàn bộ truyện để đọc offline. Trên điện thoại, bản web cần được phục vụ qua HTTPS để cài từ trình duyệt và dùng offline. Dữ liệu truyện và phần vẽ có thể dùng lại khi đóng gói ứng dụng Android ở bước tiếp theo.

## Triển khai web

Workflow `Publish Bấm Cho Vui` kiểm tra dữ liệu truyện và đóng gói bản web khi đẩy lên nhánh `main` hoặc chạy thủ công. Trong **Settings → Pages** của repo, đặt nguồn triển khai là **GitHub Actions**. Các tệp của web dùng đường dẫn tương đối để chạy được ở thư mục `/bam-cho-vui/`.

Mỗi lượt triển khai xuất thêm `android-feed.json` cho bộ đọc Android. Giữ nguyên mã `slug` của tập đã phát hành và thêm tập mới vào cuối để giữ nguyên lịch và tiến độ trên thiết bị. Bản Android hiện dùng được các nền, nhân vật và đạo cụ đã đóng gói trong APK.

Cùng lượt triển khai, `unity-preview/latest.json` trỏ tới gói lời thoại và khung tranh tĩnh đã render cho tab Game của Unity. Trình xem trong Editor dùng gói đó để nhận cả thay đổi hình vẽ khi Play.

## Đăng nhập Google trên web

Đọc truyện không cần tài khoản. Tiến độ khách và tiến độ của từng tài khoản được lưu riêng trên máy. Khi đăng nhập, app gộp các tập đã đọc và giữ lịch mở tập đang tiến xa hơn. Mất mạng vẫn đọc được các truyện đã có trên máy và app sẽ thử đồng bộ khi có mạng lại.

1. Trong Firebase Console, đăng ký **Web App** cho Bấm Cho Vui. Điền đối tượng cấu hình Web App vào `firebase-config.js`. Chỉ đưa cấu hình Firebase SDK của web vào tệp này.
2. Bật **Authentication → Sign-in method → Google** và thêm `bamchovui.github.io` vào **Authentication → Settings → Authorized domains**. Thêm `localhost` khi cần thử đăng nhập trên máy.
3. Khởi tạo **Cloud Firestore** và triển khai `firestore.rules` vào dự án Bấm Cho Vui bằng `firebase deploy --only firestore:rules --project PROJECT_ID`. Nếu Firestore dùng chung với app khác, gộp khối `readingProgress` vào các rules hiện tại trước khi triển khai.
4. Triển khai lại GitHub Pages. Nút đăng nhập chỉ hiện khi có cấu hình Web App.

## Theo dõi người đọc quay lại

Trên `bamchovui.github.io`, ngày 1 là ngày trình duyệt lần đầu xem tới khung cuối của một tập kể từ khi bật đo. Ngày 2 và ngày 7 tính theo lịch địa phương. Một lần quay lại được ghi khi người đọc xem tới khung cuối của một tập chưa xem trên trình duyệt đó, từ tập 4 trở đi. Mỗi trình duyệt ghi tối đa một lần cho mỗi mốc. Dữ liệu chờ trên máy nếu đọc offline. App không gửi mã tài khoản Firebase hoặc tiêu đề tập sang Analytics.

Trong Google Analytics, mở **Reports → Engagement → Events** và xem cột **Total users** của `reader_return_day_2` và `reader_return_day_7`. `reader_first_read` là mốc bắt đầu, dùng khi cần xem quy mô nhóm người đọc. Các lượt đọc trước khi triển khai và lượt trong chế độ `?thu=1` không được ghi.

## Hình ảnh

Hình nền và hai dáng Cục Lười trong `assets/` giữ nét sổ tay của bản thử đầu. `season.js` chứa kịch bản và bố cục 43 truyện mới. `season-art.js` vẽ các đạo cụ dùng trong các khung mới. Mỗi khung có bố cục và lời thoại riêng, giữ nguyên trên màn hình đến khi người đọc cuộn tiếp.

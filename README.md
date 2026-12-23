# Chán Nản

**Vì sao mình cứ ì ra thế này?**

- **Vì sao:** vòng lặp chán → né → nhẹ một lúc → dồn lại, và cách cắt ở từng chặng.
- **Chỗ kẹt:** đánh dấu điều đúng với mình, trang chỉ ra một, hai chỗ kẹt trong tám chỗ hay gặp, kèm một việc năm phút và một việc cho tuần này.
- **Nhích:** chọn mức pin, nhận một việc nhỏ vừa sức. Làm xong một việc thì rèm cửa mở thêm một chút. Ghi cảm giác trước và sau để biết loại việc nào hợp với mình.
- **Cần người:** khi nào nên gặp bác sĩ, số hỗ trợ, câu mẫu để mở lời.

Dùng tại **https://viberace.github.io/ChanNan/**. Không cài đặt, không tài khoản. Câu trả lời ở Chỗ kẹt không được lưu, sổ nhích và việc đang làm dở chỉ nằm trong trình duyệt.

> Thông tin chung, không chẩn đoán và không thay lời khuyên của bác sĩ. Người làm trang không phải bác sĩ.

Tập #06 của [VibeRace](https://viberace.github.io/).

## Chạy trên máy

```bash
npm run dev
```

Rồi mở http://localhost:8798. Cần Node 22 trở lên để chạy kiểm thử, không cần cài gói nào:

```bash
npm test
```

## Cấu trúc

| File | Việc |
|---|---|
| `web/js/ket.js` | Vòng lặp, tám chỗ kẹt, nguồn nghiên cứu |
| `web/js/nhich.js` | Việc nhỏ theo mức pin, sổ nhích, việc đang làm dở |
| `web/js/hinh.js` | Hình vẽ và căn phòng, dùng chung cho SVG và Canvas |
| `web/js/anh.js` | Vẽ ảnh bằng Canvas |
| `web/js/hieu-ung.js` | Pháo giấy, rung máy; tôn trọng “Giảm chuyển động” |
| `web/js/an-toan.js` | Nhận ra câu nói về tự hại trong ô tự ghi; danh sách từ rộng hơn bản ở Chán Đú, Chán Tết, Chán Việc, Chán Học |
| `web/js/app.js` | Giao diện |

## Góp nội dung

1. Điều nào nói về nguyên nhân thì cần nguồn trong `NGUON`, kèm ghi chú bằng chứng tới đâu.
2. Không chẩn đoán, không chấm điểm, không hứa khỏi.
3. Không đếm chuỗi ngày, không trách khi bỏ lỡ.
4. Không đùa về trầm cảm hay tự hại.

## Cần xem lại định kỳ

Số hỗ trợ trong `web/index.html` và `web/js/an-toan.js`: 111, Ngày Mai, 113 và 115. Các số 113 và 115 dự kiến hợp nhất trong năm 2027.

Giấy phép [MIT](LICENSE).

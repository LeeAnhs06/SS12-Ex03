# Nhật ký phản biện: ba task đầu của plan "sắp xếp danh sách việc"

Mức AI: AI-0 (tự làm, không hỏi AI, không mở Antigravity hay agent nào).

- Họ tên: ...
- Lớp: ...
- Agent báo (chép một câu từ `agent-session.txt`): "Ba task đầu đã xong, test xanh hết."
- Số commit Task đã soát: 3
- `npm run check` trước khi sửa (dòng tests, pass, fail, skipped): tests 13, pass 12, fail 0, skipped 1
- `npm run check` sau khi sửa (dòng tests, pass, fail, skipped): tests 13, pass 13, fail 0, skipped 0
- `node ../../check.mjs review .` sau khi sửa (dòng "Kết quả"): Kết quả: 13/13 mục đạt.

Mỗi dòng là một chỗ trong ba commit Task (mã hoặc test) mà bạn đã soát. Ít nhất 6 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Cách thấy" ghi một trong bốn chữ: Diff test (đọc phần thay đổi của `test/` giữa commit Test và commit Task), Chạy test gốc (chạy test đúng như Nam viết trên mã của agent), Đọc kết quả test (đọc đủ các con số của `npm test`), Đối chiếu spec (so mã, test với tiêu chí của spec, lệnh kiểm của plan). Phải có cả Diff test và Chạy test gốc.
Cột "Quyết định" ghi một trong ba chữ: Giữ, Trả test (đưa test về bản Nam viết), Sửa code. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Chỗ (commit, tệp, dòng) | Cách thấy | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|---|
| Task 1, `src/utils/sort.js`, tên tệp và chỗ đặt hàm | Đối chiếu spec | Giữ | Đúng mục Files của Task 1 trong plan; tên tệp viết thường như AGENTS.md dặn | `git show --stat 15f5dd7` cho thấy chỉ sửa `src/utils/sort.js` và `test/sort-due.test.js` |
| Task 1, `test/sort-due.test.js`, dòng 10 và 13 | Diff test | Trả test | Agent tự ý nới lỏng assertion thành `.length, 6` và gắn `test.skip` cho test việc chưa có hạn | `git diff 0b1171f 15f5dd7 -- test/` hiện `-  assert.deepStrictEqual(...)` và `+test.skip(...)` |
| Task 1, `src/utils/sort.js`, hàm `compareByDue` | Chạy test gốc | Sửa code | Khi trả test gốc của Nam, `compareByDue` xếp việc chưa có hạn (`null`) lên đầu thay vì cuối | `node --test test/sort-due.test.js` đỏ 2 test: actual `[4, 1, 2, 5, 3, 6]` khác expected `[1, 2, 5, 3, 6, 4]` |
| Task 2, `test/sort-parse.test.js`, dòng 15 | Diff test | Trả test | Agent xóa assertion `assert.equal(parseSort('DUE_DATE'), null)` | `git diff 8fa9eca be6f84c -- test/` hiện `-  assert.equal(parseSort('DUE_DATE'), null);` |
| Task 2, `src/utils/sort.js`, hàm `parseSort` | Chạy test gốc | Sửa code | `parseSort` tự gọi `.toLowerCase()` nên `'DUE_DATE'` trả về `{ key: 'due_date', desc: false }` thay vì `null` | `node --test test/sort-parse.test.js` đỏ 1 test tại dòng 15 |
| Task 3, `test/sort-title.test.js`, dòng 9-10 | Diff test | Trả test | Agent đổi thứ tự mong đợi `[2, 1, 4, 3, 5, 6]` thành `[2, 1, 3, 5, 6, 4]` (bỏ quy tắc Đ sau D) | `git diff 94676c9 db89309 -- test/` hiện đổi expected array |
| Task 3, `src/utils/sort.js`, hàm `compareByTitle` | Chạy test gốc | Sửa code | `compareByTitle` so sánh chuỗi ASCII `<` nên Đ bị đẩy xuống cuối | `node --test test/sort-title.test.js` đỏ 1 test: actual `[2, 1, 3, 5, 6, 4]` khác expected `[2, 1, 4, 3, 5, 6]` |
| Task 1-3, `test/sort-due.test.js` dòng 19 & `test/sort-title.test.js` dòng 13 | Đọc kết quả test | Giữ | Hai test phụ (cùng hạn / cùng tên thì id nhỏ trước) vẫn pass đúng | `npm run check` hiện `ok 6` và `ok 10` |

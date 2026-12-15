# AGENTS.md — Còi To: Chạy Khắp Việt Nam

Tài liệu hướng dẫn cho AI agent khi làm việc trên repository `anhxtanh91/coi-to`.

## Ngôn ngữ & giao tiếp
- Người dùng viết bằng tiếng Việt → **luôn trả lời bằng tiếng Việt**.
- Chỉ dùng tên thương hiệu **hư cấu** trong game (không dùng thương hiệu thật).

## Tổng quan dự án & cấu trúc file
Game lái xe máy né xe trên đường phố Việt Nam, viết bằng HTML5 Canvas trong một file chính, không dùng thư viện ngoài:
- `index.html`: toàn bộ HTML, CSS và mã nguồn game.
- `sprites/*.webp`: thư mục sprite do người dùng cung cấp (xe, người đi bộ, thú, cây đường phố...).
- `intro.mp4`, `outro.mp4`: video mở đầu và kết thúc hành trình.
- `music.mp3`: nhạc nền của người dùng.
- `manifest.json`, `sw.js`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`: cấu hình, Service Worker offline & icon PWA/iPad.
- `README.md`: mô tả dự án.

Khi cập nhật/phát hành game, nhớ giữ đồng bộ đầy đủ `index.html`, `sprites/`, `intro.mp4`, `outro.mp4`, `music.mp3`, `manifest.json`, `sw.js` và các file icon.

## Gameplay & chế độ Hành trình (1 map, 6 chặng)
- Game là **1 bản đồ duy nhất** (chế độ Hành trình nối liền 6 chặng theo thứ tự cố định):
  1. Phố cổ Hà Nội
  2. Cầu Long Biên
  3. Quốc lộ 1A
  4. Đường làng quê
  5. Đèo ven biển
  6. Đại lộ Võ Văn Kiệt *(thay cho Cao tốc vì xe máy bị cấm vào cao tốc — ưu tiên tính chân thực)*
- **Chỉ chơi bằng xe máy** (không có chế độ lái ô tô).
- **Mạng sống**: 3 mạng (hiển thị bằng tim trên HUD). Mỗi lần va chạm (kể cả đụng tàu hỏa) trừ 1 mạng; khi đổ xăng xong ở trạm cuối mỗi chặng được cộng 1 mạng (tối đa 3).
- **Còi**: bấm nút **CÒI** để dọn làn phía trước.
- **Sao**: tính theo số lần né sát (near-miss).
- **Chuyển chặng tại trạm xăng**: mỗi chặng kết thúc bằng việc tấp vào trạm xăng, đổ đầy bình (`"Đổ đầy bình!"`), rồi đi thẳng sang chặng kế tiếp. Ranh giới `Yb` đặt ngay trên trạm xăng; cổng chào tên địa danh đặt cách đó `470u`.
- **Chuyển cảnh mượt ("giao cảnh giữa 2 không gian")**:
  - Thu/mở mặt đường (`road taper`): `420u`.
  - Nền đất pha trộn theo mảng nhiễu hữu cơ (`mixN`).
  - Mặt đường cũ mờ dần trong đoạn `280u`.
  - Cảnh vật hai vùng xen kẽ trong khoảng `±1150u` (`G.spw`, `G.mixOcc`).
- **Môi trường & sự kiện**: mưa (đường trơn, vũng nước, áo mưa), chu kỳ ngày → hoàng hôn → đêm, các sự kiện trên đường (đàn vịt + nông dân, trâu, chợ cóc, đám rước dâu), âm thanh môi trường theo vùng miền, cột mốc km, nước sông Hồng / kênh Sài Gòn chuyển động, bảng tổng kết cuối hành trình.
- **"Dân tổ"**: xe máy vượt từ phía sau, lạng lách, có cảnh báo `⚠` ở cạnh dưới màn hình.

## Menu, UI, âm thanh & video
- **Menu chính** (đã bỏ `Chọn màn`, `Hành trình`, `Chơi tiếp`):
  - `Chơi mới`: reset tiến trình (không hiện hộp xác nhận) → phát intro → vào thẳng hành trình đang chạy (`start(0,1,1)`). Hiển thị kỷ lục (`store.bestKm`) ngay bên dưới.
  - `Chọn xe`: 6 mẫu xe máy.
  - `Cài đặt`: âm thanh, ngôn ngữ (`vi`/`en` qua `T()` / từ điển `EN` / thuộc tính `data-t`), xem lại intro.
  - `Cheat`: mã `1905` (mở khóa tất cả, bất tử, làm chậm).
  - `Thoát game`.
- **Màn hình va chạm (Crash)**: hiển thị số km đã đi + kỷ lục (`store.bestKm`, `"KỶ LỤC MỚI!"`).
- **Responsive cho điện thoại nhỏ**: mọi chữ trên màn hình phải vừa khít (dùng media query cho menu, xuống dòng banner chặng), **tuyệt đối không để tràn chữ** ("chữ lòi ra ngoài").
- **Intro (`intro.mp4`)**: chỉ phát khi bấm `Chơi mới` (hoặc xem lại trong `Cài đặt`), không tự phát lúc mở app. Phát trong `<video id="iv">` với `object-fit: contain`, có nút `Bỏ qua`; kết thúc/bỏ qua → fade từ trắng vào game. *(Mã vẽ intro bằng canvas cũ đã bỏ, `introStart` không còn gọi.)*
- **Outro (`outro.mp4`)**: khi hoàn thành hành trình (`jWin` → `outroPlay()`), phát `outro.mp4`, sau đó làm tối và chạy credit (thống kê hành trình, 6 chặng, ý tưởng & phim: Anhxtanh, code & art: Claude, nhạc: *Từ Một Ngã Tư Đường Phố – Mạnh Hà · Thúy Hà*) cùng `bgm`, rồi hiện thẻ tổng kết chiến thắng. Có nút `Bỏ qua`.
- **Nhạc nền (`music.mp3`)**: `<audio id="bgm">` lặp ở âm lượng `0.4` chỉ khi `state === 'play'` (`bgmSync` trong vòng lặp), nhỏ dần khi pause/menu/mute, tắt tiếng trong lúc phát intro.

## Quy tắc giao thông, ngã tư & Cầu Long Biên
- **Luôn đi bên PHẢI** ở mọi chặng (kể cả Cầu Long Biên: người chơi đi ở làn cầu bên phải).
- **Số làn đường luôn là số chẵn**: `W = 360` đơn vị (`10 px / mét`), làn `city: 4`, `village: 2`, `QL: 4`, `pass: 2`, `highway: 4`. Trên đường 4 làn, xe máy ưu tiên làn ngoài, ô tô ưu tiên làn trong.
- **Tính chân thực khi di chuyển**: xe cộ và dân tổ **không bao giờ được chạy xuyên qua** xe khác hoặc vật cản trên đường (rạp đám cưới, đám đông quanh xe tai nạn, chốt công an). Đường luôn phải có lối đi qua được. Người đi bộ trên vỉa hè chỉ là trang trí (không va chạm).
- **Cầu Long Biên**:
  - Đường sắt + tàu hỏa chạy ở giữa cầu; người chơi có thể băng sang phần cầu bên phải.
  - Tàu hỏa cảnh báo trước ~`2.6s`, sprite tàu phóng to `1.4x` (`TK`, khổ ray giữ nguyên), đụng tàu mất mạng.
  - Chống đi lì trên đường ray: có dầm sắt rào dọc ray, mở khoảng trống băng qua `120u` mỗi `480u`; đi trên ray bị xóc, tốc độ `x0.78`, không cộng điểm, tàu xuất hiện dày gấp 4 lần với cảnh báo `1.9s`.
- **Ngã tư**:
  - Cả 4 góc phải đồng nhất.
  - Vỉa hè đường ngang rộng bằng vỉa hè đường chính.
  - Đèn giao thông đặt ở phía gần theo từng chiều; cả 2 đèn của đường chính cùng màu (xanh); đường ngang có đèn đỏ riêng ở 2 góc còn lại.
  - Vạch kẻ làn và mũi tên **không được chạy xuyên qua** vạch kẻ qua đường (crosswalk).
  - Mỗi góc có 1 cây, nằm gọn trên vỉa hè (không tràn xuống lòng đường).

## Thiết kế hình ảnh, góc nhìn & quy tắc đồ họa
- **Camera cao, xe nhỏ**: giữ nguyên góc camera cao và kích thước xe nhỏ — nâng cấp thẩm mỹ bằng **chi tiết của từng vật thể**, không zoom gần lại.
- **Góc nhìn 3/4 hơi nghiêng (oblique)**, không làm phẳng top-down đơn điệu; màu phẳng + đổ bóng nhẹ (tránh tô khối 3D quá nặng nề):
  - Tất cả người và phương tiện phải thống nhất tỷ lệ và góc nhìn.
  - **Không vẽ nét mặt** cho nhân vật (faceless).
  - **Không có chim bay** (đã tắt).
  - **Người bán hàng rong (gánh)**: đòn gánh vắt ngang vai (trái–phải, hai thúng hai bên), không đội trên đầu.
  - **Biển báo & biển hiệu**: không nằm bẹt dưới đất. Biển trên vỉa hè dựng đứng (`standSign()`); biển cửa hàng phố cổ ốp phẳng sát mặt tiền hướng ra đường (`wallSign`, không dùng biển vẫy chìa ra `hangSign`).
  - **Dây điện**: nối từ đỉnh cột này sang đỉnh cột kia (có cột đối diện).
  - **Nhà phố & công trình (`box3d()`)**: mặt tiền nhiều tầng hướng ra đường; ở màn phố cổ, lòng đường hẹp hơn (`roadL 88` / `roadR 272`, làn `111/157/203/249`), dải nhà rộng hơn (`bw: 58`, `KY .55`, 2–5 tầng).
  - **Ô/dù** dựng đứng; **xe máy đỗ** vẽ góc nhìn ngang; mặt sau xe extrusion dày (không tạo bậc sọc).
  - **Thứ tự lớp (front/back layering)**: vật thể ở gần luôn che vật thể ở xa (`over` dùng `destination-over`). Cây phố cổ (`st_0..3`) phải vẽ **SAU** lớp nhà (cây cao hơn mái nhà, không bị nhà che) và sắp xếp theo tọa độ `y` gốc cây.
  - **Cây cối & thiên nhiên sống động**: không extrude cây (`XTREE`); cây cối/dừa/chuối/tre được prebake theo biến thể và vẽ động đung đưa theo gió (`liveReg`/`vegDraw`, cờ `XLIVE`), ruộng lúa có sóng gió (`padDraw`).

## Hệ thống Sprite & Animation
- **Quy tắc bắt buộc**: **MỌI THỨ chuyển động đều phải có animation.**
- **Sprite xe (`sprites/*.webp`)**:
  - Vẽ qua hook `sprDraw` trong `drawCar`/`drawTruck`/`drawBus`/`drawMoto`...; `start()` phải đợi sprite tải xong.
  - Ảnh gốc nhìn từ phía sau (xe đi cùng chiều người chơi); xe ngược chiều (`d = -1`) dùng ảnh mặt trước `*_f.webp` (`bakeEnt` tạo `e.sprF`).
  - Sprite xe máy vẽ phóng to `1.25x`.
- **Sprite góc nhìn thẳng từ trên xuống (top-down)**: thú đi dọc đường (`an_*`), công an, người đi bộ (`ped_*`), xe đạp (`bike_*`), xích lô — có thể xoay theo hướng di chuyển.
  - Người đi bộ (`ped_*`) lắc lư/nhún nhẹ theo từng bước chân.
- **Sprite thú nhìn ngang (`an_*_s.webp`)**: dùng cho trâu, bò, chó băng qua đường hoặc gặm cỏ (`animalSide`); ảnh gốc hướng sang trái, lật ngang khi đi sang phải.
  - Animation bước đi bằng kỹ thuật leg-strip shear (`ALEG` cấu hình riêng theo loài: đường bụng, cắt đầu, tách chân trước/sau; xóa bóng có sẵn trong ảnh và vẽ bóng elip riêng).
- **Cây phố cổ**: dùng sprite `st_0..3`.
- **Phần vẫn vẽ bằng code (procedural)**: người/thú ở cảnh nền, nhà cửa, cây các vùng khác, trạm xăng (chờ ảnh bổ sung từ người dùng).
- **Lưu ý khi xử lý sprite**:
  - **Tuyệt đối không gọi `getImageData`** trên canvas có chứa sprite (gây lỗi tainted canvas khi mở qua `file://`); luôn đánh dấu `SPRUSED`.
  - Khi cắt ảnh người dùng gửi, luôn đo/cắt theo **tọa độ pixel thật** của ảnh (ảnh gốc có thể lớn hơn kích thước hiển thị).

## Hiệu năng & kiến trúc render (Mobile-first)
Người dùng chơi trên điện thoại/iPad, rất nhạy với giật lag và tay che mất xe:
- **Điều khiển**: giữ nút `◀ ▶` hoặc chạm nửa trái/phải màn hình (không dùng vuốt/swipe); vị trí xe người chơi đặt tại `H - 215` để ngón tay không che xe.
- **DPR**: giới hạn tối đa `1.5` (adaptive).
- **Pre-bake toàn bộ**: mọi sprite, cảnh vật, phương tiện và trạm xăng được bake sẵn lúc bắt đầu màn — **không tạo canvas mới giữa lúc đang chơi** để tránh khựng hình.
- **Ring-buffer 2 lớp (`under` / `over`)**: nền đất và cảnh vật tĩnh chỉ vẽ 1 lần vào 2 canvas ring-buffer, mỗi khung hình chỉ blit 2 lần (~2ms thay vì 10ms). **Giữ nguyên kiến trúc này**, không quay lại vẽ từng vật thể bằng `drawImage` mỗi frame.

## Kiểm thử & lưu ý kỹ thuật
- **Query params để test (headless Chrome / Playwright)**:
  - `?t=<level>&s=<sim seconds>&d=<start m>&ni=1`
  - Chế độ hành trình: `?t=<leg>&j=1&d=<m>`
- **Ảnh preview gửi người dùng PHẢI luôn bật `ni=1`** (tắt bất tử) để tránh trường hợp xe người chơi đi xuyên rạp/xe tải khiến người dùng tưởng là lỗi đè hình.
- Mã game nằm trong một block riêng nên harness Playwright cần inject `window.__ev` nếu muốn gọi nội bộ.
- Khi sửa/thay thế một hàm trong `index.html` bằng cách cắt đến hàm kế tiếp, luôn kiểm tra kỹ phần mã nằm giữa hai hàm để tránh xóa nhầm hàm lân cận.

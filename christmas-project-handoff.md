# A Little Christmas Magic --- Project Handoff

> Tài liệu bàn giao ngữ cảnh dự án để tiếp tục làm việc trên công cụ AI
> khác.\
> Cập nhật theo lịch sử trao đổi trong ChatGPT đến ngày 14/12/2026.

## 1. Tổng quan dự án

**Tên dự án:** A Little Christmas Magic\
**Thư mục local:** `D:\Christmas`\
**GitHub repository:**
`https://github.com/nguyenxuanhieu2903/christmas.git`\
**Mục tiêu:** Xây dựng một website trải nghiệm Giáng Sinh tương tác,
dùng làm món quà kỹ thuật số cho bạn bè, gia đình và người yêu.

### Concept đã chốt

-   **Đối tượng:** Both --- bạn bè/gia đình và người yêu.
-   **Phong cách:** Magical.
-   **Độ khó:** Medium.
-   **Tính năng cốt lõi:** Snow, Tree, Music, Letter.
-   **Trải nghiệm mong muốn:** Một không gian Giáng Sinh có tuyết rơi,
    cây thông phát sáng, nhạc nền và lá thư cá nhân hóa.

## 2. Công nghệ và môi trường

### Stack đã chọn

-   React 19
-   TypeScript
-   Vite
-   npm
-   CSS Modules / Vanilla CSS
-   Canvas API cho hiệu ứng tuyết (dự kiến)
-   HTML Audio API cho trình phát nhạc (dự kiến)
-   Vercel cho deployment (dự kiến)

Chưa cần backend cho MVP.

### Môi trường phát triển đã xác nhận

  Công cụ        Phiên bản / trạng thái
  -------------- ----------------------------------------
  OS             Windows 10
  Node.js        `v24.22.1`
  npm            `11.19.1`
  Git            `2.52.0.windows.1`
  IDE            Antigravity
  Shell          PowerShell; Git Bash cũng đã được dùng
  Project path   `D:\Christmas`

**Lưu ý PowerShell:** Máy có Execution Policy khiến gọi `npm`/`npx` có
thể bị chặn. Dùng `npm.cmd` và `npx.cmd` thay thế.

### Lệnh thường dùng

``` powershell
cd D:\Christmas
npm.cmd install
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

Vite thường chạy tại `http://localhost:5173/`. Giữ terminal chạy dev
server mở; nhấn `Ctrl + C` để dừng.

## 3. Thiết kế và định hướng UI

### Bảng màu đã thống nhất

  Token           Mã màu
  --------------- -----------
  Midnight Blue   `#101C2C`
  Pine Green      `#1C3440`
  Warm Gold       `#D8B978`
  Snow White      `#E8E6DF`
  Berry Red       `#A64C52`

### Art direction

-   Không khí magical, mùa đông, cinematic và thanh lịch.
-   Midnight Blue làm nền chủ đạo.
-   Warm Gold cho typography/ánh sáng.
-   Serif typography cho cảm giác ấm áp, trang nhã.
-   Hiệu ứng glow và animation vừa phải, không rối mắt.
-   Responsive cho desktop, tablet và mobile.
-   Tôn trọng `prefers-reduced-motion`.

### Nội dung Welcome Screen dự kiến

-   Title: `A Little Christmas Magic`
-   CTA: `Enter the Christmas World`
-   Subtitle: một lời chúc Giáng Sinh ấm áp, phù hợp cả bạn bè/gia đình
    và người thương.
-   CTA ở giai đoạn đầu chỉ cần có tương tác phản hồi có chủ đích; chưa
    điều hướng tới trang/tính năng chưa tồn tại.

## 4. Git và workflow

### Remote

``` text
origin https://github.com/nguyenxuanhieu2903/christmas.git
```

Remote đã được thêm và `git remote -v` đã hiển thị cả fetch/push URL.

### Branch strategy đã thống nhất

``` text
main
└── develop
    └── feature/<feature-name>
```

Vai trò:

-   `main`: phiên bản ổn định, production-ready.
-   `develop`: nhánh tích hợp các feature.
-   `feature/*`: phát triển từng tính năng riêng.
-   Có thể dùng `fix/*` cho sửa lỗi khi cần.

Không cần tạo sẵn mọi feature branch. Chỉ tạo branch khi bắt đầu tính
năng.

### Quy ước commit

-   `feat:` thêm tính năng
-   `fix:` sửa lỗi
-   `refactor:` tái cấu trúc
-   `style:` thay đổi style/format
-   `perf:` tối ưu hiệu năng
-   `test:` kiểm thử
-   `docs:` tài liệu
-   `chore:` cấu hình/công việc bảo trì

Ví dụ:

``` powershell
git commit -m "chore: establish project foundation"
git commit -m "feat: implement Christmas welcome screen"
```

### Trạng thái Git đã được xác nhận trong trao đổi

-   Ban đầu repository ở branch `master`, chưa có commit.
-   Sau khi hoàn tất foundation, người dùng đã stage và commit baseline.
-   Đã đổi tên `master` thành `main` bằng `git branch -M main`.
-   Đã tạo `develop` bằng `git switch -c develop`.
-   Người dùng xác nhận `git branch` hiển thị `develop` và `main`;
    `git status` báo working tree clean.
-   Đã thêm remote `origin`.
-   Người dùng cho biết đã hoàn tất push các branch sau hướng dẫn push
    `main` và `develop`, nhưng chưa có output push được lưu trong đoạn
    hội thoại này.
-   Ở lượt gần nhất, người dùng muốn tiếp tục trên `develop`.
-   ChatGPT đề xuất tạo `feature/welcome-screen`, nhưng **người dùng
    chưa xác nhận đã chạy lệnh tạo branch này**.

Do đó, trước khi code tiếp, kiểm tra trạng thái thực tế:

``` powershell
cd D:\Christmas
git branch -vv
git status
git remote -v
```

Nếu đang ở `develop`, đồng bộ branch:

``` powershell
git switch develop
git pull origin develop
```

Sau đó tạo feature branch nếu chưa tồn tại:

``` powershell
git switch -c feature/welcome-screen
```

Nếu branch đã tồn tại:

``` powershell
git switch feature/welcome-screen
```

Không tạo lại branch nếu đã có.

### Workflow feature

``` powershell
# Tạo feature từ develop
git switch develop
git pull origin develop
git switch -c feature/welcome-screen

# Sau khi code và kiểm tra
git add .
git commit -m "feat: implement Christmas welcome screen"
git push -u origin feature/welcome-screen

# Tích hợp sau khi review
git switch develop
git pull origin develop
git merge --no-ff feature/welcome-screen
git push origin develop
```

Chỉ merge feature vào `develop` sau khi review và kiểm tra. Chỉ merge
`develop` vào `main` khi sản phẩm ổn định. Không commit/push tự động nếu
người dùng chưa cho phép.

## 5. AGENTS.md --- quy tắc AI Coding Agent

File `AGENTS.md` đã được tạo ở root: `D:\Christmas\AGENTS.md`.

Nội dung định hướng chính:

-   Vai trò AI: Senior Frontend Engineer / UI Engineer.
-   Ưu tiên Clean Code, SOLID, separation of concerns.
-   React functional components và hooks.
-   TypeScript strict, tránh `any`.
-   Component nhỏ, một trách nhiệm rõ ràng.
-   Không over-engineering, không thêm dependency nếu chưa có lý do.
-   CSS có tổ chức, dùng CSS variables/design tokens.
-   Responsive mobile-first.
-   Canvas dùng `requestAnimationFrame`, quản lý một animation loop,
    cleanup đúng cách, xử lý resize và tab visibility.
-   Audio không autoplay cưỡng ép; chỉ phát sau user interaction; có
    play/pause/mute/volume và xử lý lỗi.
-   Accessibility: keyboard navigation, ARIA labels phù hợp, focus
    states, reduced motion, contrast.
-   Security: không lộ secrets/API keys, tránh
    `dangerouslySetInnerHTML`, kiểm tra dữ liệu đầu vào phù hợp.
-   Trước khi code: inspect, lập kế hoạch ngắn, triển khai đúng scope,
    chạy checks, báo cáo files và kết quả.
-   Không tự ý xóa/thay đổi file không liên quan.
-   Không tuyên bố test pass nếu chưa chạy thật.
-   Không tự ý commit/push.
-   Không để TODO/placeholder trong tính năng được tuyên bố hoàn tất.

AI tool tiếp theo cần đọc `AGENTS.md` trực tiếp trong repository trước
khi chỉnh sửa.

## 6. Prompt 01 --- Foundation & Architecture Setup

### Mục tiêu

Thiết lập nền móng kỹ thuật, chưa triển khai tính năng Noel.

### Công việc đã thực hiện

1.  Inspect project và `AGENTS.md`.
2.  Kiểm tra package, TypeScript, Vite, lint config.
3.  Tổ chức lại source foundation.
4.  Tạo design tokens và global styles.
5.  Thay Vite demo bằng app tối giản.
6.  Cập nhật HTML metadata.
7.  Bật TypeScript strict.
8.  Chạy type-check, lint, production build và kiểm tra dev server.

### Files được Antigravity báo cáo

**Created:**

``` text
src/app/App.tsx
src/app/App.module.css
src/styles/tokens.css
src/styles/reset.css
src/styles/global.css
src/styles/index.css
```

**Modified:**

``` text
src/main.tsx
index.html
tsconfig.app.json
README.md
```

**Deleted:**

``` text
eslint.config.js
src/App.tsx
src/App.css
src/index.css
src/assets/hero.png
src/assets/react.svg
src/assets/vite.svg
public/icons.svg
```

`README.md` được cập nhật trong cleanup tiếp theo. `eslint.config.js`
được xóa vì dự án sử dụng Oxlint, không phải ESLint. `public/icons.svg`
được xóa sau khi được xem là không sử dụng.

### Cấu trúc source được báo cáo

``` text
src/
├── app/
│   ├── App.tsx
│   └── App.module.css
├── styles/
│   ├── tokens.css
│   ├── reset.css
│   ├── global.css
│   └── index.css
├── assets/
└── main.tsx
```

Chỉ tạo thư mục có nội dung thực tế; không tạo hàng loạt thư mục rỗng.

### Các quyết định kỹ thuật

-   `tokens.css` chứa palette và semantic colors, typography scale,
    spacing, radius, shadows/glow, durations, easing và content
    max-width.
-   Breakpoints được ghi chú thay vì CSS variables vì CSS custom
    properties không dùng trực tiếp trong media query theo cách thông
    thường.
-   `global.css` có base typography, link/button defaults,
    `:focus-visible`, `prefers-reduced-motion`.
-   Dùng system font stack; heading dùng Palatino/Georgia để tránh tải
    font ngoài.
-   `tsconfig.app.json` bật `"strict": true`.
-   Không thêm hoặc xóa dependencies trong foundation.
-   Không triển khai Phase 2 trong Prompt 01.

### Kết quả verification do Antigravity báo cáo

  Check                     Kết quả
  ------------------------- ----------------------------------------
  `tsc -b`                  Exit 0
  `npm run lint` (Oxlint)   0 warnings, 0 errors
  `npm run build`           Thành công
  JS bundle                 219 kB (69 kB gzip)
  CSS bundle                khoảng 3 kB
  Dev server                `/` và `/src/app/App.tsx` trả HTTP 200

Dev server check ban đầu cố chạy instance thứ hai trên port 5199 nhưng
bị Vite lock vì instance đầu đang chạy ở 5173. Antigravity đã kiểm tra
server hiện có rồi dừng server do nó khởi chạy. Báo cáo nói các checks
cuối cùng đều pass.

**Visual QA:** Người dùng đã mở app trên browser và gửi screenshot. Giao
diện là màn hình tối giản, nền Midnight Blue, tiêu đề vàng serif
`A Little Christmas Magic`, căn giữa. Đánh giá sơ bộ: đúng hướng màu sắc
và typography; đây mới là foundation screen, chưa phải welcome
experience hoàn chỉnh.

## 7. Prompt 01.1 --- Cleanup & Documentation

Đã đề xuất và triển khai cleanup nhỏ:

-   Kiểm tra `eslint.config.js`; xóa cấu hình ESLint không dùng vì
    project dùng Oxlint.
-   Cập nhật `README.md` theo dự án.
-   Kiểm tra `public/icons.svg`; xóa nếu không có tham chiếu.
-   Kiểm tra package scripts.
-   Chạy lại TypeScript, lint, build.
-   Không thêm dependencies, không thay đổi architecture, không triển
    khai feature mới.

Sau cleanup, người dùng xác nhận `git status` có các thay đổi
staged/unstaged tương ứng và cuối cùng đã có working tree clean trước
khi tạo branch `develop`.

## 8. Git line ending và whitespace

Trong quá trình kiểm tra, Git từng cảnh báo:

``` text
LF will be replaced by CRLF the next time Git touches it
```

Đây là cảnh báo line-ending trên Windows, không phải lỗi build.

`git diff --check` ban đầu phát hiện blank line ở EOF trong `index.html`
và `tsconfig.app.json`. Người dùng đã chỉnh sửa/stage lại và sau đó:

``` powershell
git diff --cached --check
```

không còn báo lỗi whitespace.

## 9. Prompt tiếp theo --- Welcome Screen

### Feature branch đề xuất

`feature/welcome-screen`

### Phạm vi

Xây dựng màn hình chào đón đầu tiên:

-   `WelcomeScreen`: landing page full-screen.
-   `WelcomeContent`: container nội dung.
-   `WelcomeTitle`: "A Little Christmas Magic".
-   `WelcomeSubtitle`: lời chúc Giáng Sinh ấm áp.
-   `EnterButton`: "Enter the Christmas World".

### UI direction

-   Midnight Blue atmosphere.
-   Warm Gold typography.
-   Deep Pine Green accents.
-   Soft light và subtle glow.
-   Premium cinematic composition.
-   Elegant serif typography.
-   Tránh generic template, clipart, gradients quá nhiều, decorations
    quá tải.

### Animation

-   Title fade-in.
-   Subtitle fade-in có delay nhẹ.
-   CTA fade-in.
-   Ambient glow nhẹ.
-   Ưu tiên CSS animations.
-   Hỗ trợ `prefers-reduced-motion`.
-   Không thêm animation library.

### Responsive

-   Desktop, tablet, mobile.
-   Nội dung căn giữa.
-   Typography responsive.
-   Không horizontal overflow.
-   Button accessible.
-   Xử lý viewport height phù hợp.

### Kiến trúc gợi ý

``` text
src/
├── app/
│   ├── App.tsx
│   └── App.module.css
├── components/
│   └── christmas/
│       └── WelcomeScreen/
│           ├── WelcomeScreen.tsx
│           ├── WelcomeScreen.module.css
│           └── index.ts
└── styles/
```

Điều chỉnh theo conventions hiện có; không tạo abstraction không cần
thiết.

### Không nằm trong scope

-   Canvas snowfall.
-   Christmas tree.
-   Tree lights.
-   Music player.
-   Christmas letter.
-   Backend.
-   Điều hướng tới trang chưa tồn tại.

CTA ở phase này chỉ cần có interaction state rõ ràng, chưa cần
navigation tới feature chưa làm.

### Quality checks

-   TypeScript check.
-   Oxlint.
-   Production build.
-   Kiểm tra responsive/browser.
-   Báo cáo file tạo/sửa, quyết định kỹ thuật, kết quả test và
    limitation.

Không tự commit/push. Không bắt đầu feature kế tiếp.

## 10. Roadmap toàn dự án

  -----------------------------------------------------------------------
  Phase                   Nội dung                Trạng thái
  ----------------------- ----------------------- -----------------------
  Setup                   Environment, Vite,      Hoàn thành
                          React, TypeScript       

  AI Rules                `AGENTS.md`             Hoàn thành

  Foundation              Architecture, tokens,   Hoàn thành
                          global styles           

  Cleanup                 README, unused          Đã thực hiện
                          files/config            

  Git workflow            `main`, `develop`,      Đã thiết lập
                          remote                  

  Welcome Screen          Landing page và CTA     Tiếp theo

  Snowfall                Canvas snowfall engine  Chưa bắt đầu

  Christmas Tree          Cây thông, ornaments,   Chưa bắt đầu
                          lights                  

  Decorations             Star, glow, visual      Chưa bắt đầu
                          details                 

  Music                   Music player, controls  Chưa bắt đầu

  Letter                  Personalized Christmas  Chưa bắt đầu
                          letter                  

  Integration             Tích hợp, responsive    Chưa bắt đầu
                          QA, accessibility,      
                          performance             

  Deployment              Vercel, production      Chưa bắt đầu
                          verification            
  -----------------------------------------------------------------------

### Feature branch dự kiến

Tạo từng branch khi bắt đầu, không tạo sẵn tất cả:

``` text
feature/welcome-screen
feature/snowfall-canvas
feature/christmas-tree
feature/christmas-decorations
feature/music-player
feature/christmas-letter
feature/recipient-personalization
```

## 11. Hướng dẫn tiếp tục cho AI tool mới

1.  Mở repository `D:\Christmas`.

2.  Đọc file `AGENTS.md`, `README.md`, `package.json`.

3.  Kiểm tra Git thực tế:

    ``` powershell
    git branch -vv
    git status
    git remote -v
    ```

4.  Không giả định branch hiện tại là `develop` hay
    `feature/welcome-screen`; xác minh bằng Git.

5.  Nếu đang ở `develop`, pull cập nhật rồi tạo/chuyển sang
    `feature/welcome-screen`.

6.  Inspect code thực tế trước khi chỉnh sửa.

7.  Chỉ thực hiện Welcome Screen theo scope ở mục 9.

8.  Chạy type-check, lint, build và kiểm tra browser.

9.  Báo cáo rõ files thay đổi, test result, vấn đề còn lại.

10. Không commit, push, merge hoặc triển khai feature khác nếu chưa được
    người dùng cho phép.

### Nguyên tắc làm việc

-   Người dùng sử dụng Antigravity để AI coding trực tiếp trong
    repository.
-   Ưu tiên prompt có scope rõ ràng, một feature mỗi lần.
-   Không cần hỏi lại các quyết định đã được chốt trong tài liệu này.
-   Nếu có điểm không rõ hoặc cần thay đổi kiến trúc/phụ thuộc, nêu lý
    do và hỏi trước.
-   Không tự suy đoán trạng thái Git; luôn kiểm tra trạng thái thực tế.

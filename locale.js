const vi = {
  brand: "Bấm Cho Vui",
  description: "Mỗi ngày hai mẩu truyện tranh ngắn với Cục Lười và Mừng.",
  language: "Ngôn ngữ / Language",
  episodes: "Các tập",
  seeEpisodes: "Xem các tập",
  back: "Quay lại truyện",
  panels: "Ba khung truyện",
  numbered: (number) => "Tập " + number,
  edition: (number, total) => "TẬP " + number + " / " + total,
  next: (number) => "Đọc tập " + number,
  tomorrow: "Ngày mai",
  wait: "Tập tiếp theo mở vào ngày mai.",
  count: (open, total) => "Đã mở " + open + " / " + total + " truyện",
  read: (title) => "Đọc " + title,
  lock: (days) => "Mở sau " + days + " ngày",
  days: (days) => "+" + days + " ngày",
  share: "Chia sẻ",
  shareImage: "Gửi ảnh truyện",
  download: "Tải ảnh truyện",
  imageReady: "Ảnh truyện đã sẵn sàng.",
  creatingImage: "Đang ghép ảnh truyện…",
  imageFailed: "Chưa tạo được ảnh truyện. Hãy thử lại.",
  saveComplete: "Đã lưu ảnh vào Tải xuống.",
  saveFailed: "Chưa lưu được ảnh. Bạn thử lại nhé.",
  renderFailed: "Chưa mở được truyện. Thử tải lại ứng dụng.",
  missingEnglish: "",
  signIn: "Đăng nhập Google",
  signInPrompt: "Đọc tiếp khi đổi máy",
  signInPromptDescription: "Đăng nhập để lưu các tập đã đọc và lịch mở tập.",
  closeSignInPrompt: "Tắt lời mời đăng nhập",
  signOut: "Đăng xuất",
  signInFailed: "Chưa xử lý được tài khoản. Thử lại nhé.",
  offlineAccount: "Cần mạng để đăng nhập Google.",
  syncLater: "Tiến độ đã lưu trên máy. Sẽ thử đồng bộ lại.",
  installTitle: "Thêm vào màn hình chính",
  installDescription: "Mở truyện nhanh từ biểu tượng Bấm Cho Vui.",
  installAction: "Thêm ngay",
  installHelp: "Cách thêm",
  installDismiss: "Tắt gợi ý thêm vào màn hình chính",
  installSafari: "Mở trang này trong Safari rồi chạm Chia sẻ. Nút này có thể nằm trong menu của trang.",
  installHome: "Kéo xuống và chọn Thêm vào MH chính.",
  installWebApp: "Bật Mở dưới dạng ứng dụng web nếu có, rồi chạm Thêm.",
  installChrome: "Mở trang này trong Chrome trên Android.",
  installChromeMenu: "Chạm ⋮ rồi chọn Thêm vào màn hình chính hoặc Cài đặt ứng dụng."
};

const en = {
  brand: "Tap for Fun",
  description: "Two short comics a day with Lazy and Mung.",
  language: "Language / Ngôn ngữ",
  episodes: "Episodes",
  seeEpisodes: "All episodes",
  back: "Back to the comic",
  panels: "Three comic panels",
  numbered: (number) => "Episode " + number,
  edition: (number, total) => "EPISODE " + number + " / " + total,
  next: (number) => "Read episode " + number,
  tomorrow: "Tomorrow",
  wait: "The next episode opens tomorrow.",
  count: (open, total) => open + " of " + total + " episodes open",
  read: (title) => "Read " + title,
  lock: (days) => "Opens in " + days + (days === 1 ? " day" : " days"),
  days: (days) => "+" + days + (days === 1 ? " day" : " days"),
  share: "Share",
  shareImage: "Share comic image",
  download: "Save comic image",
  imageReady: "Your comic image is ready.",
  creatingImage: "Creating your comic image…",
  imageFailed: "Couldn’t create the image. Please try again.",
  saveComplete: "Image saved to Downloads.",
  saveFailed: "Couldn’t save the image. Please try again.",
  renderFailed: "Couldn’t open the comic. Try reloading the app.",
  missingEnglish: "This episode is currently available in Vietnamese.",
  signIn: "Sign in with Google",
  signInPrompt: "Pick up on another device",
  signInPromptDescription: "Sign in to save the episodes you’ve read and your unlock schedule.",
  closeSignInPrompt: "Dismiss sign-in prompt",
  signOut: "Sign out",
  signInFailed: "Couldn’t update your account. Please try again.",
  offlineAccount: "Connect to the internet to sign in with Google.",
  syncLater: "Progress is saved on this device. Sync will retry.",
  installTitle: "Add to Home Screen",
  installDescription: "Open comics right from the Tap for Fun icon.",
  installAction: "Install",
  installHelp: "Show me how",
  installDismiss: "Dismiss the Home Screen suggestion",
  installSafari: "Open this page in Safari and tap Share. Share may be in the page menu.",
  installHome: "Scroll down and choose Add to Home Screen.",
  installWebApp: "Turn on Open as Web App if shown, then tap Add.",
  installChrome: "Open this page in Chrome on Android.",
  installChromeMenu: "Tap ⋮, then choose Add to Home screen or Install app."
};

export const languageKey = "bam-cho-vui:language";
export const words = (language) => language === "en" ? en : vi;
export const normalizeLanguage = (value) => value === "vi" || value === "en" ? value : null;
export const deviceLanguage = (value) => typeof value === "string" && /^vi(?:-|$)/i.test(value) ? "vi" : "en";
export const speakerName = (name, language) => language === "en" ? ({ "Cục Lười": "Lazy", "Mừng": "Mung" }[name] ?? name) : name;

export function hasEnglish(episode) {
  const translation = episode.english;
  const text = (value) => typeof value === "string" && value.trim().length > 0 && value.length <= 600;
  return Array.isArray(translation) && translation.length === episode.panels.length + 1 &&
    text(translation[0]) && episode.panels.every((panel, index) => {
      const entry = translation[index + 1];
      return Array.isArray(entry) && entry.length === panel.lines.length + 1 && entry.every(text);
    });
}

export function storyFor(episode, requestedLanguage) {
  if (requestedLanguage !== "en" || !hasEnglish(episode)) return { ...episode, language: "vi" };
  const [title, ...panels] = episode.english;
  return {
    ...episode,
    title,
    language: "en",
    panels: episode.panels.map((panel, panelIndex) => {
      const [description, ...translated] = panels[panelIndex];
      return {
        ...panel,
        description,
        lines: panel.lines.map((line, index) => typeof line === "string"
          ? translated[index] : { ...line, text: translated[index] })
      };
    })
  };
}

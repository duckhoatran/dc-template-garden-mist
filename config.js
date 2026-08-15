/**
 * ✏️ SỬA THÔNG TIN CỦA BẠN Ở ĐÂY — EDIT YOUR INFO HERE
 * Phong cách vườn xanh (sage + ngà) — hợp với đám cưới vườn, lễ hội ngoài trời.
 * Garden style (sage + ivory) — great for garden weddings and outdoor celebrations.
 */
window.SITE_CONFIG = {
  // Ngôn ngữ mặc định / Default language: 'vi' or 'en'
  lang: "vi",

  // ============================================================
  // TÍNH NĂNG / FEATURES
  // ============================================================
  countdown: false,
  calendar: true,
  wishes: { title: "", note: "", formUrl: "" },

  // ============================================================
  // 1. THÔNG TIN SỰ KIỆN / EVENT INFO
  // ============================================================
  event: {
    couple: "Lan & Khôi",
    title: "",
    date: "2026-03-21",
    time: "16:00",
    venueName: "Vườn hoa Lan",
    venueAddress: "25 Xô Viết Nghệ Tĩnh, TP.HCM",
    venueMapUrl: "https://maps.google.com",
    // Ảnh mẫu (vườn hoa — thay bằng ảnh của bạn) / Sample hero (garden — replace with yours)
    heroImage: "https://images.pexels.com/photos/14148087/pexels-photo-14148087.jpeg?auto=compress&cs=tinysrgb&w=1600",
    // Ảnh thư viện (ảnh mẫu — thay bằng ảnh của bạn) / Gallery images (samples — replace with yours)
    galleryImages: [
      "https://images.pexels.com/photos/36723143/pexels-photo-36723143.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/15990902/pexels-photo-15990902.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/17206082/pexels-photo-17206082.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/33466846/pexels-photo-33466846.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/30298624/pexels-photo-30298624.jpeg?auto=compress&cs=tinysrgb&w=900",
    ],
    galleryLink: "",
  },

  // ============================================================
  // 2. RSVP & LIÊN HỆ / RSVP & CONTACT
  // ============================================================
  rsvp: {
    formUrl: "",
    zalo: "",
    whatsapp: "",
    email: "",
    deadline: "2026-03-14",
  },

  // ============================================================
  // 3. MÀU SẮC / COLORS (sage xanh lá + ngà)
  // ============================================================
  theme: {
    primary: "#3f5d45",
    primaryContainer: "#2f4a36",
    onPrimary: "#ffffff",
    secondary: "#8aa08a",
    secondaryContainer: "#e4ece2",
    onSecondaryContainer: "#2f4536",
    background: "#fbfaf5",
    surface: "#ffffff",
    outline: "#e4e8de",
    onSurface: "#1f2b22",
    onSurfaceVariant: "#66715f",
  },

  // ============================================================
  // 4. NỘI DUNG 2 NGÔN NGỮ / BILINGUAL CONTENT
  // ============================================================
  strings: {
    vi: {
      navStory: "Chuyện chúng tôi",
      navSchedule: "Chương trình",
      navVenue: "Địa điểm",
      navRsvp: "Xác nhận",
      navGallery: "Khoảnh khắc",
      heroTag: "Đám cưới vườn · 2026",
      heroSubtitle: "Trân trọng mời bạn đến khu vườn của chúng tôi",
      heroRsvp: "Xác nhận tham dự",
      storyTitle: "Chuyện của chúng tôi",
      storyBody:
        "Giữa khu vườn xanh mướt, chúng tôi tìm thấy nhau. Chúng tôi mời bạn cùng đón mùa xuân mới trong ngày trọng đại của hai đứa mình, giữa hoa và nắng.",
      scheduleTitle: "Chương trình",
      schedule: [
        { time: "16:00", title: "Đón khách" },
        { time: "16:30", title: "Lễ thành hôn" },
        { time: "18:00", title: "Tiệc tối ngoài vườn" },
      ],
      venueTitle: "Địa điểm",
      venueSubtitle: "Sự kiện diễn ra tại",
      directions: "Chỉ đường",
      addCalendar: "Lưu ngày",
      saveDate: "Thêm vào lịch",
      rsvpTitle: "Xác nhận tham dự",
      rsvpBody: "Vui lòng xác nhận trước ngày {deadline}.",
      rsvpFormButton: "Điền form xác nhận",
      rsvpZalo: "Nhắn qua Zalo",
      rsvpWhatsapp: "Nhắn qua WhatsApp",
      rsvpEmail: "Gửi email",
      galleryTitle: "Khoảnh khắc",
      galleryButton: "Xem toàn bộ album",
      daysLeft: "ngày nữa",
      daysLeftPlural: "ngày nữa",
      countdownDone: "Hôm nay rồi!",
      addGoogle: "Google Calendar",
      addOutlook: "Outlook",
      addIcs: "Apple / .ics",
      wishesButton: "Gửi lời chúc",
      footerMade: "Tạo trang với Digital Concierge — hướng dẫn mở",
    },
    en: {
      navStory: "Our Story",
      navSchedule: "Schedule",
      navVenue: "Venue",
      navRsvp: "RSVP",
      navGallery: "Moments",
      heroTag: "Garden Wedding · 2026",
      heroSubtitle: "Join us in the garden",
      heroRsvp: "RSVP",
      storyTitle: "Our Story",
      storyBody:
        "Among the lush green, we found each other. We invite you to celebrate our new beginning in the garden, surrounded by flowers and sunshine.",
      scheduleTitle: "Schedule",
      schedule: [
        { time: "4:00 PM", title: "Guest arrival" },
        { time: "4:30 PM", title: "Wedding ceremony" },
        { time: "6:00 PM", title: "Garden dinner" },
      ],
      venueTitle: "Venue",
      venueSubtitle: "The event takes place at",
      directions: "Directions",
      addCalendar: "Save the date",
      saveDate: "Add to calendar",
      rsvpTitle: "RSVP",
      rsvpBody: "Please respond by {deadline}.",
      rsvpFormButton: "Fill the RSVP form",
      rsvpZalo: "Message on Zalo",
      rsvpWhatsapp: "Message on WhatsApp",
      rsvpEmail: "Send an email",
      galleryTitle: "Moments",
      galleryButton: "View full album",
      daysLeft: "day to go",
      daysLeftPlural: "days to go",
      countdownDone: "It's today!",
      addGoogle: "Google Calendar",
      addOutlook: "Outlook",
      addIcs: "Apple / .ics",
      wishesButton: "Leave a wish",
      footerMade: "Made with Digital Concierge — open guide",
    },
  },
};

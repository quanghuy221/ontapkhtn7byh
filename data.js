/* ==========================================================================
   KHTN 7 - ĐỀ CƯƠNG ÔN TẬP CUỐI HK1 (BÀI 3 - BÀI 13)
   Trường THCS Phong Phú - Năm học 2026-2027 - Ngày kiểm tra: 23/12/2026
   Dữ liệu chuẩn xác 100% theo tài liệu PDF gốc + Cấu hình nguyên tử 3D (Z=1..20)
   ========================================================================== */

window.KHTN_DATA = {
  meta: {
    schoolDefault: "Trường THCS Phong Phú",
    district: "UBND xã Bình Hưng",
    subject: "Khoa học tự nhiên – Lớp 7",
    scope: "Từ Bài 3 đến Bài 13",
    examDate: "2026-12-23",
    examDateDisplay: "23/12/2026",
    schoolYear: "2026 - 2027"
  },

  topics: [
    {
      id: "t1",
      short: "Chủ đề 1",
      title: "Nguyên tử – Nguyên tố hóa học – Bảng tuần hoàn",
      lessons: "Bài 3 & Bài 4",
      color: "#2563EB",
      softBg: "#EFF6FF",
      border: "#BFDBFE"
    },
    {
      id: "t2",
      short: "Chủ đề 2",
      title: "Phân tử – Liên kết hóa học – Hóa trị",
      lessons: "Bài 5, Bài 6 & Bài 7",
      color: "#0D9488",
      softBg: "#F0FDFA",
      border: "#99F6E4"
    },
    {
      id: "t3",
      short: "Chủ đề 3",
      title: "Tốc độ & An toàn giao thông",
      lessons: "Bài 8, Bài 9, Bài 10 & Bài 11",
      color: "#D97706",
      softBg: "#FFFBEB",
      border: "#FDE68A"
    },
    {
      id: "t4",
      short: "Chủ đề 4",
      title: "Âm thanh – Độ to & Độ cao",
      lessons: "Bài 12 & Bài 13",
      color: "#E11D48",
      softBg: "#FFF1F2",
      border: "#FECDD3"
    }
  ],

  // Bảng 20 nguyên tố hóa học đầu tiên (trang 1 PDF) + Cấu trúc 3D Bohr đầy đủ
  elements20: [
    { z: 1, n: 0, name: "Hydrogen", symbol: "H", mass: 1, period: 1, group: "IA", type: "phi-kim", shells: [1], color: "#0D9488", tip: "Nhẹ nhất: 1 proton, 0 neutron, 1 lớp e (1e ngoài cùng). Tạo liên kết cộng hóa trị trong H₂, H₂O." },
    { z: 2, n: 2, name: "Helium", symbol: "He", mass: 4, period: 1, group: "VIIIA", type: "khi-hiem", shells: [2], color: "#D97706", tip: "Khí hiếm chu kì 1: lớp ngoài cùng đã bão hòa với 2e (trường hợp đặc biệt của nhóm VIIIA)." },
    { z: 3, n: 4, name: "Lithium", symbol: "Li", mass: 7, period: 2, group: "IA", type: "kim-loai", shells: [2, 1], color: "#2563EB", tip: "Kim loại kiềm nhẹ nhất, 2 lớp e, 1e lớp ngoài cùng." },
    { z: 4, n: 5, name: "Beryllium", symbol: "Be", mass: 9, period: 2, group: "IIA", type: "kim-loai", shells: [2, 2], color: "#2563EB", tip: "Chu kì 2, nhóm IIA → 2 lớp e, 2e lớp ngoài cùng." },
    { z: 5, n: 6, name: "Boron", symbol: "B", mass: 11, period: 2, group: "IIIA", type: "phi-kim", shells: [2, 3], color: "#0D9488", tip: "Chu kì 2, nhóm IIIA → 2 lớp e, 3e lớp ngoài cùng." },
    { z: 6, n: 6, name: "Carbon", symbol: "C", mass: 12, period: 2, group: "IVA", type: "phi-kim", shells: [2, 4], color: "#0D9488", tip: "6p, 6n, 6e (câu 5 trắc nghiệm!). Cấu tạo nên than, CO₂, CH₄, CaCO₃." },
    { z: 7, n: 7, name: "Nitrogen", symbol: "N", mass: 14, period: 2, group: "VA", type: "phi-kim", shells: [2, 5], color: "#0D9488", tip: "7p, 7n, 7e. Chiếm ~78% không khí (N₂), tạo NH₃." },
    { z: 8, n: 8, name: "Oxygen", symbol: "O", mass: 16, period: 2, group: "VIA", type: "phi-kim", shells: [2, 6], color: "#0D9488", tip: "Chu kì 2, nhóm VIA (Câu 12 đề thi!): 2 lớp e, 6e lớp ngoài cùng, hóa trị II." },
    { z: 9, n: 10, name: "Fluorine", symbol: "F", mass: 19, period: 2, group: "VIIA", type: "phi-kim", shells: [2, 7], color: "#0D9488", tip: "Phi kim hoạt động rất mạnh, 7e lớp ngoài cùng." },
    { z: 10, n: 10, name: "Neon", symbol: "Ne", mass: 20, period: 2, group: "VIIIA", type: "khi-hiem", shells: [2, 8], color: "#D97706", tip: "Khí hiếm chu kì 2: 8e lớp ngoài cùng bền vững." },
    { z: 11, n: 12, name: "Sodium", symbol: "Na", mass: 23, period: 3, group: "IA", type: "kim-loai", shells: [2, 8, 1], color: "#2563EB", tip: "KHHH là Na (Natrium). Có 1e ngoài cùng → dễ nhường 1e cho Cl tạo liên kết ion NaCl." },
    { z: 12, n: 12, name: "Magnesium", symbol: "Mg", mass: 24, period: 3, group: "IIA", type: "kim-loai", shells: [2, 8, 2], color: "#2563EB", tip: "Nhường 2e lớp ngoài cùng cho O tạo ion Mg²⁺ trong MgO (Câu 22 đề thi!)." },
    { z: 13, n: 14, name: "Aluminium", symbol: "Al", mass: 27, period: 3, group: "IIIA", type: "kim-loai", shells: [2, 8, 3], color: "#2563EB", tip: "Ô 13, chu kì 3, nhóm IIIA (Câu 11 đề thi!): 13p, 3 lớp e, 3e lớp ngoài cùng." },
    { z: 14, n: 14, name: "Silicon", symbol: "Si", mass: 28, period: 3, group: "IVA", type: "phi-kim", shells: [2, 8, 4], color: "#0D9488", tip: "Chu kì 3, nhóm IVA, KLNT = 28 amu." },
    { z: 15, n: 16, name: "Phosphorus", symbol: "P", mass: 31, period: 3, group: "VA", type: "phi-kim", shells: [2, 8, 5], color: "#0D9488", tip: "KHHH là P (dễ nhầm với K!), tạo P₂O₅ với hóa trị V." },
    { z: 16, n: 16, name: "Sulfur", symbol: "S", mass: 32, period: 3, group: "VIA", type: "phi-kim", shells: [2, 8, 6], color: "#0D9488", tip: "Lưu huỳnh (S), KLNT = 32, hóa trị VI trong SO₃." },
    { z: 17, n: 18, name: "Chlorine", symbol: "Cl", mass: 35.5, period: 3, group: "VIIA", type: "phi-kim", shells: [2, 8, 7], color: "#0D9488", tip: "KLNT = 35,5 amu (số thập phân duy nhất trong 20 NT!). Nhận 1e tạo Cl⁻." },
    { z: 18, n: 22, name: "Argon", symbol: "Ar", mass: 40, period: 3, group: "VIIIA", type: "khi-hiem", shells: [2, 8, 8], color: "#D97706", tip: "Khí hiếm chu kì 3: 8e lớp ngoài cùng bền vững, KLNT = 40." },
    { z: 19, n: 20, name: "Potassium", symbol: "K", mass: 39, period: 4, group: "IA", type: "kim-loai", shells: [2, 8, 8, 1], color: "#2563EB", tip: "KHHH là K (Kalium — Câu 3 đề thi!). Chu kì 4 (4 lớp e), nhóm IA (1e lớp ngoài cùng), KLNT = 39." },
    { z: 20, n: 20, name: "Calcium", symbol: "Ca", mass: 40, period: 4, group: "IIA", type: "kim-loai", shells: [2, 8, 8, 2], color: "#2563EB", tip: "Chu kì 4, nhóm IIA (2e ngoài cùng), KLNT = 40, hóa trị II trong CaO, Ca(OH)₂, CaCO₃." }
  ],

  // Phần I: Lý thuyết trọng tâm đầy đủ từng chi tiết (Bài 3 - Bài 13)
  theory: [
    {
      topicId: "t1",
      lessons: [
        {
          code: "Bài 3",
          title: "Nguyên tố hóa học",
          points: [
            {
              label: "Khái niệm",
              text: "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại, có cùng <strong>số proton</strong> trong hạt nhân (số proton là số đặc trưng của một nguyên tố hóa học)."
            },
            {
              label: "Kí hiệu hóa học (KHHH)",
              text: "Mỗi nguyên tố hóa học được biểu diễn bằng <strong>1 hoặc 2 chữ cái</strong>: chữ cái đầu viết <strong>in hoa</strong>, chữ cái thứ hai viết <strong>thường</strong> (Ví dụ: H, O, C, Ca, Na, Fe, Cl — không viết na, CL, fe)."
            },
            {
              label: "Bảng 20 nguyên tố cần nhớ",
              text: "Ghi nhớ đủ Tên – KHHH – KLNT từ Z = 1 (Hydrogen, H, 1) đến Z = 20 (Calcium, Ca, 40). Lưu ý cặp dễ nhầm: <strong>K</strong> = Potassium (39), <strong>P</strong> = Phosphorus (31), <strong>Na</strong> = Sodium (23), <strong>Cl</strong> = 35,5."
            }
          ]
        },
        {
          code: "Bài 4",
          title: "Sơ lược bảng tuần hoàn các nguyên tố hóa học",
          points: [
            {
              label: "3 nguyên tắc sắp xếp",
              text: "① Theo chiều tăng dần <strong>điện tích hạt nhân</strong> nguyên tử (số proton); ② Các nguyên tố có cùng <strong>số lớp electron</strong> xếp thành một hàng (<strong>chu kì</strong>); ③ Các nguyên tố có tính chất hóa học tương tự nhau xếp thành một cột (<strong>nhóm</strong>)."
            },
            {
              label: "Cấu tạo bảng tuần hoàn",
              text: "• <strong>Ô nguyên tố</strong>: Cho biết số hiệu nguyên tử, KHHH, tên nguyên tố, KLNT; Số hiệu nguyên tử = số đơn vị điện tích hạt nhân = <strong>số proton = số electron</strong>.<br>• <strong>Chu kì</strong>: Gồm <strong>7 chu kì</strong>; số thứ tự chu kì = <strong>số lớp electron</strong>.<br>• <strong>Nhóm</strong>: Gồm <strong>8 nhóm A</strong> (IA đến VIIIA) và <strong>8 nhóm B</strong>; Với nhóm A, số thứ tự nhóm = <strong>số electron lớp ngoài cùng</strong> (trừ He)."
            },
            {
              label: "Phân loại nguyên tố",
              text: "Phần lớn là <strong>kim loại</strong> (bên trái và phía dưới bảng tuần hoàn), <strong>phi kim</strong> (chủ yếu góc trên bên phải, trừ H) và <strong>khí hiếm</strong> (nhóm VIIIA: He, Ne, Ar,...)."
            }
          ]
        }
      ]
    },
    {
      topicId: "t2",
      lessons: [
        {
          code: "Bài 5",
          title: "Phân tử – Đơn chất – Hợp chất",
          points: [
            {
              label: "Phân tử & KLPT",
              text: "Phân tử là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau và thể hiện đầy đủ <strong>tính chất hóa học</strong> của chất. Khối lượng phân tử (KLPT) bằng tổng khối lượng các nguyên tử có trong phân tử (đơn vị: <strong>amu</strong>)."
            },
            {
              label: "Đơn chất",
              text: "Được tạo nên từ <strong>một nguyên tố hóa học</strong> (ví dụ: kim loại Fe, Cu, Al; phi kim O₂, N₂, H₂, C)."
            },
            {
              label: "Hợp chất",
              text: "Được tạo nên từ <strong>hai nguyên tố hóa học trở lên</strong> (ví dụ: H₂O, CO₂, NaCl, CaCO₃)."
            }
          ]
        },
        {
          code: "Bài 6",
          title: "Giới thiệu về liên kết hóa học",
          points: [
            {
              label: "Liên kết cộng hóa trị",
              text: "Được tạo thành giữa hai nguyên tử bằng <strong>một hay nhiều cặp electron dùng chung</strong> để đạt lớp vỏ electron bền vững của khí hiếm (thường giữa các phi kim với nhau, ví dụ: H₂, Cl₂, O₂, N₂, H₂O, CO₂, NH₃)."
            },
            {
              label: "Liên kết ion",
              text: "Được tạo thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu, hình thành do sự <strong>cho và nhận electron</strong> giữa nguyên tử kim loại điển hình và phi kim điển hình (ví dụ: NaCl, MgO, CaCl₂)."
            },
            {
              label: "Tính chất khác nhau",
              text: "Hợp chất ion thường là chất rắn ở điều kiện thường, khó bay hơi, khó nóng chảy và <strong>dẫn điện khi tan trong nước hoặc nóng chảy</strong>. Hợp chất cộng hóa trị có thể ở thể rắn, lỏng hoặc khí, thường dễ bay hơi, nhiệt độ nóng chảy – sôi thấp và <strong>phần lớn không dẫn điện</strong>."
            }
          ]
        },
        {
          code: "Bài 7",
          title: "Hóa trị và Công thức hóa học",
          points: [
            {
              label: "Quy tắc hóa trị",
              text: "Trong phân tử hợp chất hai nguyên tố A<sub>x</sub><sup>a</sup>B<sub>y</sub><sup>b</sup>, tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia: <strong>x × a = y × b</strong>. (Hóa trị thường dùng: H là I, O là II)."
            },
            {
              label: "Phần trăm khối lượng",
              text: "Trong hợp chất A<sub>x</sub>B<sub>y</sub>: <code>%A = [x × KLNT(A) / KLPT(AₓBᵧ)] × 100%</code>. Tổng phần trăm các nguyên tố luôn bằng <strong>100%</strong>."
            }
          ]
        }
      ]
    },
    {
      topicId: "t3",
      lessons: [
        {
          code: "Bài 8",
          title: "Tốc độ chuyển động",
          points: [
            {
              label: "Ý nghĩa & Công thức",
              text: "Tốc độ cho biết mức độ nhanh hay chậm của chuyển động, xác định bằng quãng đường đi được trong một đơn vị thời gian: <code>v = s / t</code> (suy ra <code>s = v × t</code>, <code>t = s / v</code>)."
            },
            {
              label: "Đơn vị & Quy đổi",
              text: "Đơn vị chuẩn hệ SI: <strong>mét trên giây (m/s)</strong>; thông dụng khác: <strong>kilômét trên giờ (km/h)</strong>.<br>Quy đổi: <code>1 m/s = 3,6 km/h</code> (đổi từ km/h → m/s: <strong>chia cho 3,6</strong>; đổi từ m/s → km/h: <strong>nhân với 3,6</strong>)."
            }
          ]
        },
        {
          code: "Bài 9",
          title: "Đo tốc độ",
          points: [
            {
              label: "Đo trực tiếp trong PTN / thực tế",
              text: "Dùng <strong>thước</strong> đo quãng đường s và <strong>đồng hồ bấm giây</strong> (hoặc <strong>cổng quang điện</strong>) đo thời gian t, rồi tính <code>v = s / t</code>."
            },
            {
              label: "Thiết bị “bắn tốc độ”",
              text: "Hoạt động dựa trên nguyên lí đo thời gian t ô tô/xe máy chạy qua hai vạch mốc cách nhau một khoảng s xác định (hoặc đo sự thay đổi tần số sóng phản xạ) để máy tính nhỏ tự động xác định tốc độ phương tiện (gồm camera ghi hình ảnh + máy tính nhỏ)."
            }
          ]
        },
        {
          code: "Bài 10",
          title: "Đồ thị quãng đường – thời gian (s – t)",
          points: [
            {
              label: "Trục tọa độ",
              text: "Mô tả liên hệ giữa quãng đường đi được <strong>s (trục tung – thẳng đứng)</strong> và thời gian <strong>t (trục hoành – nằm ngang)</strong>."
            },
            {
              label: "Hình dạng đường biểu diễn",
              text: "• Chuyển động thẳng có tốc độ không đổi: <strong>đường thẳng nằm nghiêng (xiên góc) đi qua gốc tọa độ</strong> (độ dốc càng lớn → tốc độ càng lớn).<br>• Khi vật đứng yên (dừng nghỉ): <strong>đoạn thẳng nằm ngang song song với trục thời gian Ot</strong>."
            }
          ]
        },
        {
          code: "Bài 11",
          title: "Ảnh hưởng của tốc độ trong an toàn giao thông",
          points: [
            {
              label: "Mối nguy hiểm",
              text: "Tốc độ càng lớn thì <strong>quãng đường phanh càng dài</strong> và mức độ nguy hiểm khi xảy ra tai nạn càng nghiêm trọng."
            },
            {
              label: "Biện pháp đảm bảo an toàn",
              text: "Tuân thủ nghiêm biển báo tốc độ tối đa cho phép; giữ khoảng cách an toàn tối thiểu với xe phía trước (<strong>quy tắc “3 giây”</strong>); giảm tốc độ khi trời mưa, đường trơn, qua ngã tư, trường học, khu đông dân cư; không phóng nhanh vượt ẩu."
            }
          ]
        }
      ]
    },
    {
      topicId: "t4",
      lessons: [
        {
          code: "Bài 12",
          title: "Sóng âm",
          points: [
            {
              label: "Nguồn âm & Sóng âm",
              text: "Các vật phát ra âm thanh đều <strong>dao động</strong>. Sóng âm là sự lan truyền dao động của nguồn âm trong môi trường (trong không khí nhờ sự <strong>nén và dãn xen kẽ</strong> của các lớp không khí)."
            },
            {
              label: "Môi trường truyền âm (Chuẩn xác)",
              text: "Sóng âm truyền được trong các môi trường <strong>chất rắn, chất lỏng, chất khí</strong> và <strong>KHÔNG truyền được trong chân không</strong>.<br>Thứ tự tốc độ tăng dần đúng khoa học: <code>v<sub>khí</sub> &lt; v<sub>lỏng</sub> &lt; v<sub>rắn</sub></code>.<br><em>(Lưu ý: Tài liệu PDF trang 2 có lỗi gõ nhầm dấu ở dòng tóm tắt, các câu trắc nghiệm trang 5–6 đều dùng thứ tự đúng v<sub>khí</sub> &lt; v<sub>lỏng</sub> &lt; v<sub>rắn</sub>.)</em>"
            }
          ]
        },
        {
          code: "Bài 13",
          title: "Độ to và Độ cao của âm",
          points: [
            {
              label: "Độ to của âm",
              text: "Phụ thuộc vào <strong>biên độ dao động</strong> của nguồn âm (biên độ càng lớn → âm càng to; biên độ càng nhỏ → âm càng nhỏ). Đơn vị đo độ to thường dùng là <strong>decibel (dB)</strong>."
            },
            {
              label: "Độ cao của âm",
              text: "Phụ thuộc vào <strong>tần số dao động</strong> (số dao động vật thực hiện được trong <strong>1 giây</strong>: <code>f = N / t</code>, đơn vị <strong>Hertz – Hz</strong>). Tần số càng lớn → âm càng cao (bổng); tần số càng nhỏ → âm càng thấp (trầm). Tai người nghe được từ <strong>20 Hz đến 20 000 Hz</strong>."
            }
          ]
        }
      ]
    }
  ],

  // Mẹo nhớ siêu tốc (Cấp độ 1 - dễ thuộc nhất)
  cheatSheets: [
    {
      title: "1. Công thức Thần tốc (Thuộc trong 30 giây)",
      color: "#D97706",
      items: [
        "<strong>Tốc độ:</strong> <code>v = s / t</code> → Muốn tìm s: <code>s = v × t</code>; Muốn tìm t: <code>t = s / v</code>",
        "<strong>Đổi đơn vị:</strong> <code>km/h → m/s</code> (chia <strong>3,6</strong>) | <code>m/s → km/h</code> (nhân <strong>3,6</strong>). Nhớ mốc vàng: <code>36 km/h = 10 m/s</code>!",
        "<strong>Tần số:</strong> <code>f = N / t</code> (tính bằng <strong>giây</strong>! Nếu đề cho <em>1 phút</em> phải đổi thành <strong>60 giây</strong>)",
        "<strong>Quy tắc hóa trị:</strong> <code>x × a = y × b</code> (chỉ số × hóa trị = chỉ số × hóa trị)",
        "<strong>% Khối lượng:</strong> <code>%A = [x × KLNT(A) / KLPT] × 100%</code>"
      ]
    },
    {
      title: "2. Cặp chữ cái & Số liệu hay bẫy nhất đề thi",
      color: "#2563EB",
      items: [
        "<strong>K</strong> là <strong>Potassium</strong> (39), <strong>P</strong> là <strong>Phosphorus</strong> (31), <strong>Ca</strong> là <strong>Calcium</strong> (40) — Đừng nhầm K với Ca hay P!",
        "<strong>Cl</strong> (Chlorine) có KLNT = <strong>35,5</strong> (số lẻ thập phân duy nhất trong 20 nguyên tố đầu).",
        "<strong>Ô nguyên tố:</strong> Số hiệu NT = <strong>số p = số e</strong> | <strong>Chu kì</strong> = số lớp e | <strong>Nhóm A</strong> = số e lớp ngoài cùng (trừ He).",
        "<strong>Đồ thị s – t:</strong> Trục <strong>T</strong>ung (thẳng đứng) = Quãng đường <strong>s</strong>; Trục <strong>H</strong>oành (nằm ngang) = Thời gian <strong>t</strong>. Đứng yên = <strong>đoạn nằm ngang // Ot</strong>."
      ]
    },
    {
      title: "3. Phân biệt Âm thanh & Liên kết hóa học trong 1 nốt nhạc",
      color: "#E11D48",
      items: [
        "<strong>Độ TO ↔ BIÊN ĐỘ (dB)</strong> (gảy mạnh → biên độ lớn → âm to, <em>không đổi độ cao</em>).",
        "<strong>Độ CAO ↔ TẦN SỐ (Hz)</strong> (đỉnh sóng dày / dao động nhanh → tần số lớn → âm bổng). Tai người nghe: <strong>20 Hz – 20 000 Hz</strong>.",
        "<strong>Truyền âm:</strong> <strong>Khí &lt; Lỏng &lt; Rắn</strong> (chân không = <strong>0</strong>, không truyền được!).",
        "<strong>Liên kết Cộng hóa trị:</strong> <em>Phi kim + Phi kim</em> dùng chung e (H₂O, CO₂, NH₃). <strong>Liên kết Ion:</strong> <em>Kim loại + Phi kim</em> cho-nhận e (NaCl, MgO, CaCl₂)."
      ]
    },
    {
      title: "4. Câu vè thuộc lòng 20 Nguyên tố (Z = 1 → 20) trong 1 phút",
      color: "#0D9488",
      items: [
        "<strong>1 → 10:</strong> <strong>H</strong>oàng (H) <strong>H</strong>ôn (He) <strong>L</strong>ặng (Li) <strong>B</strong>ẽ (Be) <strong>B</strong>àng (B) · <strong>C</strong>hờ (C) <strong>N</strong>ắng (N) <strong>Ở</strong> (O) <strong>P</strong>hương (F - Fluorine) <strong>N</strong>am (Ne).",
        "<strong>11 → 20:</strong> <strong>N</strong>àng (Na) <strong>M</strong>ay (Mg) <strong>Á</strong>o (Al) <strong>S</strong>áng (Si) <strong>P</strong>hố (P) · <strong>S</strong>ương (S) <strong>C</strong>ó (Cl) <strong>A</strong>nh (Ar) <strong>K</strong>iên (K) <strong>C</strong>hờ (Ca).",
        "<strong>Mẹo nhớ KLNT:</strong> H=1, He=4, C=12, N=14, O=16, Na=23, Mg=24, Al=27, P=31, S=32, <strong>Cl=35,5</strong>, <strong>K=39</strong>, Ca=40.",
        "<strong>Mẹo nhớ Hóa trị hay gặp:</strong> H (I), O (II), K &amp; Na &amp; Cl &amp; OH &amp; NO₃ (I), Ca &amp; Mg &amp; Cu &amp; SO₄ &amp; CO₃ (II), Al &amp; Fe (III), P (V), S (VI)."
      ]
    }
  ],

  // Flashcards (Cấp độ 1 - ghi nhớ khái niệm, công thức & 20 nguyên tố)
  flashcards: [
    { id: "fc1", topic: "t1", tag: "Khái niệm", front: "Nguyên tố hóa học là gì?", back: "Là tập hợp những nguyên tử cùng loại, có cùng <strong>số proton</strong> trong hạt nhân (số p là số đặc trưng)." },
    { id: "fc2", topic: "t1", tag: "Quy tắc", front: "Quy tắc viết Kí hiệu hóa học?", back: "Viết bằng 1 hoặc 2 chữ cái: <strong>chữ đầu in HOA</strong>, <strong>chữ thứ hai viết thường</strong> (VD: Na, Cl, Ca, Fe)." },
    { id: "fc3", topic: "t1", tag: "Bảng tuần hoàn", front: "Số hiệu nguyên tử cho biết những gì?", back: "Số hiệu nguyên tử = <strong>Số đơn vị điện tích hạt nhân</strong> = <strong>Số proton</strong> = <strong>Số electron</strong>." },
    { id: "fc4", topic: "t1", tag: "Bảng tuần hoàn", front: "Ý nghĩa số thứ tự Chu kì và Nhóm A?", back: "• <strong>Số thứ tự chu kì</strong> = Số lớp electron (có 7 chu kì).<br>• <strong>Số thứ tự nhóm A</strong> = Số electron lớp ngoài cùng (trừ He)." },
    { id: "fc5", topic: "t2", tag: "Phân loại chất", front: "Phân biệt Đơn chất và Hợp chất?", back: "• <strong>Đơn chất</strong>: Tạo từ <strong>1</strong> nguyên tố (O₂, Fe, Al...).<br>• <strong>Hợp chất</strong>: Tạo từ <strong>2 nguyên tố trở lên</strong> (H₂O, NaCl, CO₂...)." },
    { id: "fc6", topic: "t2", tag: "Liên kết", front: "Phân biệt Liên kết cộng hóa trị & Liên kết ion?", back: "• <strong>Cộng hóa trị</strong>: Dùng chung cặp electron (thường giữa các phi kim: H₂O, CO₂).<br>• <strong>Ion</strong>: Lực hút tĩnh điện giữa ion trái dấu do cho–nhận e (kim loại + phi kim: NaCl, MgO)." },
    { id: "fc7", topic: "t2", tag: "Tính chất", front: "Tính chất đặc trưng của Hợp chất ion vs Cộng hóa trị?", back: "• <strong>Ion</strong>: Rắn, khó nóng chảy, <strong>dẫn điện khi tan trong nước / nóng chảy</strong>.<br>• <strong>Cộng hóa trị</strong>: Rắn/lỏng/khí, dễ bay hơi, phần lớn <strong>không dẫn điện</strong>." },
    { id: "fc8", topic: "t2", tag: "Công thức", front: "Quy tắc hóa trị & Công thức tính % khối lượng?", back: "• Hợp chất A<sub>x</sub><sup>a</sup>B<sub>y</sub><sup>b</sup>: <strong>x × a = y × b</strong><br>• <strong>%A = [x × KLNT(A) / KLPT(AₓBᵧ)] × 100%</strong>" },
    { id: "fc9", topic: "t3", tag: "Công thức", front: "Công thức tốc độ & Cách đổi đơn vị m/s ↔ km/h?", back: "• <strong>v = s / t</strong> | <strong>1 m/s = 3,6 km/h</strong><br>• Đổi km/h → m/s: <strong>chia 3,6</strong><br>• Đổi m/s → km/h: <strong>nhân 3,6</strong>" },
    { id: "fc10", topic: "t3", tag: "Đồ thị s-t", front: "Ý nghĩa các trục và dạng đường trên đồ thị s – t?", back: "• Trục tung (thẳng đứng): <strong>Quãng đường s</strong>; Trục hoành (nằm ngang): <strong>Thời gian t</strong>.<br>• Đường xiên qua gốc: Chuyển động thẳng tốc độ không đổi.<br>• Đoạn nằm ngang // Ot: <strong>Vật đứng yên</strong>." },
    { id: "fc11", topic: "t3", tag: "An toàn GT", front: "Vì sao chạy quá tốc độ dễ gây tai nạn nghiêm trọng?", back: "Tốc độ càng lớn → <strong>quãng đường phanh càng dài</strong> và người lái khó xử lí kịp các tình huống bất ngờ." },
    { id: "fc12", topic: "t4", tag: "Sóng âm", front: "Sóng âm truyền được trong môi trường nào? Thứ tự vận tốc?", back: "Truyền trong <strong>rắn, lỏng, khí</strong>; <strong>KHÔNG</strong> truyền trong chân không.<br>Vận tốc tăng dần: <strong>v<sub>khí</sub> &lt; v<sub>lỏng</sub> &lt; v<sub>rắn</sub></strong>." },
    { id: "fc13", topic: "t4", tag: "Độ to", front: "Độ to của âm phụ thuộc yếu tố nào? Đơn vị đo?", back: "Phụ thuộc vào <strong>biên độ dao động</strong> (biên độ lớn → âm to). Đơn vị đo độ to: <strong>decibel (dB)</strong>." },
    { id: "fc14", topic: "t4", tag: "Độ cao", front: "Độ cao của âm phụ thuộc yếu tố nào? Ngưỡng nghe của tai người?", back: "Phụ thuộc vào <strong>tần số dao động</strong>: <strong>f = N / t</strong> (đơn vị <strong>Hz</strong>, tính trong 1 giây). Tần số lớn → âm bổng. Tai người nghe từ <strong>20 Hz – 20 000 Hz</strong>." },
    { id: "fc_el_1", topic: "t1", tag: "Nguyên tố Z=1", front: "Hydrogen — KHHH và KLNT?", back: "<strong>H</strong> — KLNT = <strong>1 amu</strong> (Z = 1, 1 lớp e)" },
    { id: "fc_el_2", topic: "t1", tag: "Nguyên tố Z=2", front: "Helium — KHHH và KLNT?", back: "<strong>He</strong> — KLNT = <strong>4 amu</strong> (Z = 2, Khí hiếm)" },
    { id: "fc_el_3", topic: "t1", tag: "Nguyên tố Z=3", front: "Lithium — KHHH và KLNT?", back: "<strong>Li</strong> — KLNT = <strong>7 amu</strong> (Z = 3, 2 lớp e)" },
    { id: "fc_el_4", topic: "t1", tag: "Nguyên tố Z=4", front: "Beryllium — KHHH và KLNT?", back: "<strong>Be</strong> — KLNT = <strong>9 amu</strong> (Z = 4)" },
    { id: "fc_el_5", topic: "t1", tag: "Nguyên tố Z=5", front: "Boron — KHHH và KLNT?", back: "<strong>B</strong> — KLNT = <strong>11 amu</strong> (Z = 5)" },
    { id: "fc_el_6", topic: "t1", tag: "Nguyên tố Z=6", front: "Carbon — KHHH và KLNT?", back: "<strong>C</strong> — KLNT = <strong>12 amu</strong> (Z = 6, 2 lớp e, 4e ngoài cùng)" },
    { id: "fc_el_7", topic: "t1", tag: "Nguyên tố Z=7", front: "Nitrogen — KHHH và KLNT?", back: "<strong>N</strong> — KLNT = <strong>14 amu</strong> (Z = 7)" },
    { id: "fc_el_8", topic: "t1", tag: "Nguyên tố Z=8", front: "Oxygen — KHHH và KLNT?", back: "<strong>O</strong> — KLNT = <strong>16 amu</strong> (Z = 8, chu kì 2, nhóm VIA)" },
    { id: "fc_el_9", topic: "t1", tag: "Nguyên tố Z=9", front: "Fluorine — KHHH và KLNT?", back: "<strong>F</strong> — KLNT = <strong>19 amu</strong> (Z = 9)" },
    { id: "fc_el_10", topic: "t1", tag: "Nguyên tố Z=10", front: "Neon — KHHH và KLNT?", back: "<strong>Ne</strong> — KLNT = <strong>20 amu</strong> (Z = 10, Khí hiếm)" },
    { id: "fc_el_11", topic: "t1", tag: "Nguyên tố Z=11", front: "Sodium — KHHH và KLNT?", back: "<strong>Na</strong> — KLNT = <strong>23 amu</strong> (Z = 11)" },
    { id: "fc_el_12", topic: "t1", tag: "Nguyên tố Z=12", front: "Magnesium — KHHH và KLNT?", back: "<strong>Mg</strong> — KLNT = <strong>24 amu</strong> (Z = 12, hóa trị II)" },
    { id: "fc_el_13", topic: "t1", tag: "Nguyên tố Z=13", front: "Aluminium — KHHH và KLNT?", back: "<strong>Al</strong> — KLNT = <strong>27 amu</strong> (Z = 13, chu kì 3, nhóm IIIA)" },
    { id: "fc_el_14", topic: "t1", tag: "Nguyên tố Z=14", front: "Silicon — KHHH và KLNT?", back: "<strong>Si</strong> — KLNT = <strong>28 amu</strong> (Z = 14)" },
    { id: "fc_el_15", topic: "t1", tag: "Nguyên tố Z=15", front: "Phosphorus — KHHH và KLNT?", back: "<strong>P</strong> — KLNT = <strong>31 amu</strong> (Z = 15)" },
    { id: "fc_el_16", topic: "t1", tag: "Nguyên tố Z=16", front: "Sulfur — KHHH và KLNT?", back: "<strong>S</strong> — KLNT = <strong>32 amu</strong> (Z = 16)" },
    { id: "fc_el_17", topic: "t1", tag: "Nguyên tố Z=17", front: "Chlorine — KHHH và KLNT?", back: "<strong>Cl</strong> — KLNT = <strong>35,5 amu</strong> (Z = 17)" },
    { id: "fc_el_18", topic: "t1", tag: "Nguyên tố Z=18", front: "Argon — KHHH và KLNT?", back: "<strong>Ar</strong> — KLNT = <strong>40 amu</strong> (Z = 18, Khí hiếm)" },
    { id: "fc_el_19", topic: "t1", tag: "Nguyên tố Z=19", front: "Potassium — KHHH và KLNT?", back: "<strong>K</strong> — KLNT = <strong>39 amu</strong> (Z = 19, 4 lớp e, 1e ngoài cùng)" },
    { id: "fc_el_20", topic: "t1", tag: "Nguyên tố Z=20", front: "Calcium — KHHH và KLNT?", back: "<strong>Ca</strong> — KLNT = <strong>40 amu</strong> (Z = 20, hóa trị II)" }
  ],

  // Cấp độ 2: Điền khuyết (Active Recall)
  fillBlanks: [
    {
      id: "fb1",
      topic: "t1",
      prompt: "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại, có cùng số [___] trong hạt nhân.",
      answers: ["proton", "p"],
      hint: "Hạt mang điện dương trong hạt nhân.",
      explain: "Số proton là số đặc trưng của một nguyên tố hóa học."
    },
    {
      id: "fb2",
      topic: "t1",
      prompt: "Trong bảng tuần hoàn, nguyên tố có kí hiệu hóa học là K tên là [___] (KLNT = 39).",
      answers: ["potassium", "kali"],
      hint: "Tên tiếng Anh bắt đầu bằng chữ P...",
      explain: "Z=19: Potassium (KHHH: K, KLNT = 39)."
    },
    {
      id: "fb3",
      topic: "t1",
      prompt: "Nguyên tố Al ở ô số 13, chu kì 3, nhóm IIIA có 13 proton, [___] lớp electron và 3 electron lớp ngoài cùng.",
      answers: ["3", "ba"],
      hint: "Số thứ tự chu kì = số lớp electron.",
      explain: "Chu kì 3 nên Al có 3 lớp electron."
    },
    {
      id: "fb4",
      topic: "t2",
      prompt: "Liên kết cộng hóa trị được hình thành bằng một hay nhiều cặp [___] dùng chung.",
      answers: ["electron", "e"],
      hint: "Hạt mang điện tích âm ở lớp vỏ nguyên tử.",
      explain: "Hai nguyên tử phi kim góp chung electron để đạt lớp vỏ bền vững."
    },
    {
      id: "fb5",
      topic: "t2",
      prompt: "Theo quy tắc hóa trị với hợp chất AₓᵃBᵧᵇ, biểu thức đúng là x × a = [___].",
      answers: ["y × b", "y*b", "y.b", "yb"],
      hint: "Tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia.",
      explain: "Quy tắc hóa trị: x × a = y × b."
    },
    {
      id: "fb6",
      topic: "t2",
      prompt: "Trong Fe₂O₃, biết O có hóa trị II thì hóa trị của Fe là [___] (viết số La Mã).",
      answers: ["iii", "3"],
      hint: "2 × a = 3 × II = 6.",
      explain: "a = 6 / 2 = III. Fe có hóa trị III trong iron(III) oxide."
    },
    {
      id: "fb7",
      topic: "t3",
      prompt: "Quy đổi đơn vị tốc độ: 36 km/h = [___] m/s.",
      answers: ["10"],
      hint: "Đổi từ km/h sang m/s ta chia cho 3,6.",
      explain: "36 : 3,6 = 10 m/s."
    },
    {
      id: "fb8",
      topic: "t3",
      prompt: "Trên đồ thị quãng đường – thời gian, trục tung (thẳng đứng) biểu diễn [___], trục hoành biểu diễn thời gian.",
      answers: ["quãng đường", "s", "quãng đường s"],
      hint: "Đồ thị có tên là s – t.",
      explain: "Trục tung là quãng đường (s), trục hoành là thời gian (t)."
    },
    {
      id: "fb9",
      topic: "t3",
      prompt: "Khi vật đứng yên trên đồ thị s – t, đường biểu diễn là đoạn thẳng [___] song song với trục thời gian.",
      answers: ["nằm ngang", "ngang"],
      hint: "Quãng đường s không thay đổi khi thời gian t tăng.",
      explain: "Đoạn thẳng nằm ngang song song trục Ot chứng tỏ vật không di chuyển."
    },
    {
      id: "fb10",
      topic: "t4",
      prompt: "Sóng âm không thể truyền được trong môi trường [___].",
      answers: ["chân không"],
      hint: "Môi trường không có hạt vật chất nào (như ngoài vũ trụ).",
      explain: "Sóng âm cần môi trường vật chất (rắn, lỏng, khí) để lan truyền dao động."
    },
    {
      id: "fb11",
      topic: "t4",
      prompt: "Độ to của âm phụ thuộc vào [___] dao động của nguồn âm (đơn vị dB).",
      answers: ["biên độ"],
      hint: "Độ lệch lớn nhất của vật dao động so với vị trí cân bằng.",
      explain: "Biên độ càng lớn thì âm càng to; tần số mới quyết định độ cao."
    },
    {
      id: "fb12",
      topic: "t4",
      prompt: "Một con ong vỗ cánh 3300 lần trong 10 giây có tần số dao động là [___] Hz.",
      answers: ["330"],
      hint: "f = N / t.",
      explain: "f = 3300 / 10 = 330 Hz."
    }
  ],

  matchSets: [
    {
      id: "ms_elements_1",
      title: "Bộ 1: 10 Nguyên tố đầu tiên (Tên ↔ KHHH)",
      pairs: [
        ["Hydrogen", "H (1)"],
        ["Helium", "He (4)"],
        ["Lithium", "Li (7)"],
        ["Carbon", "C (12)"],
        ["Nitrogen", "N (14)"],
        ["Oxygen", "O (16)"],
        ["Fluorine", "F (19)"],
        ["Neon", "Ne (20)"]
      ]
    },
    {
      id: "ms_elements_2",
      title: "Bộ 2: Nguyên tố 11–20 hay thi (Tên ↔ KHHH & KLNT)",
      pairs: [
        ["Sodium", "Na (23)"],
        ["Magnesium", "Mg (24)"],
        ["Aluminium", "Al (27)"],
        ["Silicon", "Si (28)"],
        ["Phosphorus", "P (31)"],
        ["Sulfur", "S (32)"],
        ["Chlorine", "Cl (35,5)"],
        ["Potassium", "K (39)"]
      ]
    },
    {
      id: "ms_formulas",
      title: "Bộ 3: Công thức & Đại lượng trọng tâm",
      pairs: [
        ["Độ to của âm", "Biên độ dao động (dB)"],
        ["Độ cao của âm", "Tần số dao động (Hz)"],
        ["1 m/s", "3,6 km/h"],
        ["Vật đứng yên (đồ thị s–t)", "Đoạn nằm ngang // Ot"],
        ["Liên kết trong NaCl", "Liên kết ion"],
        ["Liên kết trong H₂O, CO₂", "Liên kết cộng hóa trị"],
        ["Quy tắc hóa trị", "x × a = y × b"],
        ["Tốc độ truyền âm", "v khí < v lỏng < v rắn"]
      ]
    },
    {
      id: "ms_periodic_sound",
      title: "Bộ 4: Bảng tuần hoàn & Âm thanh nâng cao",
      pairs: [
        ["Potassium (K, Z=19)", "Chu kì 4, nhóm IA (4 lớp, 1e ngoài)"],
        ["Aluminium (Al, Z=13)", "Chu kì 3, nhóm IIIA (3 lớp, 3e ngoài)"],
        ["Oxygen (O, Z=8)", "Chu kì 2, nhóm VIA (2 lớp, 6e ngoài)"],
        ["Ngưỡng tai người nghe", "20 Hz – 20 000 Hz"],
        ["Tần số 15 Hz (< 20 Hz)", "Hạ âm (tai không nghe được)"],
        ["Đồ thị sóng dày đỉnh hơn", "Tần số lớn → Âm bổng hơn"],
        ["Vặn dây đàn căng hơn", "Dao động nhanh → Âm cao hơn"],
        ["Gảy dây đàn mạnh hơn", "Biên độ lớn → Âm to hơn"]
      ]
    }
  ],

  // Phần II: Trắc nghiệm nhiều lựa chọn (40 câu chính xác 100% theo PDF)
  mcqs: [
    {
      id: 1, topic: "t1",
      question: "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại, có cùng",
      options: ["số neutron trong hạt nhân.", "số proton trong hạt nhân.", "số lớp electron.", "khối lượng nguyên tử."],
      answer: 1,
      explain: "Theo định nghĩa Bài 3: Nguyên tố hóa học là tập hợp những nguyên tử cùng loại, có cùng số proton trong hạt nhân (số proton là số đặc trưng của một nguyên tố)."
    },
    {
      id: 2, topic: "t1",
      question: "Kí hiệu hóa học nào sau đây viết đúng?",
      options: ["na", "CL", "Ca", "fe"],
      answer: 2,
      explain: "Quy tắc viết KHHH: chữ cái đầu viết in hoa, chữ cái thứ hai viết thường. Chỉ có 'Ca' (Calcium) viết đúng; na phải là Na, CL phải là Cl, fe phải là Fe."
    },
    {
      id: 3, topic: "t1",
      question: "Tên gọi của nguyên tố có kí hiệu hóa học là K (trong 20 nguyên tố đầu tiên) là",
      options: ["Calcium.", "Potassium.", "Phosphorus.", "Krypton."],
      answer: 1,
      explain: "Trong bảng 20 nguyên tố đầu tiên, Z = 19 có tên gọi là Potassium, kí hiệu hóa học là K (từ tên Latin Kalium), KLNT = 39."
    },
    {
      id: 4, topic: "t1",
      question: "Nguyên tử X có 8 proton, 8 neutron và 8 electron. Nguyên tử Y có 8 proton, 9 neutron và 8 electron. Phát biểu nào sau đây đúng?",
      options: [
        "X và Y thuộc hai ng.tố hóa học khác nhau.",
        "X và Y thuộc cùng một ng.tố hóa học (Oxygen).",
        "X và Y có khối lượng nguyên tử bằng nhau.",
        "Y không phải là nguyên tử trung hòa về điện."
      ],
      answer: 1,
      explain: "Cả X và Y đều có cùng số proton = 8 (dù số neutron khác nhau: 8 và 9) nên chúng thuộc cùng một nguyên tố hóa học là Oxygen (Z = 8)."
    },
    {
      id: 5, topic: "t1",
      question: "Cho các nguyên tử có số hạt như sau: (1) 6p, 6n, 6e; (2) 7p, 7n, 7e; (3) 6p, 7n, 6e; (4) 8p, 8n, 8e. Các nguyên tử thuộc cùng một nguyên tố hóa học là:",
      options: ["(1) và (2).", "(1) và (3).", "(2) và (4).", "(3) và (4)."],
      answer: 1,
      explain: "Nguyên tử (1) và (3) đều có 6 proton trong hạt nhân nên thuộc cùng một nguyên tố hóa học (Carbon, Z = 6)."
    },
    {
      id: 6, topic: "t1",
      question: "Trong bảng tuần hoàn các nguyên tố hóa học, các nguyên tố được sắp xếp theo chiều tăng dần của",
      options: ["khối lượng nguyên tử.", "số neutron trong hạt nhân.", "điện tích hạt nhân nguyên tử.", "số lớp electron."],
      answer: 2,
      explain: "Nguyên tắc sắp xếp bảng tuần hoàn: các nguyên tố được sắp xếp theo chiều tăng dần của điện tích hạt nhân nguyên tử (tức số proton)."
    },
    {
      id: 7, topic: "t1",
      question: "Các nguyên tố trong cùng một hàng ngang (chu kì) có cùng",
      options: ["số electron ở lớp ngoài cùng.", "số lớp electron trong nguyên tử.", "tính chất hóa học tương tự nhau.", "số proton trong hạt nhân."],
      answer: 1,
      explain: "Các nguyên tố có cùng số lớp electron được xếp thành một hàng ngang gọi là chu kì (số thứ tự chu kì = số lớp electron)."
    },
    {
      id: 8, topic: "t1",
      question: "Các nguyên tố trong cùng một cột dọc (nhóm A) có tính chất hóa học tương tự nhau vì nguyên tử của chúng có cùng",
      options: ["số lớp electron.", "số neutron.", "số electron ở lớp ngoài cùng (trừ He).", "khối lượng nguyên tử."],
      answer: 2,
      explain: "Các nguyên tố trong cùng nhóm A có tính chất hóa học tương tự nhau do có cùng số electron ở lớp ngoài cùng (trừ trường hợp đặc biệt He ở nhóm VIIIA có 2e ngoài cùng)."
    },
    {
      id: 9, topic: "t1",
      question: "Bảng tuần hoàn hiện nay gồm có bao nhiêu chu kì?",
      options: ["6 chu kì.", "7 chu kì.", "8 chu kì.", "18 chu kì."],
      answer: 1,
      explain: "Bảng tuần hoàn các nguyên tố hóa học hiện nay gồm 7 chu kì (từ chu kì 1 đến chu kì 7)."
    },
    {
      id: 10, topic: "t1",
      question: "Quan sát một ô nguyên tố trong bảng tuần hoàn, con số ghi ở góc trên bên trái (số hiệu nguyên tử) cho biết thông tin gì?",
      options: [
        "Khối lượng nguyên tử và số neutron.",
        "Số đơn vị điện tích hạt nhân, số proton và số electron của nguyên tử.",
        "Số thứ tự chu kì của nguyên tố.",
        "Số thứ tự nhóm của nguyên tố."
      ],
      answer: 1,
      explain: "Trong ô nguyên tố: Số hiệu nguyên tử = số đơn vị điện tích hạt nhân = số proton = số electron."
    },
    {
      id: 11, topic: "t1",
      question: "Nguyên tố Aluminium (Al) ở ô số 13, chu kì 3, nhóm IIIA. Cấu tạo nguyên tử Al có đặc điểm nào sau đây?",
      options: [
        "Có 3 proton, 13 lớp electron.",
        "Có 13 proton, 3 lớp electron và 3 electron lớp ngoài cùng.",
        "Có 13 neutron, 3 electron lớp ngoài cùng.",
        "Có 3 proton, 3 lớp electron và 13 electron."
      ],
      answer: 1,
      explain: "Ô số 13 → 13 proton; Chu kì 3 → 3 lớp electron; Nhóm IIIA → 3 electron ở lớp ngoài cùng."
    },
    {
      id: 12, topic: "t1",
      question: "Nguyên tố X nằm ở chu kì 2, nhóm VIA của bảng tuần hoàn. Nguyên tử X có bao nhiêu lớp electron và bao nhiêu electron ở lớp ngoài cùng?",
      options: [
        "6 lớp electron, 2 electron lớp ngoài cùng.",
        "2 lớp electron, 6 electron lớp ngoài cùng.",
        "2 lớp electron, 8 electron lớp ngoài cùng.",
        "6 lớp electron, 6 electron lớp ngoài cùng."
      ],
      answer: 1,
      explain: "Chu kì 2 → có 2 lớp electron; Nhóm VIA → có 6 electron ở lớp ngoài cùng (đây chính là nguyên tố Oxygen, Z = 8)."
    },
    {
      id: 13, topic: "t2",
      question: "Phân tử là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau và thể hiện đầy đủ",
      options: ["tính chất vật lí của chất.", "tính chất hóa học của chất.", "trạng thái tồn tại của chất.", "màu sắc của chất."],
      answer: 1,
      explain: "Phân tử là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau và thể hiện đầy đủ tính chất hóa học của chất."
    },
    {
      id: 14, topic: "t2",
      question: "Đơn chất là những chất được tạo nên từ bao nhiêu nguyên tố hóa học?",
      options: ["1 nguyên tố hóa học.", "2 nguyên tố hóa học.", "3 nguyên tố hóa học.", "Từ 2 nguyên tố hóa học trở lên."],
      answer: 0,
      explain: "Đơn chất là chất được tạo nên từ 1 nguyên tố hóa học (VD: Fe, Cu, O₂, N₂)."
    },
    {
      id: 15, topic: "t2",
      question: "Hợp chất là những chất được tạo nên từ",
      options: ["một loại nguyên tử duy nhất.", "hai nguyên tố hóa học trở lên.", "các phân tử khí hiếm.", "các nguyên tố kim loại."],
      answer: 1,
      explain: "Hợp chất là chất được tạo nên từ hai nguyên tố hóa học trở lên (VD: H₂O, CO₂, NaCl, CaCO₃)."
    },
    {
      id: 16, topic: "t2",
      question: "Dãy chất nào sau đây chỉ gồm các đơn chất?",
      options: ["O₂, Fe, Cl₂, Al.", "H₂O, NaCl, CO₂, CaO.", "N₂, H₂, NH₃, Cu.", "O₃, Mg, HCl, Zn."],
      answer: 0,
      explain: "A chỉ gồm các chất tạo từ 1 nguyên tố (O, Fe, Cl, Al). B gồm toàn hợp chất; C có NH₃ là hợp chất; D có HCl là hợp chất."
    },
    {
      id: 17, topic: "t2",
      question: "Dãy chất nào sau đây chỉ gồm các hợp chất?",
      options: ["Cu, S, P, Na.", "CH₄, H₂SO₄, CaCO₃, H₂O.", "O₂, CO₂, SO₂, NO₂.", "Fe, FeO, Fe₂O₃, Fe₃O₄."],
      answer: 1,
      explain: "B gồm CH₄ (C, H), H₂SO₄ (H, S, O), CaCO₃ (Ca, C, O), H₂O (H, O) đều tạo từ 2 nguyên tố trở lên. A toàn đơn chất; C có O₂ là đơn chất; D có Fe là đơn chất."
    },
    {
      id: 18, topic: "t2",
      question: "Liên kết cộng hóa trị được hình thành giữa hai nguyên tử bằng",
      options: [
        "lực hút tĩnh điện giữa các ion mang điện tích trái dấu.",
        "một hay nhiều cặp electron dùng chung.",
        "sự nhường hẳn electron từ nguyên tử này sang nguyên tử kia.",
        "sự kết hợp của các hạt nhân nguyên tử."
      ],
      answer: 1,
      explain: "Liên kết cộng hóa trị được tạo thành giữa hai nguyên tử bằng một hay nhiều cặp electron dùng chung để đạt lớp vỏ bền vững."
    },
    {
      id: 19, topic: "t2",
      question: "Trong phân tử nước (H₂O), nguyên tử Oxygen liên kết với hai nguyên tử Hydrogen bằng loại liên kết nào?",
      options: ["Liên kết ion.", "Liên kết cộng hóa trị.", "Liên kết kim loại.", "Liên kết hydrogen."],
      answer: 1,
      explain: "Hydrogen và Oxygen đều là phi kim nên chúng dùng chung cặp electron tạo liên kết cộng hóa trị."
    },
    {
      id: 20, topic: "t2",
      question: "Phân tử nào sau đây có liên kết cộng hóa trị?",
      options: ["NaCl.", "MgO.", "CO₂.", "CaCl₂."],
      answer: 2,
      explain: "CO₂ tạo thành từ hai phi kim (C và O) bằng các cặp electron dùng chung nên là liên kết cộng hóa trị. NaCl, MgO, CaCl₂ là hợp chất ion."
    },
    {
      id: 21, topic: "t2",
      question: "Liên kết ion trong phân tử sodium chloride (NaCl) được hình thành do",
      options: [
        "nguyên tử Na và nguyên tử Cl dùng chung 1 cặp electron.",
        "nguyên tử Na nhường 1 electron cho nguyên tử Cl, tạo thành ion Na⁺ và Cl⁻ hút nhau.",
        "nguyên tử Cl nhường 1 electron cho nguyên tử Na, tạo thành ion Na⁻ và Cl⁺.",
        "nguyên tử Na nhận thêm 7 electron từ nguyên tử Cl."
      ],
      answer: 1,
      explain: "Na (nhóm IA, 1e lớp ngoài cùng) nhường 1e tạo ion Na⁺; Cl (nhóm VIIA, 7e lớp ngoài cùng) nhận 1e tạo ion Cl⁻. Hai ion trái dấu hút nhau bằng lực hút tĩnh điện."
    },
    {
      id: 22, topic: "t2",
      question: "Khi hình thành phân tử magnesium oxide (MgO), nguyên tử Magnesium (Mg) đã",
      options: [
        "nhường 2 electron cho nguyên tử Oxygen tạo thành ion Mg²⁺.",
        "nhận 2 electron từ nguyên tử Oxygen tạo thành ion Mg²⁻.",
        "dùng chung 2 cặp electron với nguyên tử Oxygen.",
        "nhường 1 electron cho nguyên tử Oxygen."
      ],
      answer: 0,
      explain: "Mg thuộc nhóm IIA có 2e lớp ngoài cùng nên nhường 2e cho Oxygen để tạo thành ion dương Mg²⁺ (còn O nhận 2e thành O²⁻)."
    },
    {
      id: 23, topic: "t2",
      question: "Theo quy tắc hóa trị, trong hợp chất hai nguyên tố AₓᵃBᵧᵇ (với a, b là hóa trị của A, B), biểu thức nào sau đây đúng?",
      options: ["x + a = y + b.", "x . a = y . b.", "x / a = y / b.", "x . b = y . a."],
      answer: 1,
      explain: "Quy tắc hóa trị: Tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia: x × a = y × b."
    },
    {
      id: 24, topic: "t2",
      question: "Hóa trị của nguyên tố Hydrogen (H) và nguyên tố Oxygen (O) trong hầu hết các hợp chất lần lượt là",
      options: ["I và II.", "II và I.", "I và I.", "II và II."],
      answer: 0,
      explain: "Trong hầu hết các hợp chất, Hydrogen có hóa trị I và Oxygen có hóa trị II."
    },
    {
      id: 25, topic: "t2",
      question: "Trong công thức hóa học Fe₂O₃, biết O có hóa trị II thì hóa trị của Fe là",
      options: ["I.", "II.", "III.", "IV."],
      answer: 2,
      explain: "Áp dụng quy tắc hóa trị: 2 × a = 3 × II = 6 ⇒ a = 6 / 2 = III. Vậy Fe có hóa trị III."
    },
    {
      id: 26, topic: "t3",
      question: "Đơn vị đo tốc độ hợp pháp thường dùng ở nước ta là",
      options: ["m/s và km/h.", "km/s và m/h.", "m.s và km.h.", "cm/phút và m/phút."],
      answer: 0,
      explain: "Đơn vị đo tốc độ hợp pháp thường dùng ở nước ta là mét trên giây (m/s – chuẩn SI) và kilômét trên giờ (km/h)."
    },
    {
      id: 27, topic: "t3",
      question: "Giá trị tốc độ 36 km/h tương ứng với bao nhiêu m/s?",
      options: ["3,6 m/s.", "10 m/s.", "129,6 m/s.", "360 m/s."],
      answer: 1,
      explain: "Đổi từ km/h sang m/s ta chia cho 3,6: 36 / 3,6 = 10 m/s."
    },
    {
      id: 28, topic: "t3",
      question: "Thiết bị “bắn tốc độ” dùng để kiểm tra tốc độ các phương tiện giao thông gồm bộ phận chính nào?",
      options: [
        "Thước mét và đồng hồ bấm giây.",
        "Camera ghi hình ảnh của ô tô và máy tính nhỏ tính tốc độ.",
        "Cổng quang điện và đồng hồ đo thời gian hiện số.",
        "Tốc kế gắn trên xe."
      ],
      answer: 1,
      explain: "Thiết bị bắn tốc độ gồm camera ghi hình ảnh phương tiện khi qua hai vạch mốc và máy tính nhỏ tự động tính tốc độ của xe."
    },
    {
      id: 29, topic: "t3",
      question: "Để đo tốc độ của một vật chuyển động trong phòng thí nghiệm bằng đồng hồ bấm giây, ta cần đo những đại lượng nào?",
      options: [
        "Khối lượng của vật và thời gian chuyển động.",
        "Quãng đường vật đi được và thời gian vật đi hết quãng đường đó.",
        "Lực tác dụng lên vật và quãng đường vật đi được.",
        "Kích thước của vật và thời gian chuyển động."
      ],
      answer: 1,
      explain: "Vì v = s / t nên ta cần đo quãng đường s vật đi được (bằng thước) và thời gian t vật đi hết quãng đường đó (bằng đồng hồ bấm giây)."
    },
    {
      id: 30, topic: "t3",
      question: "Trong đồ thị quãng đường – thời gian (s – t), trục thẳng đứng (trục tung) và trục nằm ngang (trục hoành) lần lượt biểu diễn đại lượng nào?",
      options: [
        "Thời gian (t) và quãng đường (s).",
        "Quãng đường (s) và thời gian (t).",
        "Tốc độ (v) và thời gian (t).",
        "Quãng đường (s) và tốc độ (v)."
      ],
      answer: 1,
      explain: "Trên đồ thị s – t: trục tung (thẳng đứng) biểu diễn quãng đường (s), trục hoành (nằm ngang) biểu diễn thời gian (t)."
    },
    {
      id: 31, topic: "t3",
      question: "Đường biểu diễn của vật chuyển động thẳng với tốc độ không đổi trên đồ thị quãng đường – thời gian có dạng là",
      options: [
        "một đường thẳng nằm ngang song song với trục thời gian.",
        "một đường thẳng xiên góc đi qua gốc tọa độ.",
        "một đường cong đi lên.",
        "một đường thẳng đứng song song với trục quãng đường."
      ],
      answer: 1,
      explain: "Khi tốc độ không đổi, quãng đường s tỉ lệ thuận với thời gian t nên đồ thị s – t là một đường thẳng xiên góc đi qua gốc tọa độ."
    },
    {
      id: 32, topic: "t3",
      question: "Trên đồ thị quãng đường – thời gian, đoạn thẳng nằm ngang song song với trục thời gian cho biết vật đang:",
      options: ["chuyển động nhanh dần.", "chuyển động chậm dần.", "đứng yên (không chuyển động).", "chuyển động quay ngược trở lại."],
      answer: 2,
      explain: "Đoạn thẳng nằm ngang song song trục thời gian chứng tỏ thời gian trôi đi nhưng quãng đường s không đổi → vật đang đứng yên."
    },
    {
      id: 33, topic: "t3",
      question: "Biển báo giao thông hình tròn viền đỏ, nền trắng, bên trong có ghi số “60” có ý nghĩa gì?",
      options: [
        "Tốc độ tối thiểu cho phép là 60 km/h.",
        "Tốc độ tối đa cho phép là 60 km/h.",
        "Khoảng cách an toàn tối thiểu là 60 m.",
        "Hết hạn chế tốc độ tối đa 60 km/h."
      ],
      answer: 1,
      explain: "Biển báo cấm hình tròn viền đỏ, nền trắng ghi số 60 là biển báo hạn chế tốc độ tối đa cho phép là 60 km/h."
    },
    {
      id: 34, topic: "t3",
      question: "Nguyên nhân chủ yếu khiến việc chạy xe quá tốc độ quy định dễ gây ra tai nạn giao thông nghiêm trọng là vì khi tốc độ càng lớn thì",
      options: [
        "xe tiêu thụ càng nhiều nhiên liệu.",
        "quãng đường phanh xe càng dài và người lái khó xử lí kịp các tình huống bất ngờ.",
        "tầm nhìn của người lái xe bị thu hẹp lại hoàn toàn.",
        "lốp xe dễ bị nổ ngay lập tức."
      ],
      answer: 1,
      explain: "Tốc độ càng lớn thì quãng đường phanh xe càng dài và thời gian xử lí tình huống càng ít nên dễ gây tai nạn nghiêm trọng."
    },
    {
      id: 35, topic: "t4",
      question: "Sóng âm không thể truyền được trong môi trường nào sau đây?",
      options: ["Chất rắn (gỗ, sắt).", "Chất lỏng (nước biển).", "Chất khí (không khí).", "Chân không."],
      answer: 3,
      explain: "Sóng âm là sự lan truyền dao động của các hạt vật chất, do đó không truyền được trong môi trường chân không."
    },
    {
      id: 36, topic: "t4",
      question: "Vận tốc truyền âm trong các môi trường thường được sắp xếp theo thứ tự tăng dần là",
      options: [
        "chất rắn < chất lỏng < chất khí.",
        "chất khí < chất lỏng < chất rắn.",
        "chất lỏng < chất khí < chất rắn.",
        "chất rắn < chất khí < chất lỏng."
      ],
      answer: 1,
      explain: "Âm truyền chậm nhất trong chất khí, nhanh hơn trong chất lỏng và nhanh nhất trong chất rắn: chất khí < chất lỏng < chất rắn."
    },
    {
      id: 37, topic: "t4",
      question: "Nguồn âm có đặc điểm chung nào sau đây khi phát ra âm thanh?",
      options: ["Đều có nhiệt độ cao.", "Đều dao động.", "Đều phát sáng.", "Đều chuyển động thẳng đều."],
      answer: 1,
      explain: "Mọi vật phát ra âm thanh (nguồn âm) đều có chung đặc điểm là đang dao động."
    },
    {
      id: 38, topic: "t4",
      question: "Đơn vị đo tần số dao động là",
      options: ["decibel (dB).", "mét trên giây (m/s).", "Hertz (Hz).", "giây (s)."],
      answer: 2,
      explain: "Tần số dao động có đơn vị là Hertz (kí hiệu: Hz). Decibel (dB) là đơn vị đo độ to của âm."
    },
    {
      id: 39, topic: "t4",
      question: "Độ to của âm phụ thuộc vào yếu tố nào của nguồn âm?",
      options: ["Tần số dao động.", "Biên độ dao động.", "Thời gian dao động.", "Khối lượng của nguồn âm."],
      answer: 1,
      explain: "Độ to của âm phụ thuộc vào biên độ dao động của nguồn âm (biên độ càng lớn thì âm phát ra càng to)."
    },
    {
      id: 40, topic: "t4",
      question: "Khi gảy dây đàn guitar càng mạnh thì âm thanh phát ra sẽ",
      options: [
        "càng to vì biên độ dao động của dây đàn lớn.",
        "càng nhỏ vì biên độ dao động của dây đàn nhỏ.",
        "càng bổng vì tần số dao động lớn.",
        "càng trầm vì tần số dao động nhỏ."
      ],
      answer: 0,
      explain: "Gảy mạnh làm dây đàn lệch khỏi vị trí cân bằng nhiều hơn → biên độ dao động lớn → âm phát ra càng to (không làm đổi độ cao)."
    }
  ],

  // Phần III: Trắc nghiệm Đúng - Sai (4 câu x 4 ý = 16 ý chuẩn 100%)
  trueFalse: [
    {
      id: "tf1",
      title: "Câu 1: Tốc độ và Đồ thị quãng đường – thời gian",
      topic: "t3",
      items: [
        {
          key: "a",
          text: "Đơn vị đo tốc độ hợp pháp thường dùng ở nước ta là mét trên giây (m/s) và kilômét trên giờ (km/h).",
          answer: true,
          explain: "ĐÚNG. m/s (chuẩn SI) và km/h là hai đơn vị đo tốc độ hợp pháp thường dùng."
        },
        {
          key: "b",
          text: "Khi sử dụng thiết bị “bắn tốc độ” để kiểm tra phương tiện giao thông, máy chỉ cần đo thời gian xe chạy qua hai vạch mốc có khoảng cách biết trước, sau đó tự động tính ra tốc độ của xe.",
          answer: true,
          explain: "ĐÚNG. Khoảng cách s giữa hai vạch mốc đã biết trước; máy đo thời gian t xe đi qua rồi tính v = s / t."
        },
        {
          key: "c",
          text: "Trên đồ thị quãng đường – thời gian của một vật chuyển động thẳng đều, trục nằm ngang thường biểu diễn đại lượng quãng đường (s) và trục thẳng đứng biểu diễn đại lượng thời gian (t).",
          answer: false,
          explain: "SAI. Đề cố tình đảo ngược hai trục: Trục nằm ngang (trục hoành) biểu diễn thời gian (t), còn trục thẳng đứng (trục tung) biểu diễn quãng đường (s)."
        },
        {
          key: "d",
          text: "Nếu đường biểu diễn trên đồ thị quãng đường – thời gian là một đoạn thẳng nằm ngang song song với trục thời gian thì chứng tỏ vật đang đứng yên (không chuyển động).",
          answer: true,
          explain: "ĐÚNG. Đoạn thẳng nằm ngang song song trục thời gian cho thấy quãng đường s không thay đổi theo thời gian → vật đứng yên."
        }
      ]
    },
    {
      id: "tf2",
      title: "Câu 2: Sóng âm, Độ to và Độ cao",
      topic: "t4",
      items: [
        {
          key: "a",
          text: "Sóng âm có thể truyền được trong các môi trường chất rắn, chất lỏng, chất khí và truyền tốt nhất trong môi trường chân không.",
          answer: false,
          explain: "SAI. Sóng âm KHÔNG truyền được trong môi trường chân không; âm truyền tốt nhất (nhanh nhất) trong chất rắn."
        },
        {
          key: "b",
          text: "Khi một nguồn âm dao động (ví dụ mặt trống rung), nó làm cho các lớp không khí tiếp xúc với nó dao động theo, từ đó lan truyền dao động ra xung quanh tạo thành sóng âm.",
          answer: true,
          explain: "ĐÚNG. Đây chính là cơ chế tạo và lan truyền sóng âm trong không khí."
        },
        {
          key: "c",
          text: "Độ to của âm phụ thuộc vào biên độ dao động của nguồn âm: biên độ dao động càng lớn thì âm nghe được càng to; đơn vị của tần số là Hertz (Hz).",
          answer: true,
          explain: "ĐÚNG. Cả hai mệnh đề về độ to (biên độ) và đơn vị tần số (Hz) đều chính xác."
        },
        {
          key: "d",
          text: "Khi gảy mạnh hơn vào một dây đàn guitar, tần số dao động của dây đàn tăng lên làm cho âm phát ra bổng hơn.",
          answer: false,
          explain: "SAI. Gảy mạnh làm tăng BIÊN ĐỘ dao động khiến âm TO hơn, chứ không làm tăng tần số (âm không bổng hơn)."
        }
      ]
    },
    {
      id: "tf3",
      title: "Câu 3: Khái niệm Tốc độ & Phân tích đồ thị s – t",
      topic: "t3",
      items: [
        {
          key: "a",
          text: "Tốc độ chuyển động cho biết mức độ nhanh hay chậm của chuyển động và được xác định bằng quãng đường đi được trong một đơn vị thời gian.",
          answer: true,
          explain: "ĐÚNG. Theo đúng định nghĩa tốc độ ở Bài 8."
        },
        {
          key: "b",
          text: "Thiết bị “bắn tốc độ” gồm một camera ghi hình ảnh của ô tô chạy trên đường và một máy tính nhỏ tính tốc độ của ô tô dựa trên khoảng cách giữa hai vạch mốc cùng thời gian xe chạy qua.",
          answer: true,
          explain: "ĐÚNG. Mô tả chính xác cấu tạo và nguyên lí hoạt động của thiết bị bắn tốc độ."
        },
        {
          key: "c",
          text: "Từ đồ thị quãng đường – thời gian cho trước, ta có thể tìm được quãng đường vật đi được sau một khoảng thời gian xác định nhưng không thể tính được tốc độ của vật.",
          answer: false,
          explain: "SAI. Từ đồ thị s – t, ta đọc được cặp giá trị s và t để tính ngay tốc độ theo công thức v = s / t."
        },
        {
          key: "d",
          text: "Trên cùng một đồ thị quãng đường – thời gian, đường biểu diễn của vật chuyển động thẳng đều nào có độ dốc lớn hơn thì vật đó chuyển động với tốc độ lớn hơn.",
          answer: true,
          explain: "ĐÚNG. Đường càng dốc chứng tỏ trong cùng một khoảng thời gian vật đi được quãng đường lớn hơn → tốc độ lớn hơn."
        }
      ]
    },
    {
      id: "tf4",
      title: "Câu 4: Môi trường truyền âm & Tần số dao động",
      topic: "t4",
      items: [
        {
          key: "a",
          text: "Trong ba môi trường chất rắn, chất lỏng và chất khí, tốc độ truyền sóng âm trong chất rắn thường lớn hơn trong chất lỏng và chất khí.",
          answer: true,
          explain: "ĐÚNG. Thứ tự tốc độ truyền âm: v_rắn > v_lỏng > v_khí."
        },
        {
          key: "b",
          text: "Sóng âm trong không khí được truyền đi nhờ sự nén và dãn xen kẽ của các lớp không khí theo phương truyền sóng.",
          answer: true,
          explain: "ĐÚNG. Nguồn âm dao động làm các lớp không khí nén và dãn xen kẽ nhau lan truyền ra xa."
        },
        {
          key: "c",
          text: "Tần số là số dao động mà vật thực hiện được trong một phút và có đơn vị đo là Hertz (kí hiệu là Hz).",
          answer: false,
          explain: "SAI. Tần số là số dao động vật thực hiện được trong MỘT GIÂY (1 s), không phải một phút!"
        },
        {
          key: "d",
          text: "Khi quan sát sóng âm trên màn hình dao động kí, hai âm có cùng biên độ nhưng âm nào có số đỉnh sóng dày hơn (tần số lớn hơn) thì âm đó phát ra cao (bổng) hơn.",
          answer: true,
          explain: "ĐÚNG. Đỉnh sóng dày hơn trong cùng khoảng thời gian nghĩa là tần số lớn hơn → âm phát ra cao (bổng) hơn."
        }
      ]
    }
  ],

  // Phần IV: Tự luận (4 dạng × 4 câu = 16 câu)
  essays: [
    {
      id: "e1_1",
      group: "Dạng 1",
      groupTitle: "Hóa trị và Công thức hóa học (Bài 7)",
      topic: "t2",
      num: "Câu 1",
      prompt: "a) Lập công thức hóa học của các hợp chất tạo bởi: Aluminium (hóa trị III) và Oxygen (hóa trị II); Calcium (hóa trị II) và nhóm hydroxide (OH, hóa trị I).\nb) Tính phần trăm khối lượng của nguyên tố Iron (Fe) và Oxygen (O) có trong hợp chất iron(III) oxide (Fe₂O₃). (Cho Fe = 56 amu, O = 16 amu)",
      checklist: [
        "Đặt CTHH dạng chung AlₓOᵧ và Caₓ(OH)ᵧ",
        "Áp dụng đúng quy tắc hóa trị x × a = y × b",
        "Tìm ra Al₂O₃ và Ca(OH)₂ (có dấu ngoặc cho nhóm OH)",
        "Tính đúng KLPT(Fe₂O₃) = 160 amu",
        "Tính đúng %Fe = 70% và %O = 30%"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Lập công thức hóa học</h5>
          <p><strong>1. Hợp chất giữa Aluminium (III) và Oxygen (II):</strong></p>
          <ul>
            <li>Đặt công thức hóa học chung là <code>AlₓOᵧ</code>.</li>
            <li>Theo quy tắc hóa trị: <code>x × III = y × II</code> ⇒ <code>x / y = 2 / 3</code>.</li>
            <li>Chọn <code>x = 2, y = 3</code> (tối giản) ⇒ CTHH là <strong>Al₂O₃</strong>.</li>
          </ul>
          <p><strong>2. Hợp chất giữa Calcium (II) và nhóm hydroxide (OH, I):</strong></p>
          <ul>
            <li>Đặt công thức hóa học chung là <code>Caₓ(OH)ᵧ</code>.</li>
            <li>Theo quy tắc hóa trị: <code>x × II = y × I</code> ⇒ <code>x / y = 1 / 2</code>.</li>
            <li>Chọn <code>x = 1, y = 2</code> ⇒ CTHH là <strong>Ca(OH)₂</strong>.</li>
          </ul>
          <h5>b) Tính phần trăm khối lượng trong Fe₂O₃</h5>
          <ul>
            <li>Khối lượng phân tử Fe₂O₃: <code>KLPT = 2 × 56 + 3 × 16 = 112 + 48 = 160 (amu)</code>.</li>
            <li><code>%Fe = (2 × 56 / 160) × 100% = (112 / 160) × 100% = <strong>70%</strong></code>.</li>
            <li><code>%O = (3 × 16 / 160) × 100% = (48 / 160) × 100% = <strong>30%</strong></code> (hoặc <code>100% − 70% = 30%</code>).</li>
          </ul>
        </div>
      `
    },
    {
      id: "e1_2",
      group: "Dạng 1",
      groupTitle: "Hóa trị và Công thức hóa học (Bài 7)",
      topic: "t2",
      num: "Câu 2",
      prompt: "a) Lập công thức hóa học của các hợp chất tạo bởi: Phosphorus (hóa trị V) và Oxygen (hóa trị II); Potassium (hóa trị I) và nhóm sulfate (SO₄, hóa trị II).\nb) (PDF ghi nhầm kí hiệu a) Tính phần trăm khối lượng của các nguyên tố có trong hợp chất calcium oxide (CaO). (Cho Ca = 40 amu, O = 16 amu)",
      checklist: [
        "Lập đúng CTHH P₂O₅ (P hóa trị V, O hóa trị II)",
        "Lập đúng CTHH K₂SO₄ (K hóa trị I, SO₄ hóa trị II)",
        "Tính đúng KLPT(CaO) = 56 amu",
        "Tính đúng %Ca ≈ 71,43% và %O ≈ 28,57%"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Lập công thức hóa học</h5>
          <p><strong>1. Phosphorus (V) và Oxygen (II):</strong></p>
          <ul>
            <li>Đặt CTHH là <code>PₓOᵧ</code>. Theo quy tắc hóa trị: <code>x × V = y × II</code> ⇒ <code>x / y = 2 / 5</code>.</li>
            <li>Chọn <code>x = 2, y = 5</code> ⇒ CTHH là <strong>P₂O₅</strong>.</li>
          </ul>
          <p><strong>2. Potassium (I) và nhóm sulfate (SO₄, II):</strong></p>
          <ul>
            <li>Đặt CTHH là <code>Kₓ(SO₄)ᵧ</code>. Theo quy tắc hóa trị: <code>x × I = y × II</code> ⇒ <code>x / y = 2 / 1</code>.</li>
            <li>Chọn <code>x = 2, y = 1</code> ⇒ CTHH là <strong>K₂SO₄</strong> (nhóm SO₄ có chỉ số 1 nên bỏ dấu ngoặc).</li>
          </ul>
          <h5>b) Tính phần trăm khối lượng trong CaO</h5>
          <ul>
            <li><code>KLPT(CaO) = 40 + 16 = 56 (amu)</code>.</li>
            <li><code>%Ca = (40 / 56) × 100% ≈ <strong>71,43%</strong></code>.</li>
            <li><code>%O = (16 / 56) × 100% ≈ <strong>28,57%</strong></code> (hoặc <code>100% − 71,43% = 28,57%</code>).</li>
          </ul>
        </div>
      `
    },
    {
      id: "e1_3",
      group: "Dạng 1",
      groupTitle: "Hóa trị và Công thức hóa học (Bài 7)",
      topic: "t2",
      num: "Câu 3",
      prompt: "a) Lập công thức hóa học của các hợp chất tạo bởi: Sulfur (hóa trị VI) và Oxygen (hóa trị II); Magnesium (hóa trị II) và nhóm nitrate (NO₃, hóa trị I).\nb) Tính phần trăm khối lượng của nguyên tố Carbon (C) và nguyên tố Oxygen có trong hợp chất Carbon dioxide (CO₂). (Cho C = 12 amu, O = 16 amu)",
      checklist: [
        "Rút gọn tỉ lệ 2/6 = 1/3 để viết đúng SO₃ (không viết S₂O₆)",
        "Lập đúng CTHH Mg(NO₃)₂",
        "Tính đúng KLPT(CO₂) = 44 amu",
        "Tính đúng %C ≈ 27,27% và %O ≈ 72,73%"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Lập công thức hóa học</h5>
          <p><strong>1. Sulfur (VI) và Oxygen (II):</strong></p>
          <ul>
            <li>Đặt CTHH là <code>SₓOᵧ</code>. Theo quy tắc hóa trị: <code>x × VI = y × II</code> ⇒ <code>x / y = 2 / 6 = 1 / 3</code> (rút gọn tối giản).</li>
            <li>Chọn <code>x = 1, y = 3</code> ⇒ CTHH là <strong>SO₃</strong>.</li>
          </ul>
          <p><strong>2. Magnesium (II) và nhóm nitrate (NO₃, I):</strong></p>
          <ul>
            <li>Đặt CTHH là <code>Mgₓ(NO₃)ᵧ</code>. Theo quy tắc hóa trị: <code>x × II = y × I</code> ⇒ <code>x / y = 1 / 2</code>.</li>
            <li>Chọn <code>x = 1, y = 2</code> ⇒ CTHH là <strong>Mg(NO₃)₂</strong>.</li>
          </ul>
          <h5>b) Tính phần trăm khối lượng trong CO₂</h5>
          <ul>
            <li><code>KLPT(CO₂) = 12 + 2 × 16 = 44 (amu)</code>.</li>
            <li><code>%C = (12 / 44) × 100% ≈ <strong>27,27%</strong></code>.</li>
            <li><code>%O = (2 × 16 / 44) × 100% = (32 / 44) × 100% ≈ <strong>72,73%</strong></code>.</li>
          </ul>
        </div>
      `
    },
    {
      id: "e1_4",
      group: "Dạng 1",
      groupTitle: "Hóa trị và Công thức hóa học (Bài 7)",
      topic: "t2",
      num: "Câu 4",
      prompt: "a) Lập công thức hóa học của các hợp chất tạo bởi: Copper (hóa trị II) và Chlorine (hóa trị I); Sodium (hóa trị I) và nhóm carbonate (CO₃, hóa trị II).\nb) Tính phần trăm khối lượng của nguyên tố Hydrogen (H) và Oxygen (O) trong hợp chất nước (H₂O). (Cho H = 1 amu, O = 16 amu)",
      checklist: [
        "Lập đúng CTHH CuCl₂",
        "Lập đúng CTHH Na₂CO₃",
        "Tính đúng KLPT(H₂O) = 18 amu",
        "Tính đúng %H ≈ 11,11% và %O ≈ 88,89%"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Lập công thức hóa học</h5>
          <p><strong>1. Copper (II) và Chlorine (I):</strong></p>
          <ul>
            <li>Đặt CTHH là <code>CuₓClᵧ</code>. Theo quy tắc hóa trị: <code>x × II = y × I</code> ⇒ <code>x / y = 1 / 2</code>.</li>
            <li>Chọn <code>x = 1, y = 2</code> ⇒ CTHH là <strong>CuCl₂</strong>.</li>
          </ul>
          <p><strong>2. Sodium (I) và nhóm carbonate (CO₃, II):</strong></p>
          <ul>
            <li>Đặt CTHH là <code>Naₓ(CO₃)ᵧ</code>. Theo quy tắc hóa trị: <code>x × I = y × II</code> ⇒ <code>x / y = 2 / 1</code>.</li>
            <li>Chọn <code>x = 2, y = 1</code> ⇒ CTHH là <strong>Na₂CO₃</strong>.</li>
          </ul>
          <h5>b) Tính phần trăm khối lượng trong H₂O</h5>
          <ul>
            <li><code>KLPT(H₂O) = 2 × 1 + 16 = 18 (amu)</code>.</li>
            <li><code>%H = (2 × 1 / 18) × 100% = (2 / 18) × 100% ≈ <strong>11,11%</strong></code>.</li>
            <li><code>%O = (16 / 18) × 100% ≈ <strong>88,89%</strong></code>.</li>
          </ul>
        </div>
      `
    },
    {
      id: "e2_1",
      group: "Dạng 2",
      groupTitle: "Vẽ đồ thị s – t và Tính tốc độ (Bài 8 & Bài 10)",
      topic: "t3",
      num: "Câu 1",
      prompt: "Một người đi xe máy trên một đường thẳng, quãng đường đi được theo thời gian được ghi lại ở bảng số liệu.\na) Vẽ đồ thị quãng đường – thời gian của người đi xe máy trên.\nb) Tính tốc độ của người đi xe máy trong 3 giờ đầu theo km/h và m/s.",
      tableData: {
        xLabel: "Thời gian t (h)",
        yLabel: "Quãng đường s (km)",
        xUnit: "h",
        yUnit: "km",
        points: [[0, 0], [1, 40], [2, 80], [3, 120]]
      },
      checklist: [
        "Vẽ đúng 2 trục: Ot nằm ngang (h), Os thẳng đứng (km) có mũi tên và gốc O",
        "Chia khoảng tỉ lệ đều trên cả 2 trục",
        "Xác định đúng các điểm (0;0), (1;40), (2;80), (3;120) và nối thành đường thẳng",
        "Tính đúng v = 120 / 3 = 40 km/h",
        "Đổi đúng sang m/s: 40 : 3,6 ≈ 11,11 m/s"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Hướng dẫn vẽ đồ thị quãng đường – thời gian</h5>
          <ul>
            <li>Vẽ trục hoành <code>Ot</code> (đơn vị giờ: 0, 1, 2, 3) và trục tung <code>Os</code> (đơn vị km: 0, 40, 80, 120) vuông góc tại gốc <code>O</code>.</li>
            <li>Chấm các điểm tọa độ: <code>O(0; 0)</code>, <code>A(1; 40)</code>, <code>B(2; 80)</code>, <code>C(3; 120)</code> (kẻ nét đứt gióng xuống hai trục).</li>
            <li>Nối các điểm trên được một <strong>đường thẳng xiên góc đi qua gốc tọa độ O</strong> (xem hình minh họa tương tác bên trên).</li>
          </ul>
          <h5>b) Tính tốc độ trong 3 giờ đầu</h5>
          <ul>
            <li>Trong 3 giờ đầu, xe máy đi được quãng đường <code>s = 120 km</code> trong thời gian <code>t = 3 h</code>.</li>
            <li>Tốc độ theo km/h: <code>v = s / t = 120 / 3 = <strong>40 km/h</strong></code>.</li>
            <li>Đổi sang m/s: <code>v = 40 : 3,6 ≈ <strong>11,11 m/s</strong></code> (giá trị phân số chính xác là <code>100/9 m/s</code>).</li>
          </ul>
        </div>
      `
    },
    {
      id: "e2_2",
      group: "Dạng 2",
      groupTitle: "Vẽ đồ thị s – t và Tính tốc độ (Bài 8 & Bài 10)",
      topic: "t3",
      num: "Câu 2",
      prompt: "Một vận động viên chạy bộ trên một đường thẳng có số liệu chuyển động như bảng sau.\na) Vẽ đồ thị quãng đường – thời gian của vận động viên.\nb) Xác định tốc độ chạy của vận động viên ra đơn vị m/s và km/h.",
      tableData: {
        xLabel: "Thời gian t (s)",
        yLabel: "Quãng đường s (m)",
        xUnit: "s",
        yUnit: "m",
        points: [[0, 0], [5, 25], [10, 50], [15, 75], [20, 100]]
      },
      checklist: [
        "Vẽ trục Ot (s) và Os (m) chia tỉ lệ đều",
        "Nối đúng các điểm (0;0), (5;25), (10;50), (15;75), (20;100)",
        "Tính đúng v = 100 / 20 = 5 m/s",
        "Đổi đúng sang km/h: 5 × 3,6 = 18 km/h"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Hướng dẫn vẽ đồ thị quãng đường – thời gian</h5>
          <ul>
            <li>Trục hoành <code>Ot</code> biểu diễn thời gian (s): 0, 5, 10, 15, 20.</li>
            <li>Trục tung <code>Os</code> biểu diễn quãng đường (m): 0, 25, 50, 75, 100.</li>
            <li>Đánh dấu các điểm <code>(0;0), (5;25), (10;50), (15;75), (20;100)</code> rồi nối lại thành đường thẳng đi qua gốc tọa độ.</li>
          </ul>
          <h5>b) Xác định tốc độ chạy</h5>
          <ul>
            <li>Lấy tại thời điểm <code>t = 20 s</code>, quãng đường <code>s = 100 m</code>.</li>
            <li>Tốc độ theo m/s: <code>v = s / t = 100 / 20 = <strong>5 m/s</strong></code>.</li>
            <li>Đổi sang km/h: <code>v = 5 × 3,6 = <strong>18 km/h</strong></code>.</li>
          </ul>
        </div>
      `
    },
    {
      id: "e2_3",
      group: "Dạng 2",
      groupTitle: "Vẽ đồ thị s – t và Tính tốc độ (Bài 8 & Bài 10)",
      topic: "t3",
      num: "Câu 3",
      prompt: "Một canô chuyển động thẳng trên sông với số liệu được ghi nhận như bảng dưới đây.\na) Vẽ đồ thị quãng đường – thời gian của canô.\nb) Tính tốc độ của canô theo đơn vị km/h và m/s.",
      tableData: {
        xLabel: "Thời gian t (phút)",
        yLabel: "Quãng đường s (km)",
        xUnit: "phút",
        yUnit: "km",
        points: [[0, 0], [15, 6], [30, 12], [45, 18], [60, 24]]
      },
      checklist: [
        "Vẽ trục Ot (phút) và Os (km) đúng tỉ lệ",
        "Đổi đúng 60 phút = 1 giờ (hoặc 15 phút = 0,25 giờ)",
        "Tính đúng v = 24 / 1 = 24 km/h",
        "Đổi đúng sang m/s: 24 : 3,6 ≈ 6,67 m/s"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Hướng dẫn vẽ đồ thị quãng đường – thời gian</h5>
          <ul>
            <li>Trục hoành <code>Ot</code> (phút): 0, 15, 30, 45, 60; Trục tung <code>Os</code> (km): 0, 6, 12, 18, 24.</li>
            <li>Chấm các điểm <code>(0;0), (15;6), (30;12), (45;18), (60;24)</code> và nối thành đường thẳng đi qua gốc <code>O</code>.</li>
          </ul>
          <h5>b) Tính tốc độ của canô</h5>
          <ul>
            <li>Đổi thời gian: <code>t = 60 phút = 1 giờ</code>, quãng đường tương ứng <code>s = 24 km</code>.</li>
            <li>Tốc độ theo km/h: <code>v = s / t = 24 / 1 = <strong>24 km/h</strong></code>.</li>
            <li>Đổi sang m/s: <code>v = 24 : 3,6 ≈ <strong>6,67 m/s</strong></code> (phân số chính xác là <code>20/3 m/s</code>).</li>
          </ul>
        </div>
      `
    },
    {
      id: "e2_4",
      group: "Dạng 2",
      groupTitle: "Vẽ đồ thị s – t và Tính tốc độ (Bài 8 & Bài 10)",
      topic: "t3",
      num: "Câu 4",
      prompt: "Một tàu hỏa xuất phát từ ga A đi thẳng đến ga B. Quãng đường đi được sau các khoảng thời gian được thống kê như sau.\na) Vẽ đồ thị quãng đường – thời gian của tàu hỏa.\nb) Biết ga B cách ga A 150 km. Nếu giữ nguyên tốc độ trên thì sau bao lâu tàu hỏa đến ga B?",
      tableData: {
        xLabel: "Thời gian t (h)",
        yLabel: "Quãng đường s (km)",
        xUnit: "h",
        yUnit: "km",
        points: [[0, 0], [0.5, 30], [1.0, 60], [1.5, 90], [2.0, 120]]
      },
      checklist: [
        "Vẽ đúng đồ thị s – t qua các điểm (0;0), (0,5;30), (1,0;60), (1,5;90), (2,0;120)",
        "Tính được tốc độ tàu hỏa v = 120 / 2,0 = 60 km/h",
        "Áp dụng t = s_AB / v = 150 / 60",
        "Kết luận đúng t = 2,5 giờ (2 giờ 30 phút)"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Hướng dẫn vẽ đồ thị quãng đường – thời gian</h5>
          <ul>
            <li>Trục hoành <code>Ot</code> (h): 0; 0,5; 1,0; 1,5; 2,0. Trục tung <code>Os</code> (km): 0; 30; 60; 90; 120.</li>
            <li>Chấm các điểm và nối lại được đường thẳng xiên góc đi qua gốc tọa độ <code>O</code>.</li>
          </ul>
          <h5>b) Tính thời gian tàu hỏa đến ga B</h5>
          <ul>
            <li>Tốc độ chuyển động đều của tàu hỏa: <code>v = s / t = 120 / 2,0 = <strong>60 km/h</strong></code>.</li>
            <li>Với quãng đường <code>s<sub>AB</sub> = 150 km</code>, thời gian tàu đi từ ga A đến ga B là:<br><code>t<sub>AB</sub> = s<sub>AB</sub> / v = 150 / 60 = <strong>2,5 giờ</strong></code> (tức <strong>2 giờ 30 phút</strong>).</li>
          </ul>
        </div>
      `
    },
    {
      id: "e3_1",
      group: "Dạng 3",
      groupTitle: "Ảnh hưởng của tốc độ trong ATGT (Bài 11)",
      topic: "t3",
      num: "Câu 1",
      prompt: "Tại sao khi tham gia giao thông trên đường cao tốc hoặc đường quốc lộ, các phương tiện bắt buộc phải giữ một khoảng cách an toàn tối thiểu với xe chạy liền trước (tốc độ càng cao thì khoảng cách an toàn càng phải lớn)? Em hãy đề xuất 3 biện pháp để đảm bảo an toàn giao thông cho bản thân khi đi xe đạp điện đến trường.",
      checklist: [
        "Giải thích được: tốc độ càng cao → quãng đường phản xạ và quãng đường phanh càng dài",
        "Nêu ý nghĩa giữ khoảng cách: đủ thời gian & quãng đường xử lí khi xe trước phanh gấp, tránh va chạm liên hoàn",
        "Đề xuất đủ 3 biện pháp thực tế khi đi xe đạp điện (mũ bảo hiểm, tốc độ/làn đường, quan sát/giữ khoảng cách)"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>1. Giải thích vì sao phải giữ khoảng cách an toàn tối thiểu</h5>
          <p>Khi phương tiện di chuyển với tốc độ càng cao thì <strong>quãng đường xe đi được trong thời gian phản xạ</strong> của người lái và <strong>quãng đường phanh xe</strong> (từ lúc đạp phanh đến khi dừng hẳn) càng dài. Giữ khoảng cách an toàn tối thiểu giúp người lái có đủ thời gian và không gian để phanh kịp thời hoặc né tránh nếu xe phía trước phanh gấp, gặp sự cố, qua đó tránh tai nạn va chạm liên hoàn.</p>
          <h5>2. 3 biện pháp đảm bảo an toàn khi đi xe đạp điện đến trường</h5>
          <ol>
            <li><strong>Đội mũ bảo hiểm đạt chuẩn</strong> và cài quai đúng quy cách trước khi điều khiển xe.</li>
            <li><strong>Đi đúng phần đường, làn đường</strong> bên phải, chạy đúng tốc độ quy định và không phóng nhanh vượt ẩu.</li>
            <li><strong>Giữ khoảng cách an toàn</strong> với xe phía trước, giảm tốc độ và chú ý quan sát kĩ khi qua ngã tư, chỗ rẽ hoặc cổng trường.</li>
          </ol>
        </div>
      `
    },
    {
      id: "e3_2",
      group: "Dạng 3",
      groupTitle: "Ảnh hưởng của tốc độ trong ATGT (Bài 11)",
      topic: "t3",
      num: "Câu 2",
      prompt: "Vào những ngày trời mưa lớn, mặt đường trơn trượt và tầm nhìn bị hạn chế, các chuyên gia giao thông thường khuyến cáo người điều khiển phương tiện cần giảm tốc độ so với mức tối đa cho phép trên biển báo. Em hãy giải thích lí do và nêu 3 lưu ý quan trọng khi tham gia giao thông trong điều kiện thời tiết xấu.",
      checklist: [
        "Giải thích đường trơn làm giảm ma sát giữa bánh xe và mặt đường → quãng đường phanh dài ra",
        "Giải thích tầm nhìn hạn chế làm giảm thời gian phát hiện chướng ngại vật",
        "Nêu đủ 3 lưu ý quan trọng khi đi trong thời tiết xấu"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>1. Giải thích lí do phải giảm tốc độ dưới mức tối đa</h5>
          <ul>
            <li>Khi trời mưa lớn, nước trên mặt đường làm <strong>giảm lực ma sát</strong> giữa bánh xe và mặt đường → xe dễ bị trượt bánh và <strong>quãng đường phanh tăng lên rất nhiều</strong> so với khi đường khô ráo.</li>
            <li>Tầm nhìn bị hạn chế do mưa làm người lái <strong>phát hiện chướng ngại vật chậm hơn</strong>. Do đó, cần đi chậm hơn tốc độ tối đa trên biển báo để làm chủ tay lái và kịp thời xử lí.</li>
          </ul>
          <h5>2. 3 lưu ý quan trọng trong điều kiện thời tiết xấu</h5>
          <ol>
            <li><strong>Giảm tốc độ và tăng khoảng cách an toàn</strong> với các xe phía trước (lớn hơn quy tắc 3 giây thông thường).</li>
            <li><strong>Bật đèn chiếu sáng gần</strong> để tăng khả năng quan sát và giúp xe khác dễ nhận diện; mặc áo mưa gọn gàng không che khuất tầm nhìn.</li>
            <li><strong>Tránh phanh gấp hoặc đánh lái đột ngột</strong> để không bị trượt ngã; tránh đi sát xe tải lớn hoặc đi vào vùng ngập nước sâu.</li>
          </ol>
        </div>
      `
    },
    {
      id: "e3_3",
      group: "Dạng 3",
      groupTitle: "Ảnh hưởng của tốc độ trong ATGT (Bài 11)",
      topic: "t3",
      num: "Câu 3",
      prompt: "Ở khu vực cổng trường học, bệnh viện hoặc khu đông dân cư thường đặt biển báo hạn chế tốc độ tối đa (30 km/h hoặc 40 km/h) và gờ giảm tốc. Em hãy giải thích tác dụng của các quy định này và đề xuất 3 hành động cụ thể của học sinh để góp phần xây dựng văn hóa giao thông an toàn trước cổng trường.",
      checklist: [
        "Giải thích tác dụng biển báo & gờ giảm tốc: buộc giảm tốc độ, rút ngắn quãng đường phanh, bảo vệ người đi bộ/học sinh",
        "Đề xuất đủ 3 hành động cụ thể của học sinh trước cổng trường"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>1. Tác dụng của biển hạn chế tốc độ và gờ giảm tốc</h5>
          <p>Khu vực cổng trường, bệnh viện, khu đông dân cư có mật độ người qua lại cao và dễ có tình huống bất ngờ (học sinh chạy qua đường, bệnh nhân di chuyển chậm). Biển báo 30–40 km/h cùng gờ giảm tốc tạo tác động nhắc nhở trực tiếp buộc người lái <strong>giảm tốc độ</strong>, giúp <strong>rút ngắn quãng đường phanh</strong>, tăng thời gian quan sát và giảm mức độ nguy hiểm nếu không may xảy ra va chạm.</p>
          <h5>2. 3 hành động cụ thể của học sinh trước cổng trường</h5>
          <ol>
            <li><strong>Không tụ tập, đùa nghịch hay chạy ùa ra lòng đường</strong> trước cổng trường vào giờ tan học.</li>
            <li><strong>Qua đường đúng nơi quy định</strong> (vạch kẻ người đi bộ) và quan sát kĩ cả hai chiều xe trước khi sang đường.</li>
            <li><strong>Xuống xe dắt bộ qua cổng trường</strong>, đội mũ bảo hiểm đầy đủ khi đi xe đạp điện/ngồi sau xe máy và xếp xe gọn gàng, không gây ùn tắc.</li>
          </ol>
        </div>
      `
    },
    {
      id: "e3_4",
      group: "Dạng 3",
      groupTitle: "Ảnh hưởng của tốc độ trong ATGT (Bài 11)",
      topic: "t3",
      num: "Câu 4",
      prompt: "Nhiều bạn học sinh hiện nay có thói quen đi xe đạp hàng hai, hàng ba trên đường, vừa đi vừa sử dụng điện thoại hoặc đeo tai nghe nghe nhạc với âm lượng lớn. Phân tích mối nguy hiểm của các hành vi này liên quan đến tốc độ và khả năng phản xạ, từ đó đưa ra 3 quy tắc an toàn khi tham gia giao thông đường bộ.",
      checklist: [
        "Phân tích đi hàng hai, hàng ba: lấn chiếm lòng đường, dễ va quẹt khi xe tốc độ cao vượt qua",
        "Phân tích dùng điện thoại / đeo tai nghe: mất tập trung thị giác & thính giác, kéo dài thời gian phản xạ",
        "Đưa ra đủ 3 quy tắc an toàn giao thông đường bộ"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>1. Phân tích mối nguy hiểm liên quan đến tốc độ và phản xạ</h5>
          <ul>
            <li><strong>Đi xe đạp hàng hai, hàng ba:</strong> Chiếm phần lớn lòng đường, thu hẹp lối đi của các phương tiện cơ giới chạy tốc độ cao phía sau, rất dễ gây va chạm khi xe khác vượt qua hoặc khi gặp tình huống bất ngờ phải tách hàng gấp.</li>
            <li><strong>Vừa đi vừa dùng điện thoại:</strong> Làm phân tâm thị giác và giảm khả năng giữ thăng bằng (đặc biệt khi đi bằng một tay), làm tăng thời gian phản xạ trước các chướng ngại vật phía trước.</li>
            <li><strong>Đeo tai nghe âm lượng lớn:</strong> Làm người đi xe không nghe được âm thanh cảnh báo như tiếng còi xe, tiếng động cơ từ phía sau → phản xạ chậm trễ hoặc không kịp nhường đường khi xe chạy tốc độ cao tiến lại gần.</li>
          </ul>
          <h5>2. 3 quy tắc an toàn khi tham gia giao thông đường bộ</h5>
          <ol>
            <li><strong>Đi thành một hàng dọc</strong> sát lề đường bên phải, không dàn hàng ngang hay lạng lách.</li>
            <li><strong>Tuyệt đối không sử dụng điện thoại, không đeo tai nghe</strong> khi đang điều khiển phương tiện.</li>
            <li><strong>Tập trung quan sát, giữ tốc độ vừa phải</strong> và tuân thủ nghiêm hệ thống biển báo, đèn tín hiệu giao thông.</li>
          </ol>
        </div>
      `
    },
    {
      id: "e4_1",
      group: "Dạng 4",
      groupTitle: "Độ cao của âm – Âm trầm & Âm bổng (Bài 13)",
      topic: "t4",
      num: "Câu 1",
      prompt: "a) Độ cao của âm phụ thuộc như thế nào vào tần số dao động của nguồn âm? Hãy mô tả một thí nghiệm đơn giản (với thước thép đàn hồi hoặc dây đàn) để chứng tỏ điều đó.\nb) Trong 10 giây, một con ong vỗ cánh được 3300 lần, còn một con muỗi vỗ cánh được 6000 lần trong 10 giây. Tính tần số dao động cánh của mỗi con vật và cho biết tiếng vỗ cánh của con nào phát ra âm bổng hơn?",
      checklist: [
        "Nêu đúng: Tần số càng lớn âm càng cao (bổng), tần số càng nhỏ âm càng thấp (trầm)",
        "Mô tả được thí nghiệm với thước thép (độ dài phần nhô ra dài → dao động chậm → âm trầm; ngắn → dao động nhanh → âm bổng)",
        "Tính đúng f_ong = 3300 / 10 = 330 Hz",
        "Tính đúng f_muỗi = 6000 / 10 = 600 Hz",
        "Kết luận tiếng vỗ cánh con muỗi bổng hơn vì 600 Hz > 330 Hz"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Sự phụ thuộc của độ cao vào tần số & Thí nghiệm chứng minh</h5>
          <p><strong>Quy luật:</strong> Độ cao của âm phụ thuộc vào <strong>tần số dao động</strong> của nguồn âm: tần số càng lớn thì âm phát ra càng cao (bổng); tần số càng nhỏ thì âm phát ra càng thấp (trầm).</p>
          <p><strong>Thí nghiệm với thước thép đàn hồi:</strong></p>
          <ul>
            <li>Giữ chặt một đầu thước thép trên mặt bàn, để phần đầu thước nhô ra ngoài mép bàn.</li>
            <li><em>Lần 1:</em> Để phần thước nhô ra <strong>dài</strong> (khoảng 20 cm), ấn nhẹ rồi buông tay. Quan sát thấy đầu thước dao động chậm (tần số nhỏ) và nghe thấy âm phát ra <strong>trầm</strong>.</li>
            <li><em>Lần 2:</em> Rút ngắn phần thước nhô ra (khoảng 10 cm), ấn nhẹ tương tự. Quan sát thấy đầu thước dao động nhanh hơn (tần số lớn) và nghe thấy âm phát ra <strong>cao (bổng) hơn</strong>.</li>
          </ul>
          <h5>b) Tính tần số vỗ cánh của ong và muỗi</h5>
          <ul>
            <li>Tần số dao động cánh của con ong: <code>f<sub>ong</sub> = N / t = 3300 / 10 = <strong>330 Hz</strong></code>.</li>
            <li>Tần số dao động cánh của con muỗi: <code>f<sub>muỗi</sub> = N / t = 6000 / 10 = <strong>600 Hz</strong></code>.</li>
            <li>Vì <code>f<sub>muỗi</sub> (600 Hz) &gt; f<sub>ong</sub> (330 Hz)</code> nên <strong>tiếng vỗ cánh của con muỗi phát ra âm bổng hơn</strong>.</li>
          </ul>
        </div>
      `
    },
    {
      id: "e4_2",
      group: "Dạng 4",
      groupTitle: "Độ cao của âm – Âm trầm & Âm bổng (Bài 13)",
      topic: "t4",
      num: "Câu 2",
      prompt: "a) Giải thích vì sao khi vặn cho dây đàn guitar căng hơn thì âm thanh phát ra lại cao (bổng) hơn khi dây đàn chùng?\nb) Một vật A dao động với tần số 150 Hz, vật B thực hiện được 2400 dao động trong 1 phút. Vật nào dao động nhanh hơn? Âm do vật nào phát ra trầm hơn? Vì sao?",
      checklist: [
        "Giải thích dây đàn căng hơn → dao động nhanh hơn → tần số lớn hơn → âm bổng hơn",
        "Đổi đúng 1 phút = 60 giây",
        "Tính đúng f_B = 2400 / 60 = 40 Hz",
        "Kết luận: Vật A dao động nhanh hơn (150 Hz > 40 Hz); Vật B phát ra âm trầm hơn (tần số nhỏ hơn)"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) Giải thích về dây đàn guitar</h5>
          <p>Khi vặn cho dây đàn guitar căng hơn, lực căng dây tăng lên làm cho dây <strong>dao động nhanh hơn</strong> trong mỗi giây (tức <strong>tần số dao động lớn hơn</strong>) so với khi dây đàn chùng. Vì tần số càng lớn thì âm càng cao nên âm thanh phát ra cao (bổng) hơn.</p>
          <h5>b) So sánh vật A và vật B</h5>
          <ul>
            <li>Tần số dao động của vật A: <code>f<sub>A</sub> = 150 Hz</code>.</li>
            <li>Đổi thời gian của vật B: <code>t = 1 phút = 60 giây</code>.</li>
            <li>Tần số dao động của vật B: <code>f<sub>B</sub> = N / t = 2400 / 60 = <strong>40 Hz</strong></code>.</li>
            <li><strong>So sánh:</strong> Vì <code>f<sub>A</sub> (150 Hz) &gt; f<sub>B</sub> (40 Hz)</code> nên:
              <br>• <strong>Vật A dao động nhanh hơn</strong> (thực hiện 150 dao động/giây so với 40 dao động/giây).
              <br>• <strong>Âm do vật B phát ra trầm hơn</strong> vì tần số dao động của vật B nhỏ hơn.</li>
          </ul>
        </div>
      `
    },
    {
      id: "e4_3",
      group: "Dạng 4",
      groupTitle: "Độ cao của âm – Âm trầm & Âm bổng (Bài 13)",
      topic: "t4",
      num: "Câu 3",
      prompt: "a) Trên màn hình máy dao động kí thu được hai đồ thị sóng âm trong cùng một khoảng thời gian: Đồ thị (1) có số đỉnh sóng nhiều gấp đôi đồ thị (2). Âm nào phát ra bổng hơn? Giải thích.\nb) Cho các nguồn âm sau kèm theo tần số dao động: Tiếng trống cái (80 Hz); Tiếng sáo trúc (1100 Hz); Tiếng nam giới nói chuyện (130 Hz); Tiếng chuông gió (2500 Hz). Hãy sắp xếp các âm trên theo thứ tự từ trầm nhất đến bổng nhất và giải thích cơ sở sắp xếp.",
      checklist: [
        "Kết luận âm ở đồ thị (1) bổng hơn",
        "Giải thích: cùng khoảng thời gian, số đỉnh sóng gấp đôi ⇒ tần số gấp đôi ⇒ âm cao (bổng) hơn",
        "Sắp xếp đúng thứ tự: Trống cái (80 Hz) → Nam giới nói chuyện (130 Hz) → Sáo trúc (1100 Hz) → Chuông gió (2500 Hz)",
        "Giải thích cơ sở: tần số tăng dần thì độ cao của âm tăng dần (từ trầm đến bổng)"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) So sánh hai đồ thị sóng âm</h5>
          <p><strong>Âm của đồ thị (1) phát ra bổng hơn.</strong></p>
          <p><em>Giải thích:</em> Trong cùng một khoảng thời gian, đồ thị (1) có số đỉnh sóng nhiều gấp đôi đồ thị (2) chứng tỏ số dao động trong 1 giây (<strong>tần số dao động</strong>) của âm (1) lớn gấp đôi âm (2). Vì tần số càng lớn thì âm càng cao nên âm (1) phát ra bổng hơn.</p>
          <h5>b) Sắp xếp thứ tự từ trầm nhất đến bổng nhất</h5>
          <ol>
            <li><strong>Tiếng trống cái (80 Hz)</strong> — trầm nhất</li>
            <li><strong>Tiếng nam giới nói chuyện (130 Hz)</strong></li>
            <li><strong>Tiếng sáo trúc (1100 Hz)</strong></li>
            <li><strong>Tiếng chuông gió (2500 Hz)</strong> — bổng nhất</li>
          </ol>
          <p><strong>Cơ sở sắp xếp:</strong> Độ cao của âm phụ thuộc thuận vào tần số dao động (80 Hz &lt; 130 Hz &lt; 1100 Hz &lt; 2500 Hz). Tần số càng nhỏ thì âm càng trầm, tần số càng lớn thì âm càng bổng.</p>
        </div>
      `
    },
    {
      id: "e4_4",
      group: "Dạng 4",
      groupTitle: "Độ cao của âm – Âm trầm & Âm bổng (Bài 13)",
      topic: "t4",
      num: "Câu 4",
      prompt: "a) Khi dùng dùi gõ vào hai ống tre có chiều dài khác nhau (ống A dài 40 cm, ống B dài 20 cm), người ta thấy ống B phát ra âm bổng hơn ống A. Hãy so sánh tần số dao động của cột không khí bên trong hai ống tre này.\nb) Một lá thép mỏng dao động thực hiện được 450 dao động trong 15 giây. Tính tần số dao động của lá thép. Nếu điều chỉnh cho lá thép dao động với tần số 15 Hz thì âm phát ra thay đổi như thế nào (trầm hơn hay bổng hơn) và tai người có nghe được âm này không? Biết tai người nghe được âm có tần số từ 20 Hz đến 20 000 Hz.",
      checklist: [
        "So sánh đúng: tần số dao động cột không khí ống B lớn hơn ống A (f_B > f_A)",
        "Tính đúng tần số lá thép: f = 450 / 15 = 30 Hz",
        "Nhận xét đúng khi giảm xuống 15 Hz: âm phát ra trầm hơn (15 Hz < 30 Hz)",
        "Kết luận đúng: tai người KHÔNG nghe được vì 15 Hz < 20 Hz (nằm ngoài ngưỡng nghe 20 Hz – 20 000 Hz)"
      ],
      solutionHtml: `
        <div class="sol-block">
          <h5>a) So sánh tần số của hai ống tre</h5>
          <p>Vì ống B (dài 20 cm) phát ra âm bổng hơn ống A (dài 40 cm), mà âm phát ra càng bổng thì tần số dao động của nguồn âm càng lớn nên <strong>tần số dao động của cột không khí bên trong ống B lớn hơn ống A</strong> (<code>f<sub>B</sub> &gt; f<sub>A</sub></code>).</p>
          <h5>b) Tính tần số lá thép và xét ngưỡng nghe</h5>
          <ul>
            <li>Tần số dao động của lá thép: <code>f = N / t = 450 / 15 = <strong>30 Hz</strong></code>.</li>
            <li>Nếu điều chỉnh tần số còn <code>15 Hz</code> (giảm từ 30 Hz xuống 15 Hz): tần số nhỏ hơn nên âm phát ra <strong>trầm hơn</strong>.</li>
            <li><strong>Tai người không nghe được âm này</strong> vì tần số <code>15 Hz &lt; 20 Hz</code>, nằm dưới giới hạn nghe được của tai người (<code>20 Hz – 20 000 Hz</code>; đây là hạ âm).</li>
          </ul>
        </div>
      `
    }
  ]
};

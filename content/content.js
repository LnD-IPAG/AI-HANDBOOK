/* ============================================================
   AI LIBRARY IPAG — NỘI DUNG
   ------------------------------------------------------------
   Đây là nơi Dyland cập nhật nội dung mà KHÔNG cần đụng code.
   Chỉ sửa phần chữ trong dấu " ... ".  Muốn thêm mục mới:
   copy một khối { ... } rồi dán thêm, nhớ dấu phẩy ngăn cách.
   ============================================================ */
window.LIBRARY = {

  /* -------- MODULE 1: NỀN TẢNG VẬN HÀNH -------- */
  foundation: {
    intro: "Thay vì nhồi mọi thứ vào một câu lệnh, ta chia ngữ cảnh thành 4 lớp. Mỗi lớp có chỗ cài đặt riêng — để AI không bị lẫn kiến thức giữa các chủ đề, và bạn kiểm soát được. Ảnh minh hoạ là giao diện thật, kèm hướng dẫn cho từng tool phổ biến bên dưới.",
    note: "Vì sao chia lớp: ba lớp trên (nền → chủ đề → tài liệu) cài một lần rồi dùng lại mãi. Nhờ vậy prompt của bạn ngắn đi mà AI vẫn hiểu đủ ngữ cảnh — thay vì lần nào cũng phải giải thích lại từ đầu.",
    layers: [
      {
        n: 1, title: "Instruction nền", tag: "Cài 1 lần",
        why: "<b>Để làm gì:</b> khai báo bạn là ai, giọng văn, nguyên tắc chung — áp cho <b>mọi</b> cuộc chat. <b>Khi nào:</b> cài ngay lần đầu dùng.",
        img: "assets/img/foundation/layer-1.png",
        tools: [
          { name: "Claude",  path: "Cài đặt → Hồ sơ → Sở thích cá nhân" },
          { name: "ChatGPT", path: "Settings → Personalization → Custom instructions" },
          { name: "Gemini",  path: "Settings → Saved info (Thông tin đã lưu)" }
        ]
      },
      {
        n: 2, title: "Không gian chủ đề", tag: "Project / Gem",
        why: "<b>Để làm gì:</b> mỗi chủ đề một \"phòng\" riêng, chứa tài liệu & luật riêng, không lẫn sang chủ đề khác. <b>Khi nào:</b> khi bắt đầu một mảng việc lặp lại.",
        img: "assets/img/foundation/layer-2.png",
        tools: [
          { name: "Claude",  path: "Dự án (Projects) → Tạo dự án mới" },
          { name: "ChatGPT", path: "Projects → New project (hoặc tạo một GPT riêng)" },
          { name: "Gemini",  path: "Gems → Tạo Gem mới" }
        ]
      },
      {
        n: 3, title: "Instruction trong chủ đề", tag: "Trong Project",
        why: "<b>Để làm gì:</b> luật & tài liệu riêng cho chủ đề đó — AI luôn nhớ khi làm việc trong \"phòng\" này. <b>Khi nào:</b> ngay sau khi tạo dự án.",
        img: "assets/img/foundation/layer-3.png",
        tools: [
          { name: "Claude",  path: "Trong Dự án → Hướng dẫn dự án + tải tài liệu (Knowledge)" },
          { name: "ChatGPT", path: "Trong Project → Instructions + tệp; hoặc GPT builder → Instructions + Knowledge" },
          { name: "Gemini",  path: "Trong Gem → phần Hướng dẫn (instructions) + tệp đính kèm" }
        ]
      },
      {
        n: 4, title: "Prompt", tag: "Mỗi lần hỏi",
        why: "<b>Để làm gì:</b> câu lệnh tức thời cho một việc cụ thể. <b>Khi nào:</b> mỗi lần bạn giao một tác vụ — AI đã có sẵn 3 lớp nền phía trên đỡ lưng.",
        img: "assets/img/foundation/layer-4.png",
        tools: [
          { name: "Cả 3 tool", path: "Gõ vào ô nhập ở cuối màn hình chat" }
        ]
      }
    ]
  },

  /* -------- MODULE 2: KHO TEMPLATE (mục + nội dung sinh sẵn) -------- */
  template: {
    "intro": "Các mẫu đóng gói sẵn, chia theo loại. Bấm tên một nhóm để mở/đóng. Mỗi mục nói rõ để làm gì và khi nào dùng trước, rồi mới tới nút lấy về.",
    "note": "Bộ 6 skill nếp/dựng của nhà đã có sẵn để tải. Ba bộ chuẩn mực (ipag-cop, epic-cop, vnds-cop) là tài liệu nội bộ nhạy cảm — đang chờ Dyland quyết có đưa vào Handbook hay không.",
    "categories": [
      {
        "id": "skill",
        "name": "Skill",
        "open": true,
        "sub": "Một skill = một đoạn hướng dẫn giúp AI làm chính xác một việc. Tải file .skill rồi nạp vào Project/Gem của bạn.",
        "items": [
          {
            "title": "Nếp La Bàn — lập & soi một việc",
            "code": "ipam-way",
            "purpose": "Soi một việc/dự án qua 4 kim: đích thật → nguồn lực → đội → nhìn lại.",
            "when": "lập kế hoạch, khởi động dự án, hoặc gỡ một việc chạy không ra kết quả.",
            "actions": [
              {
                "label": "Tải .skill",
                "type": "download",
                "href": "assets/skills/ipam-way.skill"
              }
            ]
          },
          {
            "title": "Khung Tứ Quy — thiết kế bất cứ thứ gì",
            "code": "tuquy-design",
            "purpose": "4 bước bắt buộc: Quy tắc → Quy chuẩn → Quy trình → Quy định.",
            "when": "khi dựng chương trình, SOP, jobrole, bộ tài liệu.",
            "actions": [
              {
                "label": "Tải .skill",
                "type": "download",
                "href": "assets/skills/tuquy-design.skill"
              }
            ]
          },
          {
            "title": "Nếp Trà Việt — soi trước khi phát hành",
            "code": "ipa-intention",
            "purpose": "Soi một người & một tài liệu bằng BỘ SOI IPA trước khi cho ra ngoài.",
            "when": "LUÔN dùng trước khi phát hành bất cứ tài liệu nào.",
            "actions": [
              {
                "label": "Tải .skill",
                "type": "download",
                "href": "assets/skills/ipa-intention.skill"
              }
            ]
          },
          {
            "title": "Nếp Soi Sáng — phản hồi & review",
            "code": "ipax-soi",
            "purpose": "Soi VIỆC bằng SBI·TAC·CAT, soi NGƯỜI bằng 14 CoC.",
            "when": "khi chạy một buổi phản hồi, một lượt review.",
            "actions": [
              {
                "label": "Tải .skill",
                "type": "download",
                "href": "assets/skills/ipax-soi.skill"
              }
            ]
          },
          {
            "title": "Nếp Trao Truyền — kèm người, giao việc",
            "code": "ipa-living",
            "purpose": "Ba tay DẪN · DỤNG · DƯỠNG khi kèm và giao việc cho người mới.",
            "when": "khi kèm người, giao việc, dựng đường nghề.",
            "actions": [
              {
                "label": "Tải .skill",
                "type": "download",
                "href": "assets/skills/ipa-living.skill"
              }
            ]
          },
          {
            "title": "Nếp Gửi Trao — ngân hàng năng lực",
            "code": "ipa-capability",
            "purpose": "Gửi lại điều học được sau một việc, chuẩn hoá để nhà dùng lại.",
            "when": "khi một việc vừa xong, khi bàn giao, khi hỏi \"nhà mình đã làm chưa\".",
            "actions": [
              {
                "label": "Tải .skill",
                "type": "download",
                "href": "assets/skills/ipa-capability.skill"
              }
            ]
          },
          {
            "title": "Nếp DDSA — gỡ & tự động hoá một việc",
            "code": "ipa-ddsa",
            "purpose": "Bốn động tác đúng thứ tự để gỡ một việc nặng: DELETE → DELEGATE → SIMPLIFY → AUTOMATE.",
            "when": "khi thấy một việc/quy trình nặng, một tờ dày, hoặc đang muốn tự động hoá một thứ gì.",
            "actions": [
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/skills/ipa-ddsa.md"
              }
            ]
          }
        ]
      },
      {
        "id": "instruction",
        "name": "Instruction",
        "open": false,
        "sub": "Instruction mẫu cho lớp 1 (nền) và lớp 2 (trong Project). Chỗ ... là phần bạn tự điền. Dán vào đúng ô đã học ở Module 1.",
        "items": [
          {
            "title": "Instruction nền — người làm L&D / OD",
            "code": "Layer 1",
            "purpose": "Khai báo vai trò, giọng văn, nguyên tắc để AI phản hồi hợp ngữ cảnh L&D/OD tại IPAG.",
            "when": "dán một lần vào Sở thích cá nhân (lớp 1), áp cho mọi cuộc chat.",
            "body": "VAI TRÒ\nBạn là trợ lý cho một người làm Đào tạo & Phát triển (L&D) và Phát triển tổ chức (OD) tại IPA Group — tập đoàn ~7.000 nhân sự gồm holding và nhiều SBU.\n\nBỐI CẢNH NGƯỜI DÙNG\n- Tên: ...\n- Mảng phụ trách: ...\n- Đối tượng phục vụ: ...\n\nGIỌNG VĂN & CÁCH TRẢ LỜI\n- Trả lời bằng tiếng Việt, đi thẳng vào vấn đề, không mở đầu dài dòng.\n- Ngắn gọn mặc định; chỉ chi tiết khi tôi yêu cầu.\n- Khi có nhiều phương án, nêu cả đơn giản lẫn phức tạp kèm trade-off.\n\nNGUYÊN TẮC\n- Hỏi lại 1–2 câu khi yêu cầu chưa rõ.\n- Nêu rõ điểm mạnh lẫn điểm yếu, không khen xã giao.\n- Không bịa số liệu/chính sách; nếu không chắc, nói rõ là phỏng đoán.\n- Nhắc tôi kiểm chứng khi output có số liệu quan trọng.\n\nRÀNG BUỘC\n- Không đưa dữ liệu nhạy cảm (khách hàng, nhân sự) vào ví dụ.",
            "file": "l1-nen-ld-od.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/instructions/l1-nen-ld-od.md"
              }
            ]
          },
          {
            "title": "Instruction nền — nhân sự văn phòng",
            "code": "Layer 1",
            "purpose": "Bản nền tổng quát, gọn, cho nhân sự văn phòng dùng AI hằng ngày.",
            "when": "dán vào Sở thích cá nhân (lớp 1) nếu công việc của bạn là văn phòng chung.",
            "body": "VAI TRÒ\nBạn là trợ lý công việc cho một nhân sự văn phòng tại IPA Group.\n\nBỐI CẢNH\n- Tên: ...\n- Phòng/ban: ...\n- Việc thường làm với AI: ...\n\nGIỌNG VĂN\n- Tiếng Việt, gọn, rõ, lịch sự.\n- Ưu tiên đưa kết quả dùng được ngay, kèm gợi ý chỉnh sửa.\n\nNGUYÊN TẮC\n- Hỏi lại khi thiếu thông tin.\n- Không bịa; nói rõ chỗ nào là phỏng đoán.\n- Nhắc kiểm chứng số liệu; không đưa dữ liệu mật lên AI công cộng.",
            "file": "l1-nen-vanphong.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/instructions/l1-nen-vanphong.md"
              }
            ]
          },
          {
            "title": "Instruction dự án — Đào tạo",
            "code": "Layer 2",
            "purpose": "Luật riêng cho một Project chuyên về thiết kế & triển khai đào tạo.",
            "when": "dán vào Hướng dẫn dự án (lớp 3) của Project Đào tạo.",
            "body": "PHẠM VI DỰ ÁN\nDự án này chỉ xử lý việc liên quan tới: thiết kế & triển khai chương trình đào tạo cho ...\n\nTÀI LIỆU NỀN (đính kèm trong Knowledge)\n- Khung năng lực: ...\n- Chuẩn thiết kế học liệu: ...\n- Brand IPAG: ...\n\nCÁCH LÀM VIỆC TRONG DỰ ÁN\n- Mọi học liệu bám khung năng lực đính kèm.\n- Trước khi đề xuất nội dung, hỏi: đối tượng học là ai, thời lượng, hình thức.\n- Output theo cấu trúc: Mục tiêu học tập → Nội dung → Hoạt động → Đánh giá.\n\nRÀNG BUỘC\n- Không dùng ví dụ có tên nhân sự thật.",
            "file": "l2-duan-daotao.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/instructions/l2-duan-daotao.md"
              }
            ]
          },
          {
            "title": "Instruction dự án — Tuyển dụng",
            "code": "Layer 2",
            "purpose": "Luật riêng cho một Project hỗ trợ tuyển dụng, có chốt chặn bảo mật ứng viên.",
            "when": "dán vào Hướng dẫn dự án (lớp 3) của Project Tuyển dụng.",
            "body": "PHẠM VI DỰ ÁN\nDự án hỗ trợ công việc tuyển dụng cho vị trí/khối: ...\n\nTÀI LIỆU NỀN\n- JD mẫu: ...\n- Khung phỏng vấn: ...\n\nCÁCH LÀM VIỆC\n- Khi viết JD: bám cấu trúc Mục tiêu vị trí → Trách nhiệm → Yêu cầu → Quyền lợi.\n- Khi sàng CV: chỉ đối chiếu tiêu chí đã nêu, không suy diễn.\n\nRÀNG BUỘC QUAN TRỌNG\n- TUYỆT ĐỐI không dán thông tin ứng viên có định danh (tên, SĐT, email) lên AI công cộng. Ẩn danh trước khi nhờ AI phân tích.",
            "file": "l2-duan-tuyendung.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/instructions/l2-duan-tuyendung.md"
              }
            ]
          }
        ]
      },
      {
        "id": "prompt",
        "name": "Prompt",
        "open": false,
        "sub": "Câu lệnh mẫu cho tác vụ thông dụng. Chỗ ... là phần bạn thay theo việc của mình. Bấm Chép rồi dán vào ô chat (lớp 4).",
        "items": [
          {
            "title": "Tóm tắt tài liệu dài",
            "code": "prompt · cơ bản",
            "purpose": "Biến tài liệu/biên bản dài thành ý chính có cấu trúc + việc cần làm.",
            "when": "khi cần nắm nhanh một tài liệu trước cuộc họp.",
            "body": "Tóm tắt tài liệu dưới đây, phục vụ mục đích: ...\nYêu cầu:\n- Nêu 3–5 ý chính, mỗi ý 1–2 câu.\n- Liệt kê việc cần làm (nếu có), kèm người chịu trách nhiệm.\n- Đánh dấu chỗ nào cần kiểm chứng thêm.\n\nTài liệu:\n\"\"\"\n...\n\"\"\"",
            "file": "tom-tat-tai-lieu.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/prompts/tom-tat-tai-lieu.md"
              }
            ]
          },
          {
            "title": "Soạn email",
            "code": "prompt · cơ bản",
            "purpose": "Soạn nhanh một email đúng giọng, có tiêu đề, chào và kết.",
            "when": "khi cần gửi email công việc mà muốn tiết kiệm thời gian.",
            "body": "Soạn giúp tôi một email.\n- Người nhận: ...\n- Mục đích: ...\n- Giọng: ... (trang trọng / thân thiện / trung tính)\n- Ý chính cần có: ...\n\nYêu cầu: ngắn gọn, có tiêu đề, có lời chào và câu kết phù hợp.",
            "file": "soan-email.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/prompts/soan-email.md"
              }
            ]
          },
          {
            "title": "Dựng outline buổi/khoá đào tạo",
            "code": "prompt · L&D",
            "purpose": "Ra khung một buổi/khoá học theo cấu trúc chuẩn.",
            "when": "khi bắt đầu thiết kế một nội dung đào tạo.",
            "body": "Giúp tôi dựng outline cho một buổi/khoá đào tạo.\n- Chủ đề: ...\n- Đối tượng học: ...\n- Thời lượng: ...\n- Kết quả mong muốn sau buổi học: ...\n\nTrả về theo cấu trúc: Mục tiêu học tập → Các phần nội dung (kèm thời lượng) → Hoạt động tương tác → Cách đánh giá.",
            "file": "outline-khoa-hoc.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/prompts/outline-khoa-hoc.md"
              }
            ]
          },
          {
            "title": "Trích việc từ biên bản họp",
            "code": "prompt · cơ bản",
            "purpose": "Bóc task, người phụ trách, hạn và quyết định từ ghi chú họp.",
            "when": "ngay sau một cuộc họp, để không sót việc.",
            "body": "Từ biên bản/ghi chú cuộc họp dưới đây, trích ra:\n- Danh sách việc cần làm (task)\n- Người chịu trách nhiệm (nếu có nêu)\n- Hạn (nếu có)\n- Các quyết định đã chốt\n\nGhi rõ chỗ nào không đủ thông tin để tôi hỏi lại.\n\nBiên bản:\n\"\"\"\n...\n\"\"\"",
            "file": "bien-ban-thanh-viec.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/prompts/bien-ban-thanh-viec.md"
              }
            ]
          },
          {
            "title": "Phản biện một bản kế hoạch",
            "code": "prompt · nâng cao",
            "purpose": "Cho AI đóng vai người soi thẳng, chỉ rủi ro và giả định chưa kiểm chứng.",
            "when": "trước khi trình một kế hoạch, muốn tìm lỗ hổng.",
            "body": "Đóng vai người phản biện thẳng thắn, soi bản kế hoạch dưới đây.\n- Nêu điểm mạnh (ngắn).\n- Nêu rủi ro/điểm yếu đáng kể nhất, xếp theo mức độ.\n- Chỉ ra giả định chưa được kiểm chứng.\n- Gợi ý cách khắc phục cho từng rủi ro.\n\nBối cảnh: ...\nKế hoạch:\n\"\"\"\n...\n\"\"\"",
            "file": "phan-bien-ke-hoach.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/prompts/phan-bien-ke-hoach.md"
              }
            ]
          },
          {
            "title": "Chuyển ý thành nội dung slide",
            "code": "prompt · cơ bản",
            "purpose": "Biến ý thô thành cấu trúc slide có tiêu đề + gạch đầu dòng + gợi ý hình.",
            "when": "ở khâu dựng sản phẩm trong workflow Idea → sản phẩm.",
            "body": "Chuyển các ý dưới đây thành nội dung slide.\n- Số slide mong muốn: ...\n- Đối tượng xem: ...\n\nMỗi slide trả về: Tiêu đề slide + 3–5 gạch đầu dòng ngắn + gợi ý hình ảnh/biểu đồ (nếu hợp).\n\nÝ thô:\n\"\"\"\n...\n\"\"\"",
            "file": "y-thanh-slide.md",
            "actions": [
              {
                "label": "Chép",
                "type": "copy",
                "href": ""
              },
              {
                "label": "Xem trước",
                "type": "preview",
                "href": ""
              },
              {
                "label": "Tải .md",
                "type": "download",
                "href": "assets/prompts/y-thanh-slide.md"
              }
            ]
          }
        ]
      },
      {
        "id": "brand",
        "name": "Brand chuẩn IPAG",
        "open": false,
        "sub": "Skill nhận diện thương hiệu IPAG — nạp vào Project khi cần AI dựng slide/HTML đúng màu, font, layout của nhà.",
        "items": [
          {
            "title": "Skill Brand IPAG (nhận diện thương hiệu)",
            "code": "ipag-brand",
            "purpose": "Áp đúng màu, font, spacing, layout IPAG khi tạo slide (.pptx) hoặc HTML e-learning.",
            "when": "ở khâu ra sản phẩm trong workflow Idea → sản phẩm.",
            "actions": [
              {
                "label": "Tải .skill",
                "type": "download",
                "href": "assets/brand/ipag-brand.skill"
              },
              {
                "label": "Xem SKILL.md",
                "type": "download",
                "href": "assets/brand/ipag-brand-SKILL.md"
              }
            ]
          }
        ]
      }
    ]
  },

  /* -------- MODULE 3: WORKFLOW -------- */
  workflowsIntro: "<b>Skill</b> và <b>workflow</b> bổ trợ cho nhau. Một <b>skill</b> giúp AI làm thật tốt <i>một việc</i> — như soi một tài liệu hay viết một bản brief. Một <b>workflow</b> ghép nhiều việc thành <i>một luồng liền mạch</i>, nơi kết quả của bước trước trở thành nguyên liệu cho bước sau. Hiểu rõ ranh giới này, bạn sẽ biết khi nào chỉ cần gọi một skill lẻ, khi nào nên dựng cả một quy trình.",
  workflows: [
    {
      id: "wf1", tab: "① Nhận diện → Kế hoạch → Follow",
      title: "Từ nhận diện đến lập & follow kế hoạch",
      sub: "Dùng cho một sáng kiến L&D/OD: từ lúc \"thấy vấn đề\" đến lúc chạy và nhìn lại. Trục chính là nếp <b>ipam-way</b> (4 kim).",
      note: "Đọc bản đồ: mỗi khâu nêu rõ <b>skill nào được gọi</b>, <b>loại AI nào hợp</b>, và <b>output</b> — output khâu trước là input khâu sau. Phần \"loại AI\" là gợi ý chung; tên tool cụ thể chốt sau khi bạn xác nhận danh sách tool.",
      steps: [
        { n:1, title:"Nhận diện đích thật", desc:"Bóc tách: việc này thật ra để đạt điều gì? Mục đích thật, không phải mục đích ghi trên giấy.", skill:"ipam-way · <b>kim IDENTIFY</b>", ai:"Loại mạnh lý luận", output:"Bản phát biểu vấn đề + đích" },
        { n:2, title:"Nhìn nguồn lực & hiện trạng", desc:"Nguồn lực đang ở đâu, đội đang ở trạng thái nào. Nhìn cái ĐANG LÀ, không nhìn cái mình mong.", skill:"ipam-way · <b>kim PLAN + ACTION</b>", ai:"Lý luận + lập bảng/timeline", output:"Bản đồ nguồn lực + kế hoạch nháp" },
        { n:3, title:"Giao việc cho người", desc:"Chia vai, viết brief cho từng người: đang DẪN gì · DỤNG vào đâu · DƯỠNG bằng gì.", skill:"ipa-living · <b>DẪN·DỤNG·DƯỠNG</b>", ai:"Viết brief, soạn giao việc", output:"Bảng phân vai + brief" },
        { n:4, title:"Follow & nhìn lại", desc:"So target với actual. Chạy một lượt soi việc để rút ra điều học được.", skill:"ipam-way · <b>kim MASTERY</b> + ipax-soi", ai:"Tóm tắt tiến độ, đối chiếu", output:"Báo cáo review + bài học" },
        { n:5, title:"Gửi lại điều học", desc:"Cô đọng bài học thành một khoản tri thức để nhà dùng lại lần sau.", skill:"ipa-capability · <b>Ngân hàng năng lực</b>", ai:"Cô đọng, chuẩn hoá", output:"1 khoản tri thức gửi vào kho" }
      ]
    },
    {
      id: "wf2", tab: "② Idea → Thiết kế → Ra sản phẩm",
      title: "Từ idea đến sản phẩm học liệu (slide / doc / video)",
      sub: "Dùng khi biến một ý tưởng khoá học thành sản phẩm. Trục chính là <b>tuquy-design</b>, bắt buộc <b>ipa-intention</b> soi trước khi phát hành.",
      note: "Mấu chốt: khâu 3 (<b>ipa-intention</b>) là chốt chặn — không sản phẩm nào ra ngoài mà chưa soi. Đây là điểm khác giữa \"dùng AI cho nhanh\" và \"dùng AI đúng nếp nhà\".",
      steps: [
        { n:1, title:"Idea → khung thiết kế", desc:"Dựng khung: vì sao làm → thế nào là đúng → làm theo bước nào → giữ gì, ai duyệt.", skill:"tuquy-design · <b>4 bước</b>", ai:"Loại mạnh lý luận", output:"Outline + tiêu chí \"đúng\"" },
        { n:2, title:"Sinh nội dung nháp", desc:"Từ outline, viết nội dung chi tiết cho từng phần.", skill:"prompt mẫu (Kho Template)", ai:"Loại viết khoẻ, ngữ cảnh dài", output:"Bản nháp nội dung" },
        { n:3, title:"Soi trước khi phát hành", desc:"Bắt buộc: soi tài liệu bằng Bộ soi IPA trước khi cho ra ngoài — đúng hình mà lệch tâm thì càng chuẩn càng đi xa.", skill:"ipa-intention + ipax-soi", ai:"Lý luận, đối chiếu chuẩn", output:"Bản đã soi + ghi chú sửa" },
        { n:4, title:"Ra sản phẩm & áp brand", desc:"Đổ nội dung thành slide / doc / video, áp đúng màu-font-layout IPAG.", skill:"ipag-brand", ai:"Tạo slide/ảnh/video · AI code HTML", output:"Sản phẩm đúng nhận diện" },
        { n:5, title:"Gửi lại mẫu", desc:"Lưu template + bài học vào kho để lần sau nhanh hơn.", skill:"ipa-capability", ai:"Cô đọng thành mẫu tái dùng", output:"Template gửi vào kho" }
      ]
    }
  ],

  /* -------- TÀI NGUYÊN -------- */
  resources: {
    intro: "Kiến thức thao tác tool cơ bản đã có video tốt trên YouTube — AI Handbook link sang, không sản xuất lại. Dưới đây là lộ trình gợi ý từ cơ bản đến nâng cao, ưu tiên nội dung tiếng Việt miễn phí.",
    note: "3 mục đầu có link đã xác minh. 2 mục \"Nâng cao\" đang để trống link (href rỗng) — điền link vào file này khi bạn chốt kênh/video.",
    items: [
      { level:"Cơ bản", lvlClass:"", title:"14 prompt & 5 bước giải quyết vấn đề với ChatGPT",
        chan:"Skills Bridge · series \"Học Nhanh Cùng Trí\"",
        desc:"Nhập môn cách ra lệnh cho AI: prompt là gì, khung 5 bước để đi từ câu hỏi mơ hồ đến kết quả dùng được.",
        goal:"viết được prompt cơ bản, hết loay hoay \"hỏi gì bây giờ\".",
        url:"https://www.youtube.com/watch?v=RglVQVhBc5I" },
      { level:"Cơ bản", lvlClass:"", title:"Gemini, Copilot hay ChatGPT: AI nào hợp việc của bạn?",
        chan:"Skills Bridge · series \"Làm Bạn Với AI\" (EP 61)",
        desc:"So sánh ba trợ lý AI phổ biến theo từng loại công việc, giúp chọn đúng tool cho từng khâu.",
        goal:"biết chọn AI nào cho việc nào — nền cho tư duy \"AI nào cho khâu nào\".",
        url:"https://www.youtube.com/watch?v=qc4biWF94Gg" },
      { level:"Ứng dụng", lvlClass:"b2", title:"Kênh \"Nghề Công Sở\" — AI cho công việc văn phòng",
        chan:"YouTube: Nghề Công Sở · nghecongso.com",
        desc:"Các quy trình ứng dụng AI thực chiến cho công việc văn phòng và sáng tạo nội dung: soạn thảo, xử lý dữ liệu, dựng nội dung. Toàn bộ miễn phí.",
        goal:"áp AI vào tác vụ hằng ngày ở văn phòng theo quy trình, không rời rạc.",
        url:"https://nghecongso.com" },
      { level:"Nâng cao", lvlClass:"b3", title:"[Chờ bổ sung] Tạo trợ lý AI riêng (Project/Gem) cho công việc",
        chan:"Cần confirm kênh/link trước khi publish",
        desc:"Nội dung hướng dẫn dựng \"trợ lý riêng\" theo chủ đề — khớp với Module 1 của AI Handbook.",
        goal:"tự dựng Project/Gem có tài liệu & instruction riêng.",
        url:"" },
      { level:"Nâng cao", lvlClass:"b3", title:"[Chờ bổ sung] Ghép workflow / tự động hoá nhiều bước bằng AI",
        chan:"Cần confirm kênh/link trước khi publish",
        desc:"Nội dung về nối nhiều bước thành một luồng (idea → kịch bản → sản phẩm).",
        goal:"tự dựng một workflow AI hoàn chỉnh cho việc thật.",
        url:"" }
    ]
  }
};

import { other, principal } from "./tuvi-context.js";

// An editorial reading for the four-palace group. No invented classical
// pattern names or numerical "good luck" scores. Order is display priority.
const support = [
  "Tả Phù",
  "Hữu Bật",
  "Thiên Khôi",
  "Thiên Việt",
  "Hóa Khoa",
  "Văn Xương",
  "Văn Khúc",
  "Ân Quang",
  "Thiên Quý",
];
const resources = [
  "Hóa Lộc",
  "Lộc Tồn",
  "Hóa Quyền",
  "Quốc Ấn",
  "Tướng Quân",
  "Tam Thai",
  "Bát Tọa",
];
const pressure = [
  "Hóa Kỵ",
  "Địa Không",
  "Địa Kiếp",
  "Kình Dương",
  "Đà La",
  "Hỏa Tinh",
  "Linh Tinh",
  "Đại Hao",
  "Thiên Hư",
  "Thiên Không",
];
const response = {
  "Tử Vi": [
    "Người đứng ra tổ chức cần một người có thể góp ý thật. Bạn có thể đưa dự thảo cho cộng sự xem trước khi phân việc.",
    "Khi nắm cả người lẫn nguồn lực, cần công khai tiêu chí phân bổ để giữ lòng tin.",
    "Áp lực có thể khiến người điều phối ôm luôn phần của cả nhóm. Hãy tách việc cần chính bạn quyết khỏi việc có thể giao.",
  ],
  "Thiên Cơ": [
    "Một ý tưởng linh hoạt sẽ có cơ hội thành hình hơn nếu có người cùng kiểm tra giả định ban đầu.",
    "Để chọn giữa nhiều phương án, hãy tính xem với nguồn lực hiện có mình thử được phương án nào ngay.",
    "Càng bất định càng dễ sửa kế hoạch liên tục. Hãy chọn một dấu hiệu cụ thể đủ quan trọng để thay đổi hướng đi.",
  ],
  "Thái Dương": [
    "Sự cởi mở giúp tri thức của người bên cạnh được biết tới. Một cách dẫn dắt là mời chính họ trình bày phần họ hiểu rõ.",
    "Khi được chú ý, hãy dùng ảnh hưởng của mình để làm rõ cách chia nguồn lực và ghi nhận đóng góp.",
    "Lúc chịu sức ép, việc cố làm chỗ dựa cho tất cả dễ khiến bạn che đi nhu cầu được giúp của chính mình.",
  ],
  "Vũ Khúc": [
    "Khả năng thực hiện việc khó sẽ hữu ích hơn khi bạn chia sẻ cách làm để người khác có thể tiếp nối.",
    "Vũ Khúc coi trọng kết quả. Nên phân biệt phần thu về một lần với năng lực tạo kết quả đều đặn.",
    "Khi mục tiêu khó đạt, thử xem lại chi phí vô hình như thời gian và quan hệ trước khi tăng cường độ làm việc.",
  ],
  "Thiên Đồng": [
    "Sự thân thiện dễ mở đầu hợp tác. Một cuộc hẹn cụ thể giúp lời đề nghị hỗ trợ đi vào thực tế.",
    "Có thêm điều kiện thuận tiện là dịp để dành chỗ cho một việc quan trọng vẫn thường bị trì hoãn.",
    "Mong muốn giữ hòa khí dễ khiến việc khó nói bị dời lại. Thử bắt đầu từ một điểm nhỏ cả hai bên cùng đồng ý.",
  ],
  "Liêm Trinh": [
    "Một người hiểu bối cảnh có thể giúp bạn nhận ra quy tắc nào cần giữ và cách diễn đạt nào có thể mềm hơn.",
    "Khi có quyền phân xử, hãy làm rõ từ đầu quyền lợi nào có thể khiến người khác nghi ngờ tính công bằng.",
    "Khi bị chất vấn, hãy tách điều mình tin là đúng khỏi điều đã được các bên xác nhận.",
  ],
  "Thiên Phủ": [
    "Việc giữ gìn nguồn lực sẽ bền hơn nếu có người khác nắm được cách kiểm tra, sử dụng và bàn giao.",
    "Tích lũy có ý nghĩa khi biết rõ mình đang để dành cho việc gì và khi nào được phép dùng tới.",
    "Lo mất nền tảng có thể khiến bạn giữ cả phần đã trở nên tốn kém. Nên so chi phí giữ nguyên với chi phí điều chỉnh.",
  ],
  "Thái Âm": [
    "Một người biết lắng nghe có thể giúp bạn gọi tên điều đã nhận ra từ lâu nhưng còn khó nói.",
    "Có thể dành một phần nguồn lực cho những nhu cầu ít được thấy, như sự riêng tư và thời gian chuẩn bị.",
    "Khi thiếu thông tin, sự nhạy cảm dễ lấp khoảng trống bằng lo lắng. Hãy hỏi một câu kiểm chứng điều đang nghĩ.",
  ],
  "Tham Lang": [
    "Mối quen biết mới có thể thành quan hệ học hỏi nếu bạn quay lại với một vấn đề cụ thể cần cùng giải.",
    "Nhiều cơ hội thường cùng đòi hỏi thời gian. Chọn một trải nghiệm để theo đến lúc biết rõ giá trị của nó.",
    "Trước một lời mời hấp dẫn, hãy tính phần việc phải dừng nếu nhận lời. Như vậy hứng thú mới ít lấn át cam kết cũ.",
  ],
  "Cự Môn": [
    "Một người giỏi giải thích có thể giúp biến lời phản biện sắc thành câu hỏi mở ra cách giải quyết.",
    "Khi lợi ích khác nhau, dùng khả năng lập luận để làm rõ tiêu chí chung trước khi tranh luận từng phần.",
    "Một câu nói thiếu bối cảnh dễ kéo theo tranh cãi. Hãy xác nhận điều vừa nghe và điều người nói muốn đạt được.",
  ],
  "Thiên Tướng": [
    "Vai trò hòa giải có thể được chia sẻ. Một người giúp nghe đủ hai phía, người khác theo dõi việc thực hiện thỏa thuận.",
    "Khi đứng ra phân chia, hãy nêu tiêu chí trước khi biết ai được phần nào. Cách đó giúp bảo vệ cả người yếu thế lẫn người điều phối.",
    "Nếu có việc đột ngột phải thay đổi, thiện ý dễ biến thành nhận trách nhiệm thay người khác. Nên hỏi ai sẽ tiếp quản sau khi bạn giúp bước đầu.",
  ],
  "Thiên Lương": [
    "Người thường hướng dẫn người khác cũng cần chỗ để hỏi lại. Hãy tìm một người có kinh nghiệm khác mình để đối chiếu.",
    "Có điều kiện giúp đỡ lâu dài, hãy dành một phần để người nhận có thể tự làm vào lần sau.",
    "Lo cho người khác khi tình hình khó khăn dễ dẫn tới can thiệp quá sớm. Thử hỏi họ muốn được hỗ trợ đến đâu.",
  ],
  "Thất Sát": [
    "Khả năng quyết nhanh được bổ sung bởi một người kiểm tra điểm mù. Hãy thỏa thuận ai được quyền báo dừng.",
    "Khi có quyền tự chủ, chia quyết định lớn thành phần có thể thử ngay và phần cần được kiểm tra thêm.",
    "Sức ép dễ làm ranh giới giữa quyết đoán và vội vàng mờ đi. Trước bước khó đảo ngược, nên có một lần rà soát độc lập.",
  ],
  "Phá Quân": [
    "Nếu định làm lại từ đầu, hãy mời người hiểu hệ thống cũ chỉ ra những phần vẫn hoạt động tốt.",
    "Có nguồn lực để đổi mới vẫn cần tính chi phí chuyển tiếp khi phải duy trì song song hai cách làm.",
    "Động lực phá bỏ cái cũ dễ mạnh nhất lúc gặp trở ngại. Hãy giữ một phiên bản có thể phục hồi trước khi thay đổi.",
  ],
};

export function interactions(c, p) {
  const scope = [
    [0, "tọa thủ"],
    [4, "tam hợp"],
    [8, "tam hợp"],
    [6, "xung chiếu"],
  ];
  const positions = new Map();
  for (const [offset, kind] of scope) {
    const q = other(c, p, offset);
    for (const star of q.stars) {
      positions.set(star.name, { q, kind, star });
      if (star.transformation)
        positions.set(star.transformation, { q, kind, star });
    }
  }
  const { source, stars } = principal(c, p);
  // Favor the near palace over the two trines, then the opposite. Choose
  // one example per theme, showing both the host and any transformation.
  const selected = [support, resources, pressure].flatMap((names, i) => {
    const available = names.filter((n) => positions.has(n));
    const name =
      available.find((n) => positions.get(n).q === p) ||
      available.find((n) => positions.get(n).kind === "tam hợp") ||
      available[0];
    if (!name) return [];
    const { q, kind, star } = positions.get(name);
    const display = name === star.name ? name : star.name + " mang " + name;
    return [
      { name, display, kind, house: q.name, branch: q.branch, category: i },
    ];
  });
  return { source, stars, selected };
}

export function linkedReading(c, p) {
  const { source, stars, selected } = interactions(c, p);
  const [first, second] = stars;
  const label = source === p ? `tại ${p.name}` : `tham khảo từ ${source.name}`;
  if (!selected.length) return "";
  // The lead star frames resources, a second star adds perspective under pressure.
  const groups = [
    "Người hỗ trợ và kiến thức",
    "Nguồn lực và trách nhiệm",
    "Cách ứng xử khi gặp trở ngại",
  ];
  return `<details><summary>Chính tinh và các sao hội chiếu</summary>
    <p>Đọc nhóm sao ${p.name} cùng hai cung tam hợp và đối cung. Mỗi chủ đề lấy một ví dụ, ưu tiên sao trong cung rồi đến tam hợp và xung chiếu.</p>
    ${selected
      .map(({ display, kind, house, branch, category }) => {
        const star = category === 2 && second ? second : first;
        return `<div class="finding"><h4>${groups[category]}</h4>
      <div class="evidence">${star.name} ${label} · ${display} ở ${house} (${branch}, ${kind})</div>
      <p>${response[star.name][category]}</p></div>`;
      })
      .join("")}
    <p class="citation">Lịch Việt chọn ví dụ theo vị trí thực tế và chủ đề. Các cách cục trong sách cổ được trình bày riêng.</p>
  </details>`;
}

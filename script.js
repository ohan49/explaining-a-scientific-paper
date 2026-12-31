const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function navigateTo(pageId) {
  $$(".view").forEach(view => view.classList.toggle("active", view.id === pageId));
  $$(".nav-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.page === pageId));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (pageId === "page-3") setTimeout(updateRadar, 150);
}

$$("[data-page]").forEach(button => button.addEventListener("click", () => navigateTo(button.dataset.page)));

function animateCounters() {
  $$("[data-counter]").forEach(el => {
    const target = Number(el.dataset.counter);
    const suffix = el.dataset.suffix || "";
    const isDecimal = target % 1 !== 0;
    const start = performance.now();
    const duration = 900;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = target * (1 - Math.pow(1 - progress, 3));
      el.textContent = (isDecimal ? value.toFixed(1) : Math.floor(value)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}
animateCounters();

$$(".shell-tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".shell-tab").forEach(t => t.classList.toggle("active", t === tab));
  $$(".box-panel").forEach(panel => panel.classList.toggle("active", panel.dataset.box === tab.dataset.shell));
}));

const landscapeData = {
  intimacy: ["Kết nối số có cảm xúc", "Tác tử AI duy trì quan hệ học tập liên tục, hiểu vai trò và bối cảnh của người học."],
  collaboration: ["Hợp tác và sản xuất", "Con người và AI cùng tạo ra kế hoạch, bản đề xuất, câu từ và kịch bản trong một quy trình rõ ràng."],
  agency: ["Dịch vụ do tác tử điều phối", "Các vai trò chuyên môn tự trao đổi, tranh luận và tổng hợp quyết định thay vì chỉ trả lời prompt đơn lẻ."]
};
$$(".landscape-tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".landscape-tab").forEach(t => t.classList.toggle("active", t === tab));
  const [title, copy] = landscapeData[tab.dataset.landscape];
  $("#landscape-title").textContent = title;
  $("#landscape-copy").textContent = copy;
}));

const freeSteps = [
  ["Generate Brief", "Giảng viên hoặc hệ thống tạo đề bài thực tế, ví dụ: chiến dịch TeaPure với ngân sách $300k."],
  ["Agent Q&A", "Nhóm sinh viên đặt câu hỏi cho các tác tử theo vai trò thương hiệu, truyền thông và tài chính."],
  ["Import Proposal", "Kế hoạch, phân bổ ngân sách và thông điệp được nhập lại thành một đề xuất có cấu trúc."],
  ["9 AI Judges Review", "Chín giám khảo đa góc độ chấm, phản biện và chỉ ra điểm mạnh — yếu của đề xuất."],
  ["Idea Street", "Điểm kiến thức được quy đổi thành xu để mua bảng hiệu, linh vật và nâng cấp không gian."]
];
const campaignSteps = [
  ["Client Battle Royale", "Mỗi đội vượt 10 cấp, xử lý bối cảnh khách hàng và phản hồi kịp thời từ AI."],
  ["Copywriting Comeback", "Người học viết lại hook, thông điệp và creative line để lấy lại điểm mạnh."],
  ["Midnight Billboard Mystery", "Các manh mối trong case quảng cáo được giải mã bằng kiến thức đúng cấp độ."]
];

$$(".mode-tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".mode-tab").forEach(t => t.classList.toggle("active", t === tab));
  $$(".pipeline").forEach(p => p.classList.toggle("active", p.dataset.pipeline === tab.dataset.mode));
}));

$$("[data-step]").forEach(button => button.addEventListener("click", () => {
  $$(".pipeline button").forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");
  const [title, copy] = freeSteps[Number(button.dataset.step)];
  $("#step-detail h3").textContent = title;
  $("#step-detail p:last-child").textContent = copy;
}));
$$("[data-campaign]").forEach(button => button.addEventListener("click", () => {
  $$(".pipeline button").forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");
  const [title, copy] = campaignSteps[Number(button.dataset.campaign)];
  $("#step-detail h3").textContent = title;
  $("#step-detail p:last-child").textContent = copy;
}));

const questions = [
  { type: "Câu hỏi 1 · Single Core Message", text: "Nguyên tắc nào giúp chiến dịch truyền tải một thông điệp duy nhất?", answers: ["Một Insight chủ đạo", "Nhồi nhiều slogan", "Tăng ngân sách media"], correct: 0, coin: 10 },
  { type: "Câu hỏi 2 · Kênh truyền thông", text: "Với Gen Z 18–25 tuổi, kênh nào phù hợp để thử một chiến dịch TikTok ngắn?", answers: ["Báo in hằng ngày", "TikTok & KOL micro", "Biển quảng cáo độc quyền"], correct: 1, coin: 10 },
  { type: "Câu hỏi 3 · Creative Brief", text: "Một Brief tốt cần xác định rõ điều gì trước tiên?", answers: ["Tên font chữ", "Mục tiêu, insight và cấm kỵ", "Số lượng poster"], correct: 1, coin: 10 },
  { type: "Câu hỏi 4 · KPI", text: "Nếu mục tiêu là nhận biết thương hiệu, KPI nào phù hợp?", answers: ["Doanh thu chỉ trong 1 giờ", "Reach và brand recall", "Số nhân viên"], correct: 1, coin: 10 }
];
let duelIndex = 0;
let selectedCard = null;
let starBudget = 100;
let waveBudget = 100;
let coins = 20;
let duelSeconds = 27;
let duelTimer = null;

function startDuelClock() {
  if (duelTimer) clearInterval(duelTimer);
  duelSeconds = 27;
  $("#duel-clock").textContent = duelSeconds;
  duelTimer = setInterval(() => {
    duelSeconds = Math.max(0, duelSeconds - 1);
    $("#duel-clock").textContent = duelSeconds;
    if (duelSeconds === 0) {
      clearInterval(duelTimer);
      $("#duel-message").textContent = "Hết thời gian! Chọn thẻ và câu trả lời để bắt đầu lượt mới.";
    }
  }, 1000);
}

function renderQuestion() {
  if (duelIndex >= questions.length) {
    if (duelTimer) clearInterval(duelTimer);
    $("#question-type").textContent = "Hoàn thành trận đấu";
    $("#question-text").textContent = starBudget >= waveBudget ? "Star Ads đang dẫn trước!" : "Wave Media đang dẫn trước!";
    $("#round-number").textContent = "Hoàn thành";
    $("#duel-clock").textContent = "✓";
    $("#answers").innerHTML = "";
    selectedCard = null;
    return;
  }
  const q = questions[duelIndex];
  $("#round-number").textContent = `Lượt ${duelIndex + 1} / ${questions.length}`;
  $("#question-type").textContent = q.type;
  $("#question-text").textContent = q.text;
  $("#answers").innerHTML = q.answers.map((answer, i) => `<button type="button" data-answer="${i}">${answer}</button>`).join("");
  $$("#answers button").forEach(button => button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer))));
  startDuelClock();
}

function answerQuestion(answer) {
  if (!selectedCard) {
    $("#duel-message").textContent = "Hãy chọn Creative, Strategy hoặc Media Card trước.";
    return;
  }
  const q = questions[duelIndex];
  const damage = { SSR: 25, SR: 20, R: 15 }[selectedCard];
  const buttons = $$("#answers button");
  const correct = answer === q.correct;
  buttons.forEach((button, i) => {
    button.classList.remove("correct", "wrong");
    if (i === q.correct) button.classList.add("correct");
    else if (i === answer) button.classList.add("wrong");
  });
  if (correct) {
    waveBudget = Math.max(0, waveBudget - damage);
    coins += q.coin;
    $("#duel-message").textContent = `Đúng! Card ${selectedCard} gây ${damage} sát thương cho Wave Media.`;
  } else {
    starBudget = Math.max(0, starBudget - damage);
    $("#duel-message").textContent = `Sai! Card ${selectedCard} khiến Star Ads mất ${damage} ngân sách.`;
  }
  updateBudgets();
  updateCoins();
  $$(".knowledge-card").forEach(card => card.classList.add("disabled"));
  setTimeout(() => {
    duelIndex++;
    selectedCard = null;
    $$(".knowledge-card").forEach(card => card.classList.remove("disabled"));
    renderQuestion();
  }, 1100);
}

function updateBudgets() {
  $("#star-budget").style.width = starBudget + "%";
  $("#wave-budget").style.width = waveBudget + "%";
  $("#star-value").textContent = starBudget;
  $("#wave-value").textContent = waveBudget;
  $("#star-budget").style.background = starBudget < 30 ? "#c24926" : "#3f5a49";
  $("#wave-budget").style.background = waveBudget < 30 ? "#c24926" : "#3f5a49";
}
function updateCoins() { $("#coin-count").textContent = coins; }

$$(".knowledge-card").forEach(card => card.addEventListener("click", () => {
  if (card.classList.contains("disabled")) return;
  $$(".knowledge-card").forEach(c => c.style.outline = "none");
  card.style.outline = "3px solid #141311";
  selectedCard = card.dataset.card;
  $("#duel-message").textContent = `Đã chọn ${card.dataset.card}. Chọn đáp án của bạn.`;
}));
$("#reset-duel").addEventListener("click", () => {
  duelIndex = 0; selectedCard = null; starBudget = 100; waveBudget = 100; coins = 20;
  updateBudgets(); updateCoins();
  $$(".knowledge-card").forEach(card => card.classList.remove("disabled"));
  $("#duel-message").textContent = "Trận đấu đã được đặt lại.";
  renderQuestion();
});
renderQuestion();

$$(".shop-grid button").forEach(button => button.addEventListener("click", () => {
  const cost = Number(button.dataset.cost);
  if (coins < cost) {
    button.textContent = "Chưa đủ xu";
    setTimeout(() => button.textContent = "Trang bị", 900);
    return;
  }
  if (button.classList.contains("owned")) return;
  coins -= cost;
  updateCoins();
  button.classList.add("owned");
  button.textContent = "Đã trang bị";
}));

const agents = [
  ["Giám đốc Thương hiệu","BO","Chuyên môn thương hiệu","Nghiêm túc, bảo vệ tính nhất quán"],
  ["Giám đốc Tiếp thị","MO","Chiến lược tiếp thị","Trực diện, yêu cầu insight rõ"],
  ["Giám đốc Tài chính","FO","Ngân sách và hiệu quả đầu tư","Phân tích, xem xét kỹ từng khoản chi"],
  ["Giám đốc Vận hành","OO","Kế hoạch thực thi","Thực tế, xem trọng tiến độ"],
  ["Giám đốc Sáng tạo","CD","Ý tưởng và thông điệp thu hút","Táo bạo, theo đuổi ý tưởng khác biệt"],
  ["Giám đốc Truyền thông","MD","Kênh và phân bổ truyền thông","Kỷ luật, so sánh hiệu quả từng kênh"],
  ["Chuyên gia Thấu hiểu Khách hàng","CI","Hành vi người tiêu dùng","Thấu cảm, đi sâu vào động cơ"],
  ["Chuyên viên Tuân thủ","CO","An toàn và tuân thủ","Thận trọng, rà soát rủi ro"],
  ["Chủ tọa Hội đồng","CA","Tổng hợp và ra phán quyết","Cân bằng, kết luận có căn cứ"]
];

const judgeList = $("#judge-list");
agents.forEach((agent, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "judge";
  button.innerHTML = `<span class="avatar">${agent[1]}</span><span>${agent[0]}</span>`;
  button.addEventListener("click", () => showJudge(i, button));
  judgeList.appendChild(button);
});

function showJudge(index, button) {
  $$(".judge").forEach(j => j.classList.remove("active"));
  button.classList.add("active");
  const agent = agents[index];
  const existing = $("#judge-detail");
  if (existing) existing.remove();
  const detail = document.createElement("article");
  detail.id = "judge-detail";
  detail.style.cssText = "padding:12px 8px;border-bottom:1px solid rgba(255,255,255,.07);font-size:11px;color:#aaa39a;";
  detail.innerHTML = `<b style="color:#eee9df">${agent[2]}</b><br>${agent[3]}`;
  button.after(detail);
}

const scenarios = [
  {
    grade:"C",
    values:[62,58,48,52,68,55,64,72,55],
    summary:"Định vị sản phẩm khá rõ, nhưng đề xuất còn thiếu chi tiết ngân sách, timeline và cơ chế đo lường.",
    strengths:"Insight đối tượng 18–25 tuổi; định hướng truyền thông thú vị.",
    weaknesses:"Thiếu bảng phân bổ $300k, KPI và kế hoạch vận hành."
  },
  {
    grade:"A",
    values:[88,86,92,84,78,90,85,82,89],
    summary:"Đề xuất cân bằng insight, ngân sách, kênh và kế hoạch thực thi. Số liệu đủ để kiểm chứng.",
    strengths:"Phân bổ rõ ràng; KPI và ROI có cơ sở; phù hợp hành vi người dùng trẻ.",
    weaknesses:"Cần thêm phương án dự phòng và kiểm tra rủi ro tuân thủ."
  },
  {
    grade:"B-",
    values:[74,72,58,60,94,70,82,76,68],
    summary:"Ý tưởng sáng tạo nổi bật và hook mạnh, nhưng kế hoạch chi phí cùng vận hành chưa đủ chắc.",
    strengths:"Hook dễ nhớ; creative direction táo bạo; insight khách hàng rõ.",
    weaknesses:"Chưa kiểm soát media cost, timeline và điều kiện an toàn."
  }
];
let selectedProposal = 0;

$$(".proposal-card").forEach(card => card.addEventListener("click", () => {
  $$(".proposal-card").forEach(c => c.classList.remove("active"));
  card.classList.add("active");
  selectedProposal = Number(card.dataset.proposal);
  updateVerdict();
}));

$("#analyze-brief").addEventListener("click", () => {
  const text = $("#brief-input").value.trim();
  if (!text) return;
  $$(".proposal-card").forEach(c => c.classList.remove("active"));
  const low = text.toLowerCase();
  const creativity = /creative|sáng|hook|viral|độc/.test(low) ? 88 : 68;
  const finance = /ngân sách|budget|roi|kpi|300/.test(low) ? 84 : 58;
  const media = /tiktok|gen z|mạng|kênh|instagram|facebook/.test(low) ? 86 : 64;
  const custom = {
    grade: finance >= 75 ? "B+" : "C",
    values:[creativity,media,finance,67,creativity,media,76,70,Math.round((creativity+media+finance)/3)],
    summary:"Hệ thống tạm đánh giá ý tưởng dựa trên các từ khóa về sáng tạo, ngân sách, kênh và insight.",
    strengths:`Nhận diện: ${creativity > 75 ? "định hướng sáng tạo rõ" : "đang cần insight mạnh hơn"}.`,
    weaknesses:`${finance < 75 ? "Thiếu chi tiết ngân sách và KPI." : "Cần làm rõ timeline và kế hoạch vận hành."}`
  };
  scenarios.push(custom);
  selectedProposal = scenarios.length - 1;
  updateVerdict();
});

let radarChart;
function updateRadar() {
  if (typeof Chart === "undefined") return;
  const scenario = scenarios[selectedProposal];
  $("#grade").textContent = scenario.grade;
  $("#overall-summary").textContent = scenario.summary;
  $("#strengths").textContent = scenario.strengths;
  $("#weaknesses").textContent = scenario.weaknesses;
  const labels = ["Thương hiệu","Tiếp thị","Tài chính","Vận hành","Sáng tạo","Truyền thông","Khách hàng","Tuân thủ","Tổng hợp"];
  const ctx = $("#radar-chart");
  if (radarChart) radarChart.destroy();
  radarChart = new Chart(ctx, {
    type:"radar",
    data:{ labels, datasets:[{ label:"Điểm đánh giá", data:scenario.values, borderColor:"#d99b26", backgroundColor:"rgba(217,155,38,.16)", pointBackgroundColor:"#d99b26", pointRadius:3 }] },
    options:{ responsive:true, maintainAspectRatio:true, scales:{ r:{ min:0,max:100,ticks:{display:false},grid:{color:"rgba(255,255,255,.10)"},angleLines:{color:"rgba(255,255,255,.10)"},pointLabels:{color:"#aaa39a",font:{size:9,family:"Be Vietnam Pro"}} } }, plugins:{legend:{display:false}} }
  });
}
function updateVerdict() { updateRadar(); }
updateRadar();

const debateTemplates = [
  ["Finance Officer","Creative Director","Tỷ lệ creative allocation cần minh bạch trước khi duyệt media plan."],
  ["Creative Director","Marketing Officer","Hook có thể tạo câu chuyện mạnh, nhưng phải bám insight của Gen Z."],
  ["Consumer Insight","Finance Officer","Người dùng 18–25 tuổi cần giá trị nội dung thay vì chỉ tối ưu chi phí."],
  ["Operations Officer","Creative Director","Ý tưởng cần timeline và quy trình triển khai, không chỉ là một video bùng nổ."],
  ["Compliance Officer","Media Director","Trước khi chạy TikTok, phải kiểm tra quyền hình ảnh và nội dung quảng cáo."],
  ["Brand Officer","Operations Officer","Thông điệp thương hiệu phải nhất quán xuyên suốt mọi touchpoint."],
  ["Media Director","Creative Director","Mỗi hook phải có một format kênh phù hợp và tín hiệu đo lường rõ."],
  ["Marketing Officer","Compliance Officer","Chiến lược vẫn có thể táo bạo nếu rủi ro được kiểm soát bằng quy trình."],
  ["Chief Arbiter","toàn hội đồng","Tổng hợp lại điểm mạnh, bổ sung phần còn thiếu, rồi phán quyết bằng mô hình tổng điểm."]
];
const spokenAgentNames = {
  "Finance Officer": "Giám đốc Tài chính",
  "Creative Director": "Giám đốc Sáng tạo",
  "Marketing Officer": "Giám đốc Tiếp thị",
  "Consumer Insight": "Chuyên gia Thấu hiểu Khách hàng",
  "Operations Officer": "Giám đốc Vận hành",
  "Compliance Officer": "Chuyên viên Tuân thủ",
  "Brand Officer": "Giám đốc Thương hiệu",
  "Media Director": "Giám đốc Truyền thông",
  "Chief Arbiter": "Chủ tọa Hội đồng",
  "toàn hội đồng": "toàn hội đồng"
};
let debateTimer = null;
let debateIndex = 0;
let debatePaused = false;
let debateRunId = 0;

function clearDebate() {
  if (debateTimer) clearTimeout(debateTimer);
  debateRunId++;
  debateIndex = 0;
  debatePaused = false;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  $("#debate-log").innerHTML = "";
}
function startDebate() {
  clearDebate();
  runDebateStep();
}
function runDebateStep() {
  if (debatePaused || debateIndex >= debateTemplates.length) return;
  const runId = debateRunId;
  const [speaker, target, comment] = debateTemplates[debateIndex];
  const bubble = document.createElement("article");
  bubble.className = "speech " + (debateIndex % 2 ? "right" : "");
  const speakerVi = spokenAgentNames[speaker] || speaker;
  const targetVi = spokenAgentNames[target] || target;
  bubble.innerHTML = `<span class="speaker">${speakerVi}</span><span class="target">phản biện → ${targetVi}</span><p>${comment}</p>`;
  $("#debate-log").appendChild(bubble);
  bubble.scrollIntoView({ behavior:"smooth", block:"nearest" });
  const advance = () => {
    if (runId !== debateRunId || debatePaused) return;
    bubble.classList.remove("speaking");
    debateTimer = setTimeout(runDebateStep, 400);
  };
  if ($("#tts-toggle").checked && "speechSynthesis" in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${speakerVi} phản biện ${targetVi}. ${comment}`);
    utterance.lang = "vi-VN";
    const vietnameseVoice = speechSynthesis.getVoices().find(voice => /^vi([_-]|$)/i.test(voice.lang));
    if (vietnameseVoice) utterance.voice = vietnameseVoice;
    utterance.onend = advance;
    utterance.onerror = () => {
      const notice = document.createElement("span");
      notice.className = "target";
      notice.textContent = "Trình duyệt không phát được giọng đọc tiếng Việt.";
      bubble.appendChild(notice);
      advance();
    };
    speechSynthesis.speak(utterance);
  }
  bubble.classList.add("speaking");
  debateIndex++;
  if (!$("#tts-toggle").checked || !("speechSynthesis" in window)) {
    debateTimer = setTimeout(() => {
      bubble.classList.remove("speaking");
      runDebateStep();
    }, 1500);
  }
}
$("#start-debate").addEventListener("click", startDebate);
$("#replay-debate").addEventListener("click", startDebate);
$("#pause-debate").addEventListener("click", () => {
  debatePaused = true;
  if (debateTimer) clearTimeout(debateTimer);
  if ("speechSynthesis" in window) speechSynthesis.cancel();
});

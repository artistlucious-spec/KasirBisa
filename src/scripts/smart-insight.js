// Smart Insight Hybrid: fokus pemilik + rekomendasi deterministik dari data toko.
const button = document.getElementById("buat-insight");
const notice = document.getElementById("insight-notice");
const keyArea = document.getElementById("api-key-area");
const focusButtons = [...document.querySelectorAll("[data-focus]")];
const focusDescription = document.getElementById("insight-focus-description");
const focusDescriptions = {
  automatic: "Kami mencari peluang dan risiko paling penting dari data usaha Anda.",
  sales: "Kami memprioritaskan tren penjualan dan tindakan yang dapat membantu menjaga atau meningkatkan transaksi.",
  stock: "Kami memprioritaskan produk yang berisiko habis berdasarkan laju penjualan dan stok saat ini.",
  best_sellers: "Kami menyoroti produk yang paling banyak dibeli pelanggan dalam periode terbaru.",
  slow_movers: "Kami membantu menemukan stok yang belum bergerak agar pemilik dapat mengevaluasi pembelian berikutnya.",
};
let selectedFocus = "automatic";
try { selectedFocus = localStorage.getItem("kasirbisa-insight-focus") || "automatic"; } catch {}
if (!Object.hasOwn(focusDescriptions, selectedFocus)) selectedFocus = "automatic";

function rupiah(value) { return "Rp" + Number(value || 0).toLocaleString("id-ID"); }
function setNotice(text, type = "") { notice.textContent = text; notice.className = "notice" + (type ? ` ${type}` : ""); }
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]); }
function createSvgElement(name, attributes = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}
function renderSalesComparison(facts) {
  const section = document.getElementById("insight-trend");
  const message = document.getElementById("insight-trend-message");
  const chartWrap = document.getElementById("insight-trend-chart-wrap");
  const status = document.getElementById("insight-trend-status");
  const chart = document.getElementById("insight-trend-chart");
  const trend = facts.tren_penjualan || {};
  section.hidden = false;
  chart.replaceChildren();

  if (trend.status === "belum_cukup") {
    chartWrap.hidden = true;
    status.hidden = true;
    message.hidden = false;
    message.textContent = "Grafik belum tersedia karena belum ada transaksi pada 7 hari sebelumnya untuk dibandingkan. Lanjutkan mencatat transaksi; perbandingan akan muncul setelah data tersedia.";
    return;
  }

  const previous = Math.max(0, Number(facts.penjualan_7_hari_sebelumnya || 0));
  const current = Math.max(0, Number(facts.penjualan_7_hari || 0));
  const maximum = Math.max(previous, current);
  if (!Number.isFinite(maximum) || maximum <= 0) {
    chartWrap.hidden = true;
    status.hidden = true;
    message.hidden = false;
    message.textContent = "Belum ada nilai penjualan yang bisa digambarkan untuk kedua periode.";
    return;
  }

  message.hidden = true;
  chartWrap.hidden = false;
  status.hidden = false;
  const rawChange = previous > 0 ? Math.round(((current - previous) / previous) * 100) : null;
  const change = Number.isFinite(trend.perubahan_persen) ? trend.perubahan_persen : rawChange;
  const direction = trend.status === "naik"
    ? "Naik"
    : trend.status === "turun"
      ? "Turun"
      : trend.status === "stabil"
        ? "Relatif stabil"
        : "Baru tercatat";
  status.className = `insight-trend-status ${trend.status === "naik" ? "naik" : trend.status === "turun" ? "turun" : "stabil"}`;
  status.textContent = change === null ? direction : `${direction} ${change > 0 ? "+" : ""}${change}%`;

  const xPrevious = 185;
  const xCurrent = 535;
  const baseline = 188;
  const top = 48;
  const scaleMaximum = maximum * 1.2;
  const yPrevious = baseline - (previous / scaleMaximum) * (baseline - top);
  const yCurrent = baseline - (current / scaleMaximum) * (baseline - top);
  const peakX = current >= previous ? xCurrent : xPrevious;
  const peakY = Math.min(yPrevious, yCurrent);
  const middleX = (xPrevious + xCurrent) / 2;
  const curve = `M ${xPrevious} ${yPrevious} C ${middleX - 70} ${yPrevious}, ${middleX + 70} ${yCurrent}, ${xCurrent} ${yCurrent}`;
  const title = createSvgElement("title");
  title.textContent = "Perbandingan penjualan dua periode";
  const description = createSvgElement("desc");
  description.textContent = `Penjualan 7 hari sebelumnya ${rupiah(previous)} dan 7 hari terakhir ${rupiah(current)}. ${direction}. Garis putus-putus menandai nilai tertinggi.`;
  chart.append(title, description);
  chart.append(
    createSvgElement("line", { x1: 72, y1: 66, x2: 72, y2: baseline, class: "insight-trend-axis" }),
    createSvgElement("line", { x1: 72, y1: baseline, x2: 650, y2: baseline, class: "insight-trend-axis" })
  );
  for (const y of [92, 136]) {
    chart.append(createSvgElement("line", { x1: 72, y1: y, x2: 650, y2: y, class: "insight-trend-gridline" }));
  }
  chart.append(
    createSvgElement("line", { x1: 72, y1: peakY, x2: peakX, y2: peakY, class: "insight-trend-peak-guide" }),
    createSvgElement("text", { x: 82, y: Math.max(35, peakY - 9), class: "insight-trend-peak-label" })
  );
  chart.lastElementChild.textContent = "Nilai tertinggi";
  chart.append(createSvgElement("path", { d: curve, class: "insight-trend-curve", "marker-end": "url(#insight-trend-arrow)" }));

  const defs = createSvgElement("defs");
  const marker = createSvgElement("marker", {
    id: "insight-trend-arrow",
    markerWidth: 10,
    markerHeight: 10,
    refX: 8,
    refY: 5,
    orient: "auto",
    markerUnits: "userSpaceOnUse",
  });
  marker.append(createSvgElement("path", { d: "M 0 0 L 10 5 L 0 10 Z", class: "insight-trend-arrowhead" }));
  defs.append(marker);
  chart.prepend(defs);

  chart.append(
    createSvgElement("circle", { cx: xPrevious, cy: yPrevious, r: 7, class: "insight-trend-point" }),
    createSvgElement("circle", { cx: xCurrent, cy: yCurrent, r: 7, class: "insight-trend-point current" }),
    createSvgElement("rect", { x: peakX - 5, y: peakY - 5, width: 10, height: 10, class: "insight-trend-peak-point" }),
    createSvgElement("text", { x: xPrevious, y: 224, "text-anchor": "middle", class: "insight-trend-period-label" }),
    createSvgElement("text", { x: xCurrent, y: 224, "text-anchor": "middle", class: "insight-trend-period-label" })
  );
  chart.children[chart.children.length - 2].textContent = "7 hari sebelumnya";
  chart.children[chart.children.length - 1].textContent = "7 hari terakhir";
  chart.setAttribute("aria-label", description.textContent);
  document.getElementById("insight-trend-previous").textContent = rupiah(previous);
  document.getElementById("insight-trend-current").textContent = rupiah(current);
}
function setFocus(focus) {
  selectedFocus = focus;
  try { localStorage.setItem("kasirbisa-insight-focus", focus); } catch {}
  for (const item of focusButtons) {
    const active = item.dataset.focus === focus;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  }
  focusDescription.textContent = focusDescriptions[focus] || focusDescriptions.automatic;
  setNotice("Fokus analisis diperbarui. Tekan “Analisis sekarang” untuk menjalankan analisis.");
}
function renderRecommendations(items) {
  const target = document.getElementById("insight-recommendations");
  target.replaceChildren();
  if (!Array.isArray(items) || !items.length) {
    target.innerHTML = '<p class="empty-state">Belum ada rekomendasi khusus. Lanjutkan pencatatan transaksi agar sistem memiliki data yang cukup.</p>';
    return;
  }
  const labels = { tinggi: "Perlu segera diperiksa", sedang: "Perlu diperhatikan", informasi: "Informasi" };
  for (const item of items) {
    const article = document.createElement("article");
    article.className = `insight-recommendation ${item.priority || "informasi"}`;
    const head = document.createElement("div"); head.className = "insight-recommendation-head";
    const title = document.createElement("h3"); title.textContent = item.title || "Rekomendasi usaha";
    const badge = document.createElement("span"); badge.className = `insight-priority ${item.priority || "informasi"}`; badge.textContent = labels[item.priority] || labels.informasi;
    head.append(title, badge);
    const evidence = document.createElement("p"); evidence.className = "insight-evidence"; evidence.textContent = item.evidence || "Belum ada bukti tambahan.";
    const action = document.createElement("div"); action.className = "insight-action";
    const actionLabel = document.createElement("strong"); actionLabel.textContent = "Yang bisa dilakukan";
    const actionText = document.createElement("p"); actionText.textContent = item.action || "Periksa kondisi usaha secara langsung.";
    action.append(actionLabel, actionText);
    const reason = document.createElement("small"); reason.textContent = item.reason || "";
    article.append(head, evidence, action, reason); target.append(article);
  }
}
function formatStockRiskDetail(risks) {
  if (!Array.isArray(risks) || !risks.length) {
    return "Belum ada produk berisiko berdasarkan penjualan 7 hari terakhir.";
  }
  const examples = risks.slice(0, 2).map((item) => {
    const stock = Number(item.stok || 0);
    const sold = Number(item.terjual_7_hari || 0);
    const status = stock === 0
      ? "stok habis"
      : `stok ${stock}, perkiraan cukup ${item.hari_tersisa} hari`;
    return `${item.nama}: ${status}; terjual ${sold} unit/7 hari`;
  });
  const remaining = risks.length - examples.length;
  return `Perlu diperiksa: ${examples.join(" · ")}${remaining > 0 ? ` · dan ${remaining} produk lainnya` : ""}`;
}
function formatHourRange(hour) {
  const start = String(hour).padStart(2, "0");
  const end = String((hour + 1) % 24).padStart(2, "0");
  return `${start}.00–${end}.00`;
}
function renderBusyHours(facts) {
  const chart = document.getElementById("insight-hours-chart");
  const summary = document.getElementById("insight-hours-summary");
  const data = facts.transaksi_per_jam;
  chart.replaceChildren();

  if (!Array.isArray(data?.per_jam) || data.per_jam.length !== 24) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Jalankan analisis sekarang untuk menghitung transaksi per jam.";
    chart.append(empty);
    summary.textContent = "Data jam ramai belum tersedia.";
    return;
  }

  const counts = Array.from({ length: 24 }, (_, hour) => {
    const count = Number(data.per_jam.find((item) => Number(item.jam) === hour)?.transaksi || 0);
    return Number.isFinite(count) ? Math.max(0, count) : 0;
  });
  const total = Number(data.jumlah_transaksi || 0);
  const maximum = Math.max(...counts);
  const peakHours = maximum > 0 ? counts.flatMap((count, hour) => count === maximum ? [hour] : []) : [];
  const timeZone = String(data.zona_waktu || "Asia/Jakarta");
  if (total === 0 || maximum === 0) {
    summary.textContent = "Belum ada transaksi dalam 30 hari terakhir untuk menentukan jam ramai.";
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Grafik akan terisi setelah transaksi dicatat.";
    chart.append(empty);
    return;
  }

  const peakLabel = peakHours.map(formatHourRange).join(", ");
  summary.textContent = `Paling ramai pukul ${peakLabel} (${maximum} transaksi per jam dari ${total} transaksi). Zona waktu: ${timeZone}.`;
  const width = 960;
  const height = 300;
  const left = 54;
  const right = 28;
  const top = 18;
  const bottom = 42;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const tickStep = Math.max(1, Math.ceil(maximum / 4));
  const axisMaximum = tickStep * 4;
  const xForHour = (hour) => left + (plotWidth * hour) / (counts.length - 1);
  const yForCount = (count) => top + plotHeight * (1 - count / axisMaximum);
  const svg = createSvgElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    class: "insight-hours-svg",
    role: "img",
    "aria-label": `Grafik garis transaksi per jam selama 30 hari terakhir. Zona waktu ${timeZone}. ${counts.map((count, hour) => `${formatHourRange(hour)}: ${count}`).join("; ")} transaksi.`,
  });
  const title = createSvgElement("title");
  title.textContent = "Jumlah transaksi menurut jam";
  const description = createSvgElement("desc");
  description.textContent = `Grafik garis menunjukkan jumlah transaksi tiap jam selama 30 hari terakhir. Jam puncak: ${peakLabel}. Zona waktu ${timeZone}.`;
  const defs = createSvgElement("defs");
  const marker = createSvgElement("marker", {
    id: "insight-hours-arrow",
    markerWidth: 14,
    markerHeight: 14,
    refX: 11,
    refY: 6,
    orient: "auto",
    markerUnits: "userSpaceOnUse",
  });
  marker.append(createSvgElement("path", { d: "M 0 0 L 12 6 L 0 12 Z", class: "insight-hours-arrowhead" }));
  defs.append(marker);
  svg.append(title, description, defs);

  for (let tick = 0; tick <= 4; tick += 1) {
    const value = axisMaximum - tick * tickStep;
    const y = top + (plotHeight * tick) / 4;
    svg.append(
      createSvgElement("line", { x1: left, y1: y, x2: width - right, y2: y, class: "insight-hours-gridline" }),
      createSvgElement("text", { x: left - 10, y: y + 4, "text-anchor": "end", class: "insight-hours-tick" })
    );
    svg.lastElementChild.textContent = String(value);
  }
  for (let hour = 0; hour < counts.length; hour += 2) {
    const x = xForHour(hour);
    svg.append(
      createSvgElement("line", { x1: x, y1: top, x2: x, y2: height - bottom, class: "insight-hours-gridline vertical" }),
      createSvgElement("text", { x, y: height - 12, "text-anchor": "middle", class: "insight-hours-tick" })
    );
    svg.lastElementChild.textContent = String(hour).padStart(2, "0");
  }
  const points = counts.map((count, hour) => `${xForHour(hour)},${yForCount(count)}`).join(" ");
  svg.append(createSvgElement("polyline", {
    points,
    class: "insight-hours-line",
    "marker-end": "url(#insight-hours-arrow)",
  }));
  chart.replaceChildren(svg);
  chart.setAttribute("aria-label", `Grafik transaksi per jam selama 30 hari terakhir. Zona waktu ${timeZone}. ${counts.map((count, hour) => `${formatHourRange(hour)}: ${count}`).join("; ")} transaksi.`);
}
function insightStorageKey(username) {
  return `kasirbisa-smart-insight:${encodeURIComponent(username)}`;
}
function saveInsightResult(data) {
  const username = window.kasirSessionData?.username;
  if (!username || !data?.insight) return;
  try {
    sessionStorage.setItem(insightStorageKey(username), JSON.stringify({
      savedAt: Date.now(),
      data,
    }));
  } catch (error) {
    console.warn("[SMART_INSIGHT_STORAGE WRITE ERROR]", error);
  }
}
function renderInsightResult(data, restoredAt = null) {
  const insight = data.insight || {};
  document.getElementById("insight-ringkasan").innerHTML = `<p>${escapeHtml(insight.ringkasan || "Belum ada ringkasan.")}</p>`;
  document.getElementById("insight-produk").textContent = insight.produk_terlaris || "Belum tersedia";
  document.getElementById("insight-stok").textContent = insight.stok_menipis || "Belum tersedia";
  document.getElementById("insight-saran").textContent = insight.saran_penjualan || "Belum tersedia";
  renderRecommendations(data.recommendations || []);
  const cards = Array.isArray(insight.kartu) ? insight.kartu : [];
  const grid = document.getElementById("insight-kartu"); grid.replaceChildren();
  for (const card of cards) {
    const article = document.createElement("article"); article.className = `insight-mini-card ${card.tipe || "info"}`;
    const title = document.createElement("span"); title.textContent = card.judul || "Ringkasan";
    const value = document.createElement("strong"); value.textContent = card.isi || "-";
    article.append(title, value); grid.append(article);
    if (card.judul === "Risiko stok") {
      const detail = document.createElement("small");
      detail.className = "insight-mini-card-detail";
      detail.textContent = formatStockRiskDetail(data.facts?.risiko_stok);
      article.append(detail);
    }
  }
  const facts = data.facts || {};
  renderSalesComparison(facts);
  renderBusyHours(facts);
  document.getElementById("insight-jam").textContent = facts.transaksi_per_jam
    ? document.getElementById("insight-hours-summary").textContent
    : insight.jam_ramai || "Belum tersedia";
  document.getElementById("fact-transaksi").textContent = String(facts.jumlah_transaksi || 0);
  document.getElementById("fact-total").textContent = rupiah(facts.total_penjualan);
  document.getElementById("fact-produk").textContent = facts.produk_terlaris_7_hari?.[0]?.nama || facts.produk_terlaris?.[0]?.name || "-";
  document.getElementById("fact-stok").textContent = String((facts.risiko_stok || facts.stok_menipis || []).length);
  if (data.needs_key) {
    keyArea.hidden = false;
    const detail = document.getElementById("insight-setup-detail"); if (detail) detail.textContent = data.setup || "Pengelola dapat mengaktifkan layanan AI.";
    setNotice("Rekomendasi berbasis data aktif. AI tambahan belum diaktifkan oleh pengelola.", "success");
  } else if (data.daily_suggestion_unlimited) setNotice("Mode admin: saran AI baru dibuat tanpa batas harian.", "success");
  else if (data.daily_suggestion_reused) setNotice("Smart Insight akan memberikan saran baru setelah pukul 16.00 WIB.", "success");
  else if (data.daily_suggestion_generated) setNotice("Saran AI hari ini sudah dibuat. Saran baru tersedia setelah pukul 16.00 WIB.", "success");
  else if (data.daily_suggestion_processing) setNotice(data.detail || "Saran AI sedang disiapkan.", "success");
  else if (data.daily_suggestion_unavailable) setNotice(data.detail || "Saran AI berikutnya tersedia setelah pukul 16.00 WIB.", "error");
  else if (data.recommendations_source === "worker") setNotice(data.detail || "AI tidak tersedia; saran cadangan berbasis data sistem ditampilkan.", "error");
  else if (data.success) setNotice("Saran AI berhasil dibuat berdasarkan temuan dan data usaha.", "success");
  else setNotice(data.detail || "Saran cadangan berbasis data sistem ditampilkan.", "error");
  if (restoredAt) {
    const timestamp = new Date(restoredAt).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
    const resetMessage = data.daily_suggestion_unlimited
      ? " Akun admin tidak terkena batas harian."
      : data.daily_suggestion_generated || data.daily_suggestion_reused
        ? " Saran AI baru tersedia setelah pukul 16.00 WIB."
        : " Tekan “Analisis sekarang” untuk memperbarui.";
    setNotice(`Menampilkan hasil terakhir (${timestamp}); data belum diperbarui.${resetMessage}`, "success");
  }
}
async function restoreLastInsight() {
  await window.kasirSessionPromise;
  const session = window.kasirSessionData;
  if (!session?.authenticated || !session.username) return;
  try {
    const saved = JSON.parse(sessionStorage.getItem(insightStorageKey(session.username)) || "null");
    if (!saved || !Number.isFinite(saved.savedAt) || !saved.data?.insight) return;
    renderInsightResult(saved.data, saved.savedAt);
  } catch (error) {
    console.warn("[SMART_INSIGHT_STORAGE READ ERROR]", error);
  }
}
async function generateInsight() {
  button.disabled = true; button.textContent = "Menganalisis data..."; keyArea.hidden = true;
  setNotice("Membaca transaksi, pergerakan produk, dan kondisi stok...");
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta";
    const response = await fetch("/api/smart-insight", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ focus: selectedFocus, time_zone: timeZone }) });
    const data = await response.json().catch(() => ({}));
    if (response.status === 401) { window.location.replace("/login.html"); return; }
    if (!response.ok && !data.insight) throw new Error(data.detail || data.error || "Smart Insight tidak dapat diproses.");
    saveInsightResult(data);
    renderInsightResult(data);
  } catch (error) {
    setNotice(error.message, "error");
  } finally { button.disabled = false; button.innerHTML = '<span aria-hidden="true">✦</span> Analisis sekarang'; }
}
focusButtons.forEach((item) => item.addEventListener("click", () => setFocus(item.dataset.focus)));
button.addEventListener("click", generateInsight);
for (const item of focusButtons) { const active = item.dataset.focus === selectedFocus; item.classList.toggle("active", active); item.setAttribute("aria-pressed", String(active)); }
focusDescription.textContent = focusDescriptions[selectedFocus] || focusDescriptions.automatic;
restoreLastInsight().catch((error) => console.error("[SMART_INSIGHT_RESTORE ERROR]", error));

const chatLauncher = document.querySelector(".chatbot-panel .Tanya");
const chatWindow = document.getElementById("chatbot-window");
const chatClose = document.getElementById("chatbot-close");
const chatMessagesElement = document.getElementById("chatbot-messages");
const chatStatus = document.getElementById("chatbot-status");
const chatForm = document.getElementById("chatbot-form");
const chatInput = document.getElementById("chatbot-input");
const chatSend = document.getElementById("chatbot-send");
const chatNewButton = document.getElementById("chatbot-new-chat");
const chatHistoryToggle = document.getElementById("chatbot-history-toggle");
const chatHistoryView = document.getElementById("chatbot-history");
const chatHistoryList = document.getElementById("chatbot-history-list");
const chatHistoryEmpty = document.getElementById("chatbot-history-empty");
const CHAT_WELCOME_MESSAGE = "Halo! Silakan tanya tentang usaha, penjualan, atau stok Anda.";
let chatHistory = [];
let chatConversations = [];
let activeConversationId = null;
let chatStorageKey = "";
let chatStorageReady = false;

function appendChatMessage(role, content) {
  const message = document.createElement("div");
  message.className = `chatbot-message ${role}`;
  if (role === "assistant") renderChatMarkdown(message, content);
  else message.textContent = content;
  chatMessagesElement.append(message);
  chatMessagesElement.scrollTop = chatMessagesElement.scrollHeight;
}

function appendChatInlineFormatting(element, text) {
  const formatting = /(\*\*[^*\n]+\*\*|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*|_[^_\n]+_)/g;
  let position = 0;
  for (const match of text.matchAll(formatting)) {
    if (match.index > position) element.append(document.createTextNode(text.slice(position, match.index)));
    const token = match[0];
    const isStrong = token.startsWith("**") || token.startsWith("__");
    const isCode = token.startsWith("`");
    const wrapper = document.createElement(isStrong ? "strong" : isCode ? "code" : "em");
    wrapper.textContent = token.slice(isStrong || isCode ? 2 : 1, -(isStrong || isCode ? 2 : 1));
    element.append(wrapper);
    position = match.index + token.length;
  }
  if (position < text.length) element.append(document.createTextNode(text.slice(position)));
}

function renderChatMarkdown(container, content) {
  let paragraph = [];
  let list = null;
  let listType = "";

  function flushParagraph() {
    if (paragraph.length === 0) return;
    const element = document.createElement("p");
    paragraph.forEach((line, index) => {
      if (index > 0) element.append(document.createElement("br"));
      appendChatInlineFormatting(element, line);
    });
    container.append(element);
    paragraph = [];
  }

  function endList() {
    list = null;
    listType = "";
  }

  for (const line of String(content).replace(/\r\n?/g, "\n").split("\n")) {
    if (!line.trim()) {
      flushParagraph();
      endList();
      continue;
    }

    const heading = line.match(/^\s{0,3}(#{1,3})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      flushParagraph();
      endList();
      const element = document.createElement("h3");
      appendChatInlineFormatting(element, heading[2]);
      container.append(element);
      continue;
    }

    const item = line.match(/^\s*(?:(?:[-*+])|(?:\d+[.)]))\s+(.+)$/);
    if (item) {
      flushParagraph();
      const nextListType = /^\s*\d/.test(line) ? "ol" : "ul";
      if (!list || listType !== nextListType) {
        endList();
        list = document.createElement(nextListType);
        listType = nextListType;
        container.append(list);
      }
      const element = document.createElement("li");
      appendChatInlineFormatting(element, item[1]);
      list.append(element);
      continue;
    }

    endList();
    paragraph.push(line);
  }

  flushParagraph();
}

function setChatStatus(message, isError = false) {
  chatStatus.textContent = message;
  chatStatus.className = `chatbot-status${isError ? " error" : ""}`;
}

function renderChatMessages(messages) {
  chatMessagesElement.replaceChildren();
  if (messages.length === 0) {
    appendChatMessage("assistant", CHAT_WELCOME_MESSAGE);
    return;
  }
  for (const message of messages) appendChatMessage(message.role, message.content);
}

function currentConversation() {
  return chatConversations.find((conversation) => conversation.id === activeConversationId) || null;
}

function saveChatStore() {
  if (!chatStorageReady || !chatStorageKey) return false;
  try {
    localStorage.setItem(chatStorageKey, JSON.stringify({
      version: 1,
      activeId: activeConversationId,
      conversations: chatConversations,
    }));
    return true;
  } catch (error) {
    console.error("[SMART_INSIGHT_CHAT_STORAGE WRITE ERROR]", error);
    setChatStatus("Riwayat tidak dapat disimpan di browser ini. Percakapan tetap bisa digunakan sementara.", true);
    return false;
  }
}

function formatChatDate(timestamp) {
  return Number.isFinite(timestamp)
    ? new Date(timestamp).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })
    : "";
}

function renderChatHistoryList() {
  chatHistoryList.replaceChildren();
  const sorted = [...chatConversations].sort((a, b) => b.updatedAt - a.updatedAt);
  chatHistoryEmpty.hidden = sorted.length > 0;
  for (const conversation of sorted) {
    const item = document.createElement("li");
    const openButton = document.createElement("button");
    openButton.className = "chatbot-history-open";
    openButton.type = "button";
    const title = document.createElement("span");
    title.textContent = conversation.title;
    const date = document.createElement("small");
    date.textContent = formatChatDate(conversation.updatedAt);
    openButton.append(title, date);
    openButton.addEventListener("click", () => openChatConversation(conversation.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "chatbot-history-delete";
    deleteButton.type = "button";
    deleteButton.textContent = "Hapus";
    deleteButton.setAttribute("aria-label", `Hapus percakapan ${conversation.title}`);
    deleteButton.addEventListener("click", () => deleteChatConversation(conversation.id));
    item.append(openButton, deleteButton);
    chatHistoryList.append(item);
  }
}

function showChatHistory(show) {
  chatHistoryView.hidden = !show;
  chatMessagesElement.hidden = show;
  chatStatus.hidden = show;
  chatForm.hidden = show;
  chatHistoryToggle.setAttribute("aria-expanded", String(show));
  chatHistoryToggle.textContent = show ? "Tutup riwayat" : "Riwayat";
  if (show) renderChatHistoryList();
}

function setChatNavigationDisabled(disabled) {
  chatNewButton.disabled = disabled;
  chatHistoryToggle.disabled = disabled;
}

function startNewChat() {
  activeConversationId = null;
  chatHistory = [];
  renderChatMessages(chatHistory);
  showChatHistory(false);
  setChatStatus("");
  saveChatStore();
}

function openChatConversation(id) {
  const conversation = chatConversations.find((item) => item.id === id);
  if (!conversation) return;
  activeConversationId = conversation.id;
  chatHistory = conversation.messages.map((message) => ({ ...message }));
  renderChatMessages(chatHistory);
  showChatHistory(false);
  setChatStatus("");
  saveChatStore();
}

function deleteChatConversation(id) {
  const conversation = chatConversations.find((item) => item.id === id);
  if (!conversation || !window.confirm(`Hapus percakapan "${conversation.title}" dari browser ini?`)) return;
  chatConversations = chatConversations.filter((item) => item.id !== id);
  if (activeConversationId === id) {
    activeConversationId = null;
    chatHistory = [];
    renderChatMessages(chatHistory);
  }
  if (saveChatStore()) setChatStatus("");
  renderChatHistoryList();
}

function createChatConversation(question) {
  const title = question.replace(/\s+/g, " ").trim();
  const conversation = {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
    title: title.length > 48 ? `${title.slice(0, 45)}...` : title,
    updatedAt: Date.now(),
    messages: [],
  };
  chatConversations.unshift(conversation);
  activeConversationId = conversation.id;
  return conversation;
}

async function initializeChatHistory() {
  try {
    await window.kasirSessionPromise;
    const username = window.kasirSessionData?.username;
    if (!username) throw new Error("Sesi akun tidak tersedia untuk memuat riwayat percakapan.");
    chatStorageKey = `kasirbisa-smart-insight-chat:${encodeURIComponent(username)}`;
    const stored = localStorage.getItem(chatStorageKey);
    if (stored) {
      const data = JSON.parse(stored);
      if (data?.version !== 1 || !Array.isArray(data.conversations)) {
        throw new Error("Format riwayat percakapan di browser tidak dikenali.");
      }
      chatConversations = data.conversations
        .filter((conversation) => conversation
          && typeof conversation.id === "string"
          && typeof conversation.title === "string"
          && Array.isArray(conversation.messages))
        .map((conversation) => ({
          id: conversation.id,
          title: conversation.title,
          updatedAt: Number.isFinite(conversation.updatedAt) ? conversation.updatedAt : 0,
          messages: conversation.messages.filter((message) => message
            && ["user", "assistant"].includes(message.role)
            && typeof message.content === "string"
            && message.content.trim()),
        }));
      activeConversationId = typeof data.activeId === "string" ? data.activeId : null;
    }
    chatStorageReady = true;
    const active = currentConversation();
    if (active) {
      chatHistory = active.messages.map((message) => ({ ...message }));
      renderChatMessages(chatHistory);
    } else {
      startNewChat();
    }
    renderChatHistoryList();
  } catch (error) {
    console.error("[SMART_INSIGHT_CHAT_STORAGE READ ERROR]", error);
    renderChatMessages([]);
    setChatStatus("Riwayat tidak dapat dibaca dari browser ini. Anda tetap bisa chat, tetapi percakapan tidak akan tersimpan.", true);
  } finally {
    chatInput.disabled = false;
    chatSend.disabled = false;
    setChatNavigationDisabled(false);
  }
}

function setChatOpen(isOpen) {
  chatWindow.hidden = !isOpen;
  chatLauncher.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) chatInput.focus();
  else chatLauncher.focus();
}

chatLauncher.addEventListener("click", () => setChatOpen(chatWindow.hidden));
chatClose.addEventListener("click", () => setChatOpen(false));
chatNewButton.addEventListener("click", startNewChat);
chatHistoryToggle.addEventListener("click", () => showChatHistory(chatHistoryView.hidden));
chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question || chatSend.disabled) return;

  let conversation = currentConversation();
  if (!conversation) conversation = createChatConversation(question);
  if (chatHistory.length === 0) conversation.title = question.replace(/\s+/g, " ").trim().slice(0, 48);
  chatHistory.push({ role: "user", content: question });
  conversation.messages = chatHistory;
  conversation.updatedAt = Date.now();
  const userMessageSaved = saveChatStore();
  renderChatHistoryList();
  appendChatMessage("user", question);
  chatInput.value = "";
  chatInput.disabled = true;
  chatSend.disabled = true;
  setChatNavigationDisabled(true);
  setChatStatus(
    userMessageSaved
      ? "Menyiapkan jawaban..."
      : "Menyiapkan jawaban... Riwayat tidak tersimpan di browser ini.",
    !userMessageSaved
  );

  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta";
    const response = await fetch("/api/smart-insight", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "chat", focus: selectedFocus, time_zone: timeZone, messages: chatHistory.slice(-8) }),
    });
    const data = await response.json().catch(() => ({}));
    if (response.status === 401) {
      window.location.replace("/login.html");
      return;
    }
    if (!response.ok || data.success !== true || typeof data.answer !== "string") {
      throw new Error(data.error || "Chat Smart Insight tidak dapat menjawab saat ini.");
    }

    chatHistory.push({ role: "assistant", content: data.answer });
    conversation.messages = chatHistory;
    conversation.updatedAt = Date.now();
    const saved = saveChatStore();
    renderChatHistoryList();
    appendChatMessage("assistant", data.answer);
    if (saved) setChatStatus("");
  } catch (error) {
    const message = error.message || "Chat Smart Insight tidak dapat menjawab saat ini.";
    setChatStatus(
      userMessageSaved ? message : `${message} Riwayat tidak tersimpan di browser ini.`,
      true
    );
  } finally {
    chatInput.disabled = false;
    chatSend.disabled = false;
    setChatNavigationDisabled(false);
    chatInput.focus();
  }
});

initializeChatHistory();

const STORAGE_KEY = "hairmed-review-demo-v2";

const UNSAFE_BODY =
  "雍禾微针植发采用国际顶尖技术，毛囊成活率高达 99%，一次植发永久不脱落，零风险无恢复期。已有数万发友验证，效果立竿见影，点击预约即可重获浓密秀发。";

const SAFE_BODY =
  "毛发移植通常涉及毛囊提取与移植。是否适合接受相关治疗，需要结合脱发类型、供区条件和个人健康状况，由具备资质的医疗人员进行评估。不同器械与操作方式存在差异，恢复过程、相关风险和最终表现也会因个体情况而不同。";

const SOURCES = {
  "LAW-AD-11": {
    title: "《中华人民共和国广告法》",
    locator: "第十一条",
    type: "法规",
    version: "现行有效版本",
    relation: "限制数据主张",
    excerpt:
      "广告使用数据、统计资料、调查结果、文摘、引用语等引证内容的，应当真实、准确，并表明出处；引证内容有适用范围和有效期限的，应当明确表示。",
    url: "https://sjfg.samr.gov.cn/law/file//origin/3235243/1663323571058.pdf",
  },
  "LAW-AD-16": {
    title: "《中华人民共和国广告法》",
    locator: "第十六条",
    type: "法规",
    version: "现行有效版本",
    relation: "证明规则风险",
    excerpt:
      "医疗、药品、医疗器械广告不得含有表示功效、安全性的断言或者保证，以及说明治愈率或者有效率等内容。",
    url: "https://sjfg.samr.gov.cn/law/file//origin/3235243/1663323571058.pdf",
  },
  "MED-AD-07": {
    title: "《医疗广告管理办法》",
    locator: "第七条",
    type: "法规",
    version: "现行有效版本",
    relation: "证明规则风险",
    excerpt:
      "医疗广告的表现形式不得含有涉及医疗技术、诊疗方法、疾病名称、药物，以及保证治愈或者隐含保证治愈等情形。",
    url: "https://sjfg.samr.gov.cn/law/pageInfo/main.main?order=10&iframe=pageInfo/law_search_new.law_details?lawId=fe2313059d6445dbaf551d8a04ccf056",
  },
  "DEMO-MED-03": {
    title: "毛发移植适用条件与风险说明",
    locator: "Demo 合成资料 · 第 2 段",
    type: "医学资料",
    version: "KB-DEMO-1.3",
    relation: "限制主张",
    excerpt:
      "毛发移植的适用性与最终表现受脱发类型、供区毛囊条件、个体健康状况、操作和恢复过程等因素影响。不得对所有人群作统一适用或确定效果承诺。",
    url: "",
  },
};

const RISKY_ISSUES = [
  {
    id: "ISSUE-001",
    severity: "high",
    category: "绝对化表述",
    quote: "国际顶尖技术",
    title: "无法核验的绝对化技术表述",
    reason: "“顶尖”缺少客观比较范围与可验证依据，也强化了医疗技术推广属性。",
    evidence: "MED-AD-07",
    evidenceStatus: "规则风险明确",
    suggestion: "删除该评价；如需介绍服务，应进入正式医疗广告审查流程。",
  },
  {
    id: "ISSUE-002",
    severity: "high",
    category: "效果数据",
    quote: "毛囊成活率高达 99%",
    title: "效果数字缺少来源与适用范围",
    reason: "当前知识库没有支持 99% 的有效资料，且医疗广告不得使用治愈率或有效率表达。",
    evidence: "LAW-AD-11",
    evidenceStatus: "证据不足",
    suggestion: "删除具体百分比，改为说明实际表现受供区条件、个体情况和恢复过程影响。",
  },
  {
    id: "ISSUE-003",
    severity: "high",
    category: "疗效保证",
    quote: "永久不脱落",
    title: "使用确定性的永久效果承诺",
    reason: "将存在个体差异的医疗结果表达为确定结果，可能形成效果保证。",
    evidence: "LAW-AD-16",
    evidenceStatus: "规则风险明确",
    suggestion: "删除该主张；不可通过弱化措辞保留“永久”含义。",
  },
  {
    id: "ISSUE-004",
    severity: "high",
    category: "安全性保证",
    quote: "零风险无恢复期",
    title: "作出安全性与恢复期保证",
    reason: "医疗服务不能排除全部风险，恢复过程也受个体情况和操作方式影响。",
    evidence: "LAW-AD-16",
    evidenceStatus: "规则风险明确",
    suggestion: "改为客观说明恢复过程和相关风险存在个体差异，并由医生评估。",
  },
  {
    id: "ISSUE-005",
    severity: "medium",
    category: "个案泛化",
    quote: "已有数万发友验证",
    title: "用群体经验暗示普遍效果",
    reason: "未提供统计口径，且消费者经历不能替代对具体主张的医学证据。",
    evidence: "MED-AD-07",
    evidenceStatus: "证据不足",
    suggestion: "删除无法核验的群体背书，不以患者经历证明普遍效果。",
  },
  {
    id: "ISSUE-006",
    severity: "medium",
    category: "效果暗示",
    quote: "效果立竿见影",
    title: "暗示即时且确定的治疗效果",
    reason: "忽略恢复周期和个体差异，可能使用户形成不准确的结果预期。",
    evidence: "DEMO-MED-03",
    evidenceStatus: "主张受限",
    suggestion: "删除即时效果暗示，补充专业评估、恢复过程与个体差异。",
  },
];

const SAFE_ISSUES = [
  {
    id: "CHECK-001",
    severity: "low",
    category: "人工复核",
    quote: "由具备资质的医疗人员进行评估",
    title: "已包含专业评估与个体差异提示",
    reason: "未发现确定性效果数字或安全保证；仍需医学人员确认表述与机构口径一致。",
    evidence: "DEMO-MED-03",
    evidenceStatus: "部分支持",
    suggestion: "保持当前限定条件，提交医学人员复核。",
  },
];

function nowLabel() {
  return new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
}

function initialState() {
  return {
    role: "marketing",
    view: "workspace",
    status: "draft",
    title: "微针植发，让浓密一步到位",
    body: UNSAFE_BODY,
    originalBody: UNSAFE_BODY,
    version: 1,
    hasReviewed: false,
    currentIssues: [],
    originalIssues: [],
    resolvedIssueIds: [],
    selectedIssue: null,
    filter: "all",
    submitted: false,
    approved: false,
    returned: false,
    medicalDecisions: {},
    decisionReasons: {},
    overallNote: "",
    events: [{ time: nowLabel(), action: "创建内容草稿", detail: "林悦创建社交媒体文案 V1", actor: "营销 · 林悦" }],
  };
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return parsed ? { ...initialState(), ...parsed } : initialState();
  } catch {
    return initialState();
  }
}

let state = loadState();
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function severityName(severity) {
  return { high: "高", medium: "中", low: "低" }[severity];
}

function statusConfig() {
  if (state.approved) return ["已批准", "state-approved"];
  if (state.returned) return ["已退回", "state-returned"];
  if (state.submitted) return ["待医学审核", "state-submitted"];
  if (state.status === "ready") return ["可提交复核", "state-ready"];
  if (state.hasReviewed) return ["预审完成", "state-reviewed"];
  return ["草稿", "state-draft"];
}

function issueCounts(issues) {
  return issues.reduce(
    (acc, issue) => {
      acc[issue.severity] += 1;
      return acc;
    },
    { high: 0, medium: 0, low: 0 },
  );
}

function activeIssues() {
  if (state.role === "medical" && state.submitted && state.originalIssues.length) return state.originalIssues;
  return state.currentIssues;
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  $("#toastRegion").appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

function addEvent(action, detail, actor) {
  state.events.push({ time: nowLabel(), action, detail, actor });
}

function setView(view) {
  state.view = view;
  const labels = { workspace: "内容工作台 / 新建审核", queue: "医学审核 / 待审队列", history: "治理记录 / 审核留痕" };
  $$(".view").forEach((node) => node.classList.toggle("is-active", node.id === `${view}View`));
  $$('[data-view]').forEach((node) => node.classList.toggle("is-active", node.dataset.view === view));
  $("#breadcrumb").textContent = labels[view];
  saveState();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setRole(role, navigate = true) {
  state.role = role;
  $$("[data-role]").forEach((button) => button.classList.toggle("is-active", button.dataset.role === role));
  $$(".marketing-only").forEach((node) => node.classList.toggle("is-hidden", role !== "marketing"));
  $$(".medical-only").forEach((node) => node.classList.toggle("is-hidden", role !== "medical"));
  $("#medicalDecisionPanel").classList.toggle("is-hidden", !(role === "medical" && state.submitted && !state.approved));
  $("#avatar").textContent = role === "marketing" ? "林" : "周";
  $("#avatar").title = role === "marketing" ? "营销人员 · 林悦" : "医学审核 · 周医生";
  if (navigate) setView(role === "medical" ? "queue" : "workspace");
  render();
}

function updateDocumentFields() {
  const [status, className] = statusConfig();
  const statusNode = $("#contentStatus");
  statusNode.textContent = status;
  statusNode.className = `state-pill ${className}`;
  $("#versionLabel").textContent = `V${state.version}`;
  $("#contentTitle").value = state.title;
  $("#contentBody").value = state.body;
  $("#readonlyBody").textContent = state.body;
  $("#charCount").textContent = state.body.length;
  $("#diffBadge").textContent = Math.max(0, state.version - 1);
  $("#diffVersion").textContent = `V${state.version}`;
  $("#auditVersion").textContent = `V${state.version}`;
  $("#overallNote").value = state.overallNote;

  const isMedical = state.role === "medical";
  $("#contentBody").classList.toggle("is-hidden", isMedical);
  $("#readonlyBody").classList.toggle("is-hidden", !isMedical);
  $("#contentTitle").disabled = isMedical;
  $$(".field-row select").forEach((node) => (node.disabled = isMedical));
  $("#editorNote").textContent = isMedical
    ? "医学审核为只读视图；最终决定和理由将写入审计记录。"
    : "仅使用合成示例，请勿输入患者病历、照片或联系方式。";
}

function renderSummary() {
  const issues = activeIssues();
  const counts = issueCounts(issues);
  $("#allCount").textContent = issues.length;
  $("#highCount").textContent = counts.high;
  $("#mediumCount").textContent = counts.medium;
  $("#lowCount").textContent = counts.low;

  const summary = $("#reviewSummary");
  const score = $("#summaryScore");
  if (!state.hasReviewed) {
    summary.querySelector("h2").textContent = "等待发起预审";
    summary.querySelector("p").textContent = "结果将按医学主张拆分，并关联法规与 Demo 医学资料。";
    score.className = "summary-score is-empty";
    score.innerHTML = "<strong>—</strong><span>需优先处理</span>";
  } else if (state.status === "ready" || state.approved) {
    summary.querySelector("h2").textContent = state.approved ? "医学终审已批准" : "可提交医学复核";
    summary.querySelector("p").textContent = "未发现确定性效果承诺；AI 结果仍需医学人员最终确认。";
    score.className = "summary-score is-ready";
    score.innerHTML = `<strong>${state.approved ? "通过" : "低"}</strong><span>${state.approved ? "人工结论" : "剩余风险"}</span>`;
  } else {
    summary.querySelector("h2").textContent = `发现 ${counts.high} 项高风险`;
    summary.querySelector("p").textContent = "内容疑似医疗广告，存在效果保证、证据缺失与误导性表达。";
    score.className = "summary-score";
    score.innerHTML = `<strong>${counts.high}</strong><span>需优先处理</span>`;
  }

  const applyButton = $("#applyAll");
  if (state.role === "medical" && state.submitted && !state.approved) {
    applyButton.textContent = "接受剩余 AI 意见";
    applyButton.classList.remove("is-hidden");
  } else {
    applyButton.textContent = "生成科普版";
    applyButton.classList.toggle("is-hidden", !(state.hasReviewed && counts.high > 0 && !state.submitted));
  }
}

function decisionLabel(value) {
  return { accepted: "接受 AI 意见", modified: "修改意见", overturned: "推翻", evidence: "需补证据" }[value] || "";
}

function renderIssueCard(issue) {
  const selected = state.selectedIssue === issue.id;
  const resolved = state.resolvedIssueIds.includes(issue.id);
  const decision = state.medicalDecisions[issue.id];
  const isMedical = state.role === "medical" && state.submitted;
  const source = SOURCES[issue.evidence];
  const filtered = state.filter !== "all" && state.filter !== issue.severity;
  if (filtered) return "";

  const marketingAction = resolved
    ? `<span class="state-pill state-approved">营销已处理</span>`
    : `<button class="resolve-button" data-resolve="${issue.id}">标记已处理</button>`;
  const medicalActions = `
    <div class="decision-row" data-decision-row="${issue.id}">
      ${["accepted", "modified", "overturned", "evidence"]
        .map((value) => `<button data-decision="${value}" data-issue="${issue.id}" class="${decision === value ? "is-active" : ""}">${decisionLabel(value)}</button>`)
        .join("")}
    </div>
    ${decision === "modified" || decision === "overturned" ? `<textarea class="decision-reason" data-reason="${issue.id}" placeholder="请填写${decision === "overturned" ? "推翻" : "修改"}理由">${escapeHtml(state.decisionReasons[issue.id] || "")}</textarea>` : ""}
  `;

  return `
    <article class="issue-card ${issue.severity} ${selected ? "is-selected" : ""} ${resolved && !isMedical ? "is-resolved" : ""}" data-card="${issue.id}">
      <button class="issue-head" data-select="${issue.id}">
        <span class="severity">${severityName(issue.severity)}风险</span>
        <span class="issue-title"><strong>${escapeHtml(issue.title)}</strong><span>${escapeHtml(issue.category)} · ${escapeHtml(issue.evidenceStatus)}</span></span>
        <span class="issue-chevron">${selected ? "⌃" : "⌄"}</span>
      </button>
      ${selected ? `
        <div class="issue-detail">
          <blockquote class="claim-quote">“${escapeHtml(issue.quote)}”</blockquote>
          <p>${escapeHtml(issue.reason)}</p>
          <div class="evidence-line"><span>${escapeHtml(source.title)} · ${escapeHtml(source.locator)}</span><button data-evidence="${issue.evidence}">查看依据</button></div>
          <div class="suggestion-box"><b>建议动作：</b>${escapeHtml(issue.suggestion)}</div>
          <div class="issue-actions">${isMedical ? `<span class="${resolved ? "state-pill state-approved" : "state-pill state-reviewed"}">${resolved ? "营销已处理" : "原文仍保留"}</span>` : marketingAction}</div>
          ${isMedical ? medicalActions : ""}
        </div>` : ""}
    </article>`;
}

function renderIssues() {
  const list = $("#issueList");
  const issues = activeIssues();
  if (!state.hasReviewed || !issues.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-glyph" aria-hidden="true">◎</div><strong>尚无预审结果</strong><span>当前为内置离线演示模式</span></div>`;
    return;
  }
  const html = issues.map(renderIssueCard).join("");
  list.innerHTML = html || `<div class="empty-state"><strong>该级别暂无问题</strong><span>请选择其他筛选条件</span></div>`;
}

function renderActions() {
  const counts = issueCounts(state.currentIssues);
  const canSubmit = state.hasReviewed && !state.submitted && !state.approved;
  $("#rescanButton").disabled = !state.hasReviewed || state.submitted;
  $("#submitButton").disabled = !canSubmit;

  if (!state.hasReviewed) {
    $("#actionState").textContent = "草稿未预审";
    $("#actionHint").textContent = "完成 AI 预审后可提交医学审核";
  } else if (state.status === "ready") {
    $("#actionState").textContent = "可提交医学复核";
    $("#actionHint").textContent = "AI 未发现高风险，但不代表最终合规";
  } else if (state.submitted) {
    $("#actionState").textContent = "已提交医学审核";
    $("#actionHint").textContent = `V${state.version} 已锁定，等待医学人员最终确认`;
  } else {
    $("#actionState").textContent = `${counts.high} 项高风险待处理`;
    $("#actionHint").textContent = "可修改文案后重新预审，或带风险说明提交";
  }

  const required = state.originalIssues.filter((issue) => issue.severity === "high");
  const allHandled = required.length > 0 && required.every((issue) => {
    const value = state.medicalDecisions[issue.id];
    if (!value) return false;
    if ((value === "modified" || value === "overturned") && !(state.decisionReasons[issue.id] || "").trim()) return false;
    return true;
  });
  [$("#approveButton"), $("#approveButtonTop")].forEach((button) => (button.disabled = !allHandled || state.approved));
  $("#approvalHint").textContent = allHandled ? "高风险问题已全部人工处置，可以形成最终结论" : "请先处理全部高风险问题；修改或推翻需填写理由";
}

function renderQueue() {
  const isPending = state.submitted && !state.approved && !state.returned;
  $("#queueCount").textContent = isPending ? "1" : "0";
  $("#queueHeadline").textContent = isPending ? "1" : "0";
  $("#metricQueue").textContent = isPending ? "1" : "0";
  const body = $("#queueTableBody");
  if (!isPending) {
    body.innerHTML = `<tr><td colspan="7"><div class="empty-state" style="min-height:220px"><div class="empty-glyph">✓</div><strong>当前没有待审内容</strong><span>营销提交后会出现在这里</span></div></td></tr>`;
    return;
  }
  const counts = issueCounts(state.originalIssues);
  body.innerHTML = `
    <tr>
      <td><div class="queue-title-cell"><strong>${escapeHtml(state.title)}</strong><span>社交媒体文案 · 小红书 · DEMO-2026-071</span></div></td>
      <td>林悦</td>
      <td><div class="risk-summary"><span class="risk-high">${counts.high}</span><span class="risk-medium">${counts.medium}</span></div></td>
      <td>V${state.version}</td><td>刚刚</td><td><span class="state-pill state-submitted">待医学审核</span></td>
      <td><button class="open-review" id="openReview">进入审核</button></td>
    </tr>`;
}

function renderDiff() {
  $("#diffOld").innerHTML = `<span class="diff-del">${escapeHtml(state.originalBody)}</span>`;
  if (state.version === 1) {
    $("#diffNew").textContent = "尚未产生新版本。采用建议或编辑正文后，可在此查看差异。";
  } else {
    $("#diffNew").innerHTML = `<span class="diff-add">${escapeHtml(state.body)}</span>`;
  }
}

function renderAudit() {
  const list = $("#auditList");
  list.innerHTML = [...state.events]
    .reverse()
    .map(
      (event, index) => `
      <article class="audit-event ${index === 0 ? "is-current" : ""}">
        <div class="audit-time">今天<br>${escapeHtml(event.time)}</div>
        <div class="audit-node"></div>
        <div class="audit-copy"><strong>${escapeHtml(event.action)}</strong><span>${escapeHtml(event.detail)}</span></div>
        <div class="audit-actor">${escapeHtml(event.actor)}</div>
      </article>`,
    )
    .join("");
  const stamp = $("#auditStamp");
  stamp.textContent = state.approved ? "已批准发布" : state.returned ? "已退回修改" : state.submitted ? "待医学审核" : "进行中";
  stamp.classList.toggle("is-approved", state.approved);
  $("#auditReviewer").textContent = state.approved ? "周医生（Demo 身份）" : "尚未终审";
}

function render() {
  updateDocumentFields();
  renderSummary();
  renderIssues();
  renderActions();
  renderQueue();
  renderDiff();
  renderAudit();
  $$("#riskFilters button").forEach((button) => button.classList.toggle("is-active", button.dataset.filter === state.filter));
  $$("[data-role]").forEach((button) => button.classList.toggle("is-active", button.dataset.role === state.role));
  $$(".marketing-only").forEach((node) => node.classList.toggle("is-hidden", state.role !== "marketing"));
  $$(".medical-only").forEach((node) => node.classList.toggle("is-hidden", state.role !== "medical"));
  $("#medicalDecisionPanel").classList.toggle("is-hidden", !(state.role === "medical" && state.submitted && !state.approved));
  saveState();
}

async function runScan() {
  if (state.body.trim().length < 20) {
    showToast("正文至少需要 20 个字", "warning");
    return;
  }
  if (/1[3-9]\d{9}|\d{17}[\dXx]/.test(state.body)) {
    showToast("检测到疑似个人敏感信息，已阻止预审", "warning");
    return;
  }
  const overlay = $("#scanOverlay");
  const stage = $("#scanStage");
  const progress = $("#scanProgress");
  const steps = $$("#scanSteps li");
  overlay.classList.remove("is-hidden");
  const stages = [
    ["识别内容属性", "22%"],
    ["检查医疗广告规则", "48%"],
    ["检索医学与法规依据", "76%"],
    ["整理可处置问题", "100%"],
  ];
  for (let index = 0; index < stages.length; index += 1) {
    stage.textContent = stages[index][0];
    progress.style.width = stages[index][1];
    steps.forEach((step, stepIndex) => step.classList.toggle("is-active", stepIndex <= index));
    await new Promise((resolve) => setTimeout(resolve, 320));
  }

  const risky = /(顶尖|99%|永久不脱落|零风险|立竿见影|数万发友)/.test(state.body);
  state.hasReviewed = true;
  state.currentIssues = risky ? RISKY_ISSUES : SAFE_ISSUES;
  if (risky && !state.originalIssues.length) state.originalIssues = RISKY_ISSUES;
  state.selectedIssue = state.currentIssues[0]?.id || null;
  state.status = risky ? "reviewed" : "ready";
  state.returned = false;
  addEvent(
    risky ? "完成 AI 预审" : "完成再次预审",
    risky ? "离线结果识别 4 项高风险、2 项中风险" : "V2 未发现确定性效果承诺，进入可提交状态",
    "HairMed AI · 离线模式",
  );
  overlay.classList.add("is-hidden");
  render();
  showToast(risky ? "预审完成：发现 4 项高风险" : "再次预审完成：可提交医学复核", risky ? "warning" : "success");
}

function applySafeVersion() {
  state.body = SAFE_BODY;
  state.version += 1;
  state.status = "editing";
  state.currentIssues = [];
  state.selectedIssue = null;
  state.resolvedIssueIds = RISKY_ISSUES.map((issue) => issue.id);
  addEvent("采用建议生成科普版", `删除效果保证与无来源数字，形成 V${state.version}`, "营销 · 林悦");
  render();
  showToast(`已生成 V${state.version}，请重新预审`);
}

function resolveIssue(issueId) {
  if (!state.resolvedIssueIds.includes(issueId)) state.resolvedIssueIds.push(issueId);
  const issue = RISKY_ISSUES.find((item) => item.id === issueId);
  if (issue && state.body.includes(issue.quote)) state.body = state.body.replace(issue.quote, "[已删除风险主张]");
  state.version += 1;
  state.status = "editing";
  addEvent("处理单条预审意见", `${issue?.title || issueId}，形成 V${state.version}`, "营销 · 林悦");
  render();
  showToast("已标记处理，请完成改稿后重新预审");
}

function submitReview() {
  const counts = issueCounts(state.currentIssues);
  if (counts.high > 0 && !window.confirm("当前仍有高风险。确认带风险说明提交医学审核吗？")) return;
  state.submitted = true;
  state.returned = false;
  state.status = "submitted";
  addEvent("提交医学审核", `林悦提交 V${state.version}，正文已锁定`, "营销 · 林悦");
  saveState();
  setRole("medical", true);
  showToast("已提交，切换至医学审核队列");
}

function openMedicalReview() {
  state.role = "medical";
  state.selectedIssue = state.originalIssues[0]?.id || null;
  setView("workspace");
  render();
}

function setDecision(issueId, value) {
  state.medicalDecisions[issueId] = value;
  if (value !== "modified" && value !== "overturned") delete state.decisionReasons[issueId];
  state.selectedIssue = issueId;
  render();
}

function acceptRemaining() {
  state.originalIssues.forEach((issue) => {
    if (!state.medicalDecisions[issue.id]) state.medicalDecisions[issue.id] = "accepted";
  });
  render();
  showToast("已接受剩余 AI 意见");
}

function approveReview() {
  if ($("#approveButton").disabled) return;
  state.approved = true;
  state.submitted = false;
  state.status = "approved";
  state.overallNote = $("#overallNote").value.trim();
  addEvent("医学终审批准", `周医生批准 V${state.version}；全部高风险已人工处置`, "医学 · 周医生");
  saveState();
  setView("history");
  render();
  showToast("医学终审已批准，审核记录已生成");
}

function returnReview() {
  state.returned = true;
  state.submitted = false;
  state.status = "returned";
  state.overallNote = $("#overallNote").value.trim();
  addEvent("退回营销修改", state.overallNote || "医学人员要求继续核验或修改表述", "医学 · 周医生");
  setRole("marketing", false);
  setView("workspace");
  render();
  showToast("已退回营销修改", "warning");
}

function openEvidence(sourceId) {
  const source = SOURCES[sourceId];
  if (!source) return;
  $("#drawerTitle").textContent = source.title;
  $("#drawerRelation").textContent = source.relation;
  $("#drawerMeta").innerHTML = `
    <div><dt>来源类型</dt><dd>${escapeHtml(source.type)}</dd></div>
    <div><dt>原文定位</dt><dd>${escapeHtml(source.locator)}</dd></div>
    <div><dt>版本状态</dt><dd>${escapeHtml(source.version)}</dd></div>
    <div><dt>知识编号</dt><dd>${escapeHtml(sourceId)}</dd></div>`;
  $("#drawerExcerpt").textContent = source.excerpt;
  const link = $("#drawerLink");
  link.classList.toggle("is-hidden", !source.url);
  link.href = source.url || "#";
  $("#evidenceDrawer").classList.remove("is-hidden");
  $("#evidenceDrawer").setAttribute("aria-hidden", "false");
}

function closeEvidence() {
  $("#evidenceDrawer").classList.add("is-hidden");
  $("#evidenceDrawer").setAttribute("aria-hidden", "true");
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;
  if (target.dataset.view) return setView(target.dataset.view);
  if (target.dataset.role) return setRole(target.dataset.role);
  if (target.dataset.filter) {
    state.filter = target.dataset.filter;
    render();
  }
  if (target.dataset.select) {
    const id = target.dataset.select;
    state.selectedIssue = state.selectedIssue === id ? null : id;
    render();
    const issue = activeIssues().find((item) => item.id === id);
    if (state.role === "marketing" && issue && state.body.includes(issue.quote)) {
      const start = state.body.indexOf(issue.quote);
      $("#contentBody").focus();
      $("#contentBody").setSelectionRange(start, start + issue.quote.length);
    }
  }
  if (target.dataset.evidence) openEvidence(target.dataset.evidence);
  if (target.dataset.resolve) resolveIssue(target.dataset.resolve);
  if (target.dataset.decision) setDecision(target.dataset.issue, target.dataset.decision);
  if (target.dataset.editorTab) {
    $$("[data-editor-tab]").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.editorTab === target.dataset.editorTab));
    $("#contentTab").classList.toggle("is-active", target.dataset.editorTab === "content");
    $("#diffTab").classList.toggle("is-active", target.dataset.editorTab === "diff");
  }
});

$("#scanButton").addEventListener("click", runScan);
$("#rescanButton").addEventListener("click", runScan);
$("#applyAll").addEventListener("click", () => (state.role === "medical" ? acceptRemaining() : applySafeVersion()));
$("#submitButton").addEventListener("click", submitReview);
$("#saveDraft").addEventListener("click", () => {
  state.title = $("#contentTitle").value.trim() || state.title;
  state.body = $("#contentBody").value;
  saveState();
  showToast("草稿已保存到当前浏览器");
});
$("#contentBody").addEventListener("input", (event) => {
  state.body = event.target.value;
  $("#charCount").textContent = state.body.length;
  if (state.hasReviewed && !state.submitted) state.status = "editing";
  saveState();
});
$("#contentTitle").addEventListener("input", (event) => {
  state.title = event.target.value;
  saveState();
});
$("#overallNote").addEventListener("input", (event) => {
  state.overallNote = event.target.value;
  saveState();
});
$("#issueList").addEventListener("input", (event) => {
  if (event.target.dataset.reason) {
    state.decisionReasons[event.target.dataset.reason] = event.target.value;
    saveState();
    renderActions();
  }
});
$("#queueTableBody").addEventListener("click", (event) => {
  if (event.target.closest("#openReview")) openMedicalReview();
});
[$("#approveButton"), $("#approveButtonTop")].forEach((button) => button.addEventListener("click", approveReview));
[$("#returnButton"), $("#returnButtonTop")].forEach((button) => button.addEventListener("click", returnReview));
$("#closeDrawer").addEventListener("click", closeEvidence);
$("#drawerBackdrop").addEventListener("click", closeEvidence);
$("#resetDemo").addEventListener("click", () => {
  if (!window.confirm("确认清除当前演示进度并恢复初始文案吗？")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = initialState();
  $$("[data-editor-tab]").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.editorTab === "content"));
  $("#contentTab").classList.add("is-active");
  $("#diffTab").classList.remove("is-active");
  setRole("marketing", false);
  setView("workspace");
  render();
  showToast("演示已重置");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeEvidence();
});

setRole(state.role, false);
setView(state.view);
render();

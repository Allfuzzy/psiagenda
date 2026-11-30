let appointments = getAppointments();

function formatDate(dateString) {
  if (!dateString) return "—";
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}
function initials(name) {
  return name.split(" ").slice(0,2).map(part => part[0]).join("").toUpperCase();
}
function statusClass(status) {
  return ({Pendente:"tag-warning",Confirmado:"tag-success",Cancelado:"tag-danger",Rejeitado:"tag-neutral"})[status] || "tag-neutral";
}
function persist() {
  saveAppointments(appointments);
  renderAll();
}
function renderRows(targetId, items, compact=false) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = items.map(item => `
    <tr>
      <td><div class="person-cell"><span class="mini-avatar">${initials(item.name)}</span><span><strong>${escapeHTML(item.name)}</strong><small>Solicitante</small></span></div></td>
      <td>${escapeHTML(item.type)}</td>
      <td>${formatDate(item.date)} · ${item.time}</td>
      ${compact ? "" : `<td>${escapeHTML(item.professional)}</td>`}
      <td><span class="tag ${statusClass(item.status)}">${item.status}</span></td>
      ${compact ? `<td><button class="mini-action" title="Ver agendamentos" data-go="appointments"><i data-lucide="arrow-up-right"></i></button></td>` : `<td><div class="row-actions">${item.status==="Pendente" ? `<button class="mini-action approve" title="Aprovar" data-action="approve" data-id="${item.id}"><i data-lucide="check"></i></button><button class="mini-action reject" title="Rejeitar" data-action="reject" data-id="${item.id}"><i data-lucide="x"></i></button>` : `<button class="mini-action" title="Cancelar" data-action="cancel" data-id="${item.id}" ${item.status==="Cancelado"||item.status==="Rejeitado"?"disabled":""}><i data-lucide="ban"></i></button>`}</div></td>`}
    </tr>`).join("");
  if (window.lucide) lucide.createIcons();
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function renderRecent() {
  const sorted = [...appointments].sort((a,b)=>b.id-a.id).slice(0,4);
  renderRows("recentAppointments", sorted, true);
}
function renderAllAppointments() {
  const query = (document.getElementById("searchInput")?.value || "").toLowerCase();
  const status = document.getElementById("statusFilter")?.value || "all";
  const filtered = appointments.filter(item => item.name.toLowerCase().includes(query) && (status==="all" || item.status===status)).sort((a,b)=>b.id-a.id);
  renderRows("allAppointments", filtered);
  document.getElementById("emptyState")?.classList.toggle("hidden", filtered.length>0);
}
function renderStats() {
  const pending = appointments.filter(a=>a.status==="Pendente").length;
  const confirmed = appointments.filter(a=>a.status==="Confirmado").length;
  document.getElementById("pendingStat").textContent = pending;
  document.getElementById("pendingNavCount").textContent = pending;
  document.getElementById("confirmedStat").textContent = confirmed;
  document.getElementById("totalStat").textContent = appointments.length;
  document.getElementById("reportTotal").textContent = appointments.length;
  document.getElementById("reportBars").innerHTML = ["Confirmado","Pendente","Cancelado","Rejeitado"].map(status=>{
    const count=appointments.filter(a=>a.status===status).length;
    const pct=appointments.length ? Math.round(count/appointments.length*100) : 0;
    return `<div class="bar-row"><span>${status}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><strong>${count}</strong></div>`;
  }).join("");
}
function renderTodayAgenda() {
  const today = "2026-11-30";
  const items = appointments.filter(a=>a.date===today && a.status==="Confirmado").sort((a,b)=>a.time.localeCompare(b.time));
  const target = document.getElementById("todayAgenda");
  target.innerHTML = items.length ? items.map(item=>`<div class="agenda-item"><span class="agenda-time">${item.time}</span><span class="agenda-line"></span><span><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.type)} · ${escapeHTML(item.professional)}</small></span></div>`).join("") : '<p class="panel-description">Nenhum atendimento confirmado para hoje.</p>';
}
function renderWeek() {
  const days = [{name:"SEG",date:"30",key:"2026-11-30"},{name:"TER",date:"01",key:"2026-12-01"},{name:"QUA",date:"02",key:"2026-12-02"},{name:"QUI",date:"03",key:"2026-12-03"},{name:"SEX",date:"04",key:"2026-12-04"}];
  const times = ["09:00","10:30","13:30","15:00"];
  document.getElementById("weekGrid").innerHTML = days.map(day=>{
    const slots=times.map(time=>{
      const booked=appointments.some(a=>a.date===day.key&&a.time===time&&a.status==="Confirmado");
      const pending=appointments.some(a=>a.date===day.key&&a.time===time&&a.status==="Pendente");
      const cls=booked||pending?"booked":"available";
      return `<div class="slot ${cls}">${time}${booked||pending?" · Reservado":" · Livre"}</div>`;
    }).join("");
    return `<div class="day-column"><div class="day-heading"><strong>${day.name}</strong><small>${day.date}</small></div>${slots}</div>`;
  }).join("");
}
function renderAll() {
  renderRecent(); renderAllAppointments(); renderStats(); renderTodayAgenda(); renderWeek();
}
function updateAppointment(id, status) {
  const item=appointments.find(a=>a.id===Number(id));
  if(!item) return;
  if(status==="Confirmado" && appointments.some(a=>a.id!==item.id && a.date===item.date && a.time===item.time && a.professional===item.professional && a.status==="Confirmado")){
    showToast("Esse horário já está confirmado para o responsável."); return;
  }
  item.status=status; persist(); showToast(`Solicitação ${status.toLowerCase()} com sucesso.`);
}
function addAppointment(data) {
  const conflict=appointments.some(a=>a.date===data.date&&a.time===data.time&&a.professional===data.professional&&(a.status==="Confirmado"||a.status==="Pendente"));
  if(conflict) return {ok:false,message:"Já existe uma solicitação para esse horário e responsável."};
  appointments.push({...data,id:Date.now(),status:"Pendente"});
  persist(); return {ok:true};
}

function showToast(message) {
  const toast=document.getElementById("toast");
  document.getElementById("toastMessage").textContent=message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2800);
}
function openModal() {
  document.getElementById("appointmentModal").classList.remove("hidden");
  document.body.style.overflow="hidden";
}
function closeModal() {
  document.getElementById("appointmentModal").classList.add("hidden");
  document.body.style.overflow="";
}
function navigate(view) {
  document.querySelectorAll(".page-view").forEach(el=>el.classList.remove("active"));
  document.getElementById(`${view}View`)?.classList.add("active");
  document.querySelectorAll(".nav-link").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
  const names={overview:"Visão geral",appointments:"Agendamentos",schedule:"Disponibilidade",people:"Equipe",reports:"Relatórios"};
  document.getElementById("breadcrumbCurrent").textContent=names[view]||"Visão geral";
  document.getElementById("sidebar").classList.remove("open");
  history.replaceState(null,"",`#${view}`);
  if(window.lucide) lucide.createIcons();
}
function updateAvailableTimes() {
  const date=document.getElementById("appointmentDate").value;
  const select=document.querySelector('[name="time"]');
  const options=["09:00","10:30","13:30","15:00","16:30"];
  const available=options.filter(time=>!appointments.some(a=>a.date===date&&a.time===time&&(a.status==="Pendente"||a.status==="Confirmado")));
  select.innerHTML='<option value="">Selecione</option>'+available.map(t=>`<option>${t}</option>`).join("");
  if(!available.length) select.innerHTML='<option value="">Nenhum horário livre</option>';
}
document.addEventListener("DOMContentLoaded",()=>{
  if(window.lucide) lucide.createIcons();
  const now=new Date();
  document.getElementById("todayLabel").textContent=now.toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"});
  renderAll();
  document.querySelectorAll("[data-view]").forEach(link=>link.addEventListener("click",e=>{e.preventDefault();navigate(link.dataset.view)}));
  document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>navigate(button.dataset.go)));
  document.getElementById("newAppointmentButton").addEventListener("click",openModal);
  document.getElementById("newAppointmentButton2").addEventListener("click",openModal);
  document.getElementById("closeModal").addEventListener("click",closeModal);
  document.getElementById("cancelModal").addEventListener("click",closeModal);
  document.getElementById("appointmentModal").addEventListener("click",e=>{if(e.target.id==="appointmentModal")closeModal()});
  document.getElementById("appointmentDate").min="2026-11-30";
  document.getElementById("appointmentDate").addEventListener("change",updateAvailableTimes);
  document.getElementById("searchInput").addEventListener("input",renderAllAppointments);
  document.getElementById("statusFilter").addEventListener("change",renderAllAppointments);
  document.getElementById("menuButton").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
  document.getElementById("helpButton").addEventListener("click",()=>showToast("Guia de demonstração: use o menu para navegar pelo sistema."));
  document.getElementById("notificationButton").addEventListener("click",()=>showToast(`${appointments.filter(a=>a.status==="Pendente").length} solicitações aguardando análise.`));
  document.getElementById("profileButton").addEventListener("click",()=>showToast("Perfil demonstrativo de administradora."));
  document.getElementById("addSlotButton").addEventListener("click",()=>showToast("Demonstração: horários configurados na agenda semanal."));
  document.addEventListener("click",e=>{
    const action=e.target.closest("[data-action]");
    if(!action)return;
    const status=action.dataset.action==="approve"?"Confirmado":action.dataset.action==="reject"?"Rejeitado":"Cancelado";
    updateAppointment(action.dataset.id,status);
  });
  document.getElementById("appointmentForm").addEventListener("submit",e=>{
    e.preventDefault();
    const form=new FormData(e.currentTarget);
    const data=Object.fromEntries(form.entries());
    const result=addAppointment(data);
    if(!result.ok){showToast(result.message);return;}
    e.currentTarget.reset(); closeModal(); showToast("Solicitação registrada como pendente.");
  });
  const hash=location.hash.replace("#","");
  if(["overview","appointments","schedule","people","reports"].includes(hash))navigate(hash);
});

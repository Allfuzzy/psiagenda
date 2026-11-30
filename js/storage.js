const STORAGE_KEY = "psiagenda_appointments_v1";

const seedAppointments = [
  {id:1,name:"Ana Oliveira",type:"Triagem inicial",date:"2026-11-30",time:"09:00",professional:"Camila Lima",status:"Pendente",notes:""},
  {id:2,name:"Lucas Martins",type:"Atendimento individual",date:"2026-11-30",time:"10:30",professional:"Rafael Ferreira",status:"Confirmado",notes:""},
  {id:3,name:"Beatriz Costa",type:"Orientação",date:"2026-11-30",time:"14:00",professional:"Camila Lima",status:"Pendente",notes:""},
  {id:4,name:"Pedro Henrique",type:"Triagem inicial",date:"2026-12-01",time:"09:30",professional:"Juliana Santos",status:"Confirmado",notes:""},
  {id:5,name:"Mariana Souza",type:"Atendimento individual",date:"2026-12-02",time:"11:00",professional:"Rafael Ferreira",status:"Pendente",notes:""},
  {id:6,name:"Gabriel Lima",type:"Orientação",date:"2026-12-03",time:"15:00",professional:"Camila Lima",status:"Cancelado",notes:""}
];

function getAppointments() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedAppointments));
    return [...seedAppointments];
  } catch (error) {
    console.warn("Não foi possível acessar o armazenamento local.", error);
    return [...seedAppointments];
  }
}

function saveAppointments(appointments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
}

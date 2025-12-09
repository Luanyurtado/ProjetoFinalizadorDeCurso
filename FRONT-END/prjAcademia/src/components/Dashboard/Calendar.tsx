import { useState, useEffect } from "react";
import ReactCalendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Calendar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

// ---------- Tipos ----------
interface TreinoDia {
  hora: string;
  exercicios: string[];
}

interface GymClass {
  id: number;
  name: string;
  instructor: string;
  duration: string;
  capacity: number;
}

interface Slot {
  time: string;
  available: number;
  className: string;
}

// ---------- Componente ----------
export default function CalendarTracker() {
  const navigate = useNavigate();
  const [, setTreinos] = useState<Record<string, TreinoDia>>({});
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const userId = localStorage.getItem("usuarioId");
  const backendURL = "http://localhost:8080/api/treinos";

  // ---------- Funções ----------
  const carregarTreinos = async () => {
    if (!userId) return;
    try {
      const response = await fetch(`${backendURL}/${userId}`);
      const dados = await response.json();
      const formatados: Record<string, TreinoDia> = {};
      dados.forEach((t: any) => {
        formatados[t.data] = {
          hora: t.hora,
          exercicios: JSON.parse(t.exercicios),
        };
      });
      setTreinos(formatados);
    } catch (error) {
      console.error("Erro ao carregar treinos:", error);
    }
  };

  useEffect(() => {
    carregarTreinos();
  }, [userId]);

  // ---------- Aulas por dia da semana ----------
  const weeklySchedule: Record<string, { classes: GymClass[]; slots: Slot[] }> = {
    segunda: {
      classes: [
        { id: 1, name: "Musculação", instructor: "Carlos Andrade", duration: "60 min", capacity: 25 },
        { id: 2, name: "Spinning", instructor: "Paula Ribeiro", duration: "50 min", capacity: 20 },
      ],
      slots: [
        { time: "07:00", available: 10, className: "Musculação" },
        { time: "08:30", available: 8, className: "Spinning" },
      ],
    },
    terca: {
      classes: [
        { id: 3, name: "Funcional", instructor: "Ricardo Lima", duration: "45 min", capacity: 15 },
        { id: 4, name: "Pilates", instructor: "Fernanda Costa", duration: "60 min", capacity: 12 },
      ],
      slots: [
        { time: "10:00", available: 12, className: "Funcional" },
        { time: "15:00", available: 5, className: "Pilates" },
      ],
    },
    quarta: {
      classes: [
        { id: 5, name: "Yoga", instructor: "Beatriz Nogueira", duration: "70 min", capacity: 18 },
        { id: 6, name: "Cross Training", instructor: "Daniel Souza", duration: "50 min", capacity: 16 },
      ],
      slots: [
        { time: "07:00", available: 9, className: "Yoga" },
        { time: "18:00", available: 7, className: "Cross Training" },
      ],
    },
    quinta: {
      classes: [
        { id: 7, name: "Zumba", instructor: "Mariana Lopes", duration: "55 min", capacity: 25 },
        { id: 8, name: "Alongamento", instructor: "Fernanda Costa", duration: "40 min", capacity: 20 },
      ],
      slots: [
        { time: "09:00", available: 15, className: "Zumba" },
        { time: "17:30", available: 10, className: "Alongamento" },
      ],
    },
    sexta: {
      classes: [
        { id: 9, name: "Treino HIIT", instructor: "Ricardo Lima", duration: "45 min", capacity: 18 },
        { id: 10, name: "Pilates", instructor: "Fernanda Costa", duration: "60 min", capacity: 12 },
      ],
      slots: [
        { time: "07:30", available: 11, className: "HIIT" },
        { time: "15:00", available: 5, className: "Pilates" },
      ],
    },
    sabado: {
      classes: [
        { id: 11, name: "Funcional Outdoor", instructor: "Carlos Andrade", duration: "50 min", capacity: 20 },
        { id: 12, name: "Yoga Relax", instructor: "Beatriz Nogueira", duration: "60 min", capacity: 15 },
      ],
      slots: [
        { time: "09:00", available: 12, className: "Funcional Outdoor" },
        { time: "10:30", available: 10, className: "Yoga Relax" },
      ],
    },
    domingo: {
      classes: [
        { id: 13, name: "Alongamento", instructor: "Fernanda Costa", duration: "40 min", capacity: 20 },
      ],
      slots: [
        { time: "09:30", available: 18, className: "Alongamento" },
      ],
    },
  };

  // ---------- Dia selecionado ----------
  const getDayName = (date: Date) => {
    const days = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"];
    return days[date.getDay()];
  };

  const todayName = getDayName(selectedDate);
  const todaySchedule = weeklySchedule[todayName];

  return (
    <div className="calendar-container">
      {/* HEADER COM SETA DE VOLTAR */}
      <header className="calendar-header">
        <div className="back-icon" onClick={() => navigate("/dashboard")}>
          <FontAwesomeIcon icon={faArrowLeft} />
        </div>
        <h1>Calendário</h1>
        <div style={{ width: "45px" }}></div> {/* Espaço para alinhamento */}
      </header>

      <section className="calendar-section">
        <ReactCalendar
          locale="pt-BR"
          calendarType="iso8601"
          onClickDay={setSelectedDate}
          value={selectedDate}
          className="custom-calendar"
        />
      </section>

      <section className="aulas-section">
        <h2>🏋️‍♂️ Aulas Disponíveis ({todayName.charAt(0).toUpperCase() + todayName.slice(1)})</h2>

        {todaySchedule ? (
          <>
            <div className="class-grid">
              {todaySchedule.classes.map((aula) => (
                <div key={aula.id} className="class-card">
                  <h3>{aula.name}</h3>
                  <p>Instrutor: {aula.instructor}</p>
                  <p>Duração: {aula.duration}</p>
                  <p>Capacidade: {aula.capacity} alunos</p>
                </div>
              ))}
            </div>
            <div className="class-hours">
              <h3>Horários</h3>
              <div className="slot-list">
                {todaySchedule.slots.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => setSelectedSlot(slot.time)}
                    className={`slot-item ${selectedSlot === slot.time ? "active" : ""}`}
                  >
                    {slot.time} — {slot.className} ({slot.available} vagas)
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <p>Sem aulas disponíveis neste dia 💤</p>
        )}
      </section>
    </div>
  );
}
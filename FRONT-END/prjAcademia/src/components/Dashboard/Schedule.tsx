// import { useState } from "react";
// import "../Dashboard/Schedule.css";

// export default function Schedule() {
//   const gymClasses = [
//     { id: 1, name: "Musculação", instructor: "Carlos Andrade", duration: "60 min", capacity: 20 },
//     { id: 2, name: "Spinning", instructor: "Juliana Torres", duration: "45 min", capacity: 15 },
//     { id: 3, name: "CrossFit", instructor: "Rafael Souza", duration: "60 min", capacity: 25 },
//     { id: 4, name: "Funcional", instructor: "Beatriz Lima", duration: "50 min", capacity: 18 },
//     { id: 5, name: "Yoga", instructor: "Fernanda Alves", duration: "60 min", capacity: 12 },
//   ];

//   const availableSlots = [
//     { time: "06:00", available: 15, class: "Musculação" },
//     { time: "07:30", available: 10, class: "Spinning" },
//     { time: "09:00", available: 18, class: "CrossFit" },
//     { time: "11:00", available: 12, class: "Funcional" },
//     { time: "14:00", available: 8, class: "Yoga" },
//     { time: "17:00", available: 20, class: "Musculação" },
//     { time: "18:30", available: 5, class: "CrossFit" },
//     { time: "19:30", available: 9, class: "Funcional" },
//   ];

//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [selectedSlot, setSelectedSlot] = useState(null);

//     function handleBooking(time: string, class: string): void {
//         throw new Error("Function not implemented.");
//     }

//     function handleBooking(time: string, class?: string, class: string, class: string): void {
//         throw new Error("Function not implemented.");
//     }

//   const handleBooking = (horaAgora, className) => {
//     setSelectedSlot(time);
//     alert(`✅ Aula agendada: ${className} às ${time} - ${selectedDate.toLocaleDateString("pt-BR")}`);
//   };

//   return (
//     <div className="schedule-container">
//       <header className="schedule-header">
//         <h1>Agendar Aula</h1>
//       </header>

//       <main className="schedule-main">
//         <section className="calendar-section">
//           <h2>Selecione o Dia</h2>
//           <input
//             type="date"
//             value={selectedDate.toISOString().substring(0, 10)}
//             onChange={(e) => setSelectedDate(new Date(e.target.value))}
//             className="calendar-input"
//           />
//         </section>

//         <section className="class-section">
//           <h2>Aulas Disponíveis</h2>
//           <div className="class-grid">
//             {gymClasses.map((aula) => (
//               <div key={aula.id} className="class-card">
//                 <h3>{aula.name}</h3>
//                 <p>{aula.instructor}</p>
//                 <span>{aula.duration}</span>
//               </div>
//             ))}
//           </div>
//         </section>

//         <section className="times-section">
//           <h2>
//             Horários -{" "}
//             {selectedDate.toLocaleDateString("pt-BR", {
//               weekday: "long",
//               day: "numeric",
//               month: "long",
//             })}
//           </h2>
//           <div className="times-list">
//             {availableSlots.map((slot) => (
//               <div
//                 key={slot.time}
//                 className={`time-card ${selectedSlot === slot.time ? "selected" : ""}`}
//                 onClick={() => handleBooking(slot.time, slot.class)}
//               >
//                 <div className="time-info">
//                   <strong>{slot.time}</strong>
//                   <p>{slot.class}</p>
//                 </div>
//                 <div className="time-actions">
//                   <span className="badge">{slot.available} vagas</span>
//                   <button className="btn-agendar">
//                     {selectedSlot === slot.time ? "Agendado" : "Agendar"}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

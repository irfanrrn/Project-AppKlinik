import { useState } from "react";
import drAgusImg from "../assets/img/dokter/dr.agus.jpg";
import drAndiImg from "../assets/img/dokter/dr.andi.jpg";
import drBudiImg from "../assets/img/dokter/dr.budi.jpg";
import drMayaImg from "../assets/img/dokter/dr.maya.jpg";
import drRinaImg from "../assets/img/dokter/dr.rina.jpg";
import drSintaImg from "../assets/img/dokter/dr.sinta.jpg";

const dummySchedules = [
    {
        name: "Dr. Agus Widodo",
        specialization: "Dokter Umum",
        from_day: "Senin",
        until_day: "Jumat",
        start_time: "08:00",
        end_time: "14:00",
        image: drAgusImg,
    },
    {
        name: "Dr. Andi Pratama",
        specialization: "Dokter Gigi",
        from_day: "Senin",
        until_day: "Sabtu",
        start_time: "09:00",
        end_time: "15:00",
        image: drAndiImg,
    },
    {
        name: "Dr. Budi Santoso",
        specialization: "Spesialis Anak",
        from_day: "Selasa",
        until_day: "Sabtu",
        start_time: "10:00",
        end_time: "16:00",
        image: drBudiImg,
    },
    {
        name: "Dr. Maya Kusuma",
        specialization: "Spesialis Penyakit Dalam",
        from_day: "Senin",
        until_day: "Kamis",
        start_time: "13:00",
        end_time: "18:00",
        image: drMayaImg,
    },
    {
        name: "Dr. Rina Marlina",
        specialization: "Dokter Umum",
        from_day: "Rabu",
        until_day: "Minggu",
        start_time: "08:00",
        end_time: "14:00",
        image: drRinaImg,
    },
    {
        name: "Dr. Sinta Dewi",
        specialization: "Spesialis Kulit & Kelamin",
        from_day: "Jumat",
        until_day: "Minggu",
        start_time: "11:00",
        end_time: "17:00",
        image: drSintaImg,
    },
];

const DoctorscheduleComponent = () => {
    const [doctors_schedules] = useState(dummySchedules);

    return (
        <>
            <div
                className="container-fluid page-header3 py-5 mb-5 wow fadeIn"
                data-wow-delay="0.1s"
            >
                <div className="container7 py-5">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">
                        Doctor's Schedule
                    </h1>
                </div>
            </div>

            <section className="doctor-profile">
                {doctors_schedules.map((schedule, index) => (
                    <div className="profile-container" key={index}>
                        <div className="profile-image">
                            <img src={schedule.image} alt={schedule.name} />
                        </div>
                        <div className="profile-details">
                            <h2>
                                {schedule.name}
                                <span className="fw-normal ms-2">
                                    ({schedule.specialization})
                                </span>
                            </h2>
                            <p className="fw-bold">Weekdays:</p>
                            <p>{schedule.from_day} - {schedule.until_day}</p>
                            <p className="fw-bold">Doctor's Working Hours:</p>
                            <p>{schedule.start_time} - {schedule.end_time}</p>
                        </div>
                    </div>
                ))}
            </section>
        </>
    );
};

export default DoctorscheduleComponent;

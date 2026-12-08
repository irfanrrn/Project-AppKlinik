import { useState } from "react";

const dummySchedules = [
    {
        name: "Dr. Agus Widodo",
        specialization: "Dokter Umum",
        from_day: "Senin",
        until_day: "Jumat",
        start_time: "08:00",
        end_time: "14:00",
        image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23e0f2fe'/><circle cx='100' cy='75' r='35' fill='%230284c7'/><path d='M40 175c0-33 27-55 60-55s60 22 60 55' fill='%230284c7'/></svg>",
    },
    {
        name: "Dr. Siti Rahmawati",
        specialization: "Dokter Gigi",
        from_day: "Senin",
        until_day: "Sabtu",
        start_time: "09:00",
        end_time: "15:00",
        image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23dcfce7'/><circle cx='100' cy='75' r='35' fill='%2316a34a'/><path d='M40 175c0-33 27-55 60-55s60 22 60 55' fill='%2316a34a'/></svg>",
    },
    {
        name: "Dr. Budi Santoso, Sp.A",
        specialization: "Spesialis Anak",
        from_day: "Selasa",
        until_day: "Sabtu",
        start_time: "10:00",
        end_time: "16:00",
        image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23fef3c7'/><circle cx='100' cy='75' r='35' fill='%23d97706'/><path d='M40 175c0-33 27-55 60-55s60 22 60 55' fill='%23d97706'/></svg>",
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

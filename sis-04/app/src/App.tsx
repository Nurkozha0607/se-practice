
import { useState } from 'react';
import { ROOMS } from './rooms';
import { filterRooms } from './filter';
import { checkRoom } from './booking';

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};

const fmt = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const EQUIPMENT = [
  ...new Set(ROOMS.flatMap(room => room.equipment))
];

export default function App() {
  const [attendees, setAttendees] = useState(1);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [checked, setChecked] = useState(false);

  const matches = filterRooms(ROOMS, {
    attendees,
    equipment
  });

  const room =
    matches.find(r => r.id === roomId) ?? matches[0];

  const validInput =
    Boolean(now && start && (end || endOfDay));

  const result = room && validInput
    ? checkRoom(ROOMS, room.id, {
        now: toMinutes(now),
        start: toMinutes(start),
        end: endOfDay ? 1440 : toMinutes(end)
      })
    : false;

  function toggleEquipment(item: string) {
    setEquipment(previous =>
      previous.includes(item)
        ? previous.filter(e => e !== item)
        : [...previous, item]
    );
  }

  return (
    <main className="page">
      <header>
        <span className="eyebrow">SMART CAMPUS</span>
        <h1>Room Availability Checker</h1>
        <p>Find a suitable room and check its availability.</p>
      </header>

      <section className="panel">
        <h2>Find a room</h2>

        <label>
          Number of attendees
          <input
            type="number"
            min="1"
            value={attendees}
            onChange={e =>
              setAttendees(Math.max(1, Number(e.target.value)))
            }
          />
        </label>

        <h3>Required equipment</h3>

        <div className="equipment">
          {EQUIPMENT.map(item => (
            <label className="checkbox" key={item}>
              <input
                type="checkbox"
                checked={equipment.includes(item)}
                onChange={() => toggleEquipment(item)}
              />
              {item}
            </label>
          ))}
        </div>
      </section>

      <h2>Matching rooms ({matches.length})</h2>

      {matches.length === 0 ? (
        <section className="panel empty" role="status">
          <h3>No rooms match your filters</h3>
          <p>Try fewer attendees or remove equipment filters.</p>
          <button onClick={() => {
            setAttendees(1);
            setEquipment([]);
          }}>
            Reset filters
          </button>
        </section>
      ) : (
        <>
          <div className="room-grid">
            {matches.map(r => (
              <button
                key={r.id}
                className={`room-card ${
                  room.id === r.id ? 'selected' : ''
                }`}
                onClick={() => setRoomId(r.id)}
                aria-pressed={room.id === r.id}
              >
                <strong>{r.name}</strong>
                <span>Capacity: {r.capacity}</span>
                <span>{r.equipment.join(', ')}</span>
                <span className={r.blocked ? 'blocked' : 'active'}>
                  {r.blocked ? 'Blocked' : 'Not blocked'}
                </span>
              </button>
            ))}
          </div>

          <section className="panel">
            <h2>Check availability</h2>
            <p>Selected room: <strong>{room.name}</strong></p>

            <div className="time-grid">
              <label>
                Current time
                <input
                  type="time"
                  value={now}
                  onChange={e => setNow(e.target.value)}
                />
              </label>

              <label>
                Start
                <input
                  type="time"
                  value={start}
                  onChange={e => setStart(e.target.value)}
                />
              </label>

              <label>
                End
                <input
                  type="time"
                  value={end}
                  disabled={endOfDay}
                  onChange={e => setEnd(e.target.value)}
                />
              </label>
            </div>

            <label className="checkbox">
              <input
                type="checkbox"
                checked={endOfDay}
                onChange={e => setEndOfDay(e.target.checked)}
              />
              Ends at 24:00
            </label>

            <button onClick={() => setChecked(true)}>
              Check availability
            </button>

            {checked && (
              <div
                role="status"
                className={`result ${
                  result ? 'available' : 'unavailable'
                }`}
              >
                {!validInput
                  ? 'Fill in all required time fields.'
                  : result
                    ? 'Available'
                    : 'Unavailable'}
              </div>
            )}

            <h3>Existing bookings</h3>

            {room.bookings.length === 0 ? (
              <p>No existing bookings.</p>
            ) : (
              <ul>
                {room.bookings.map((b, i) => (
                  <li key={i}>
                    {fmt(b.start)} – {fmt(b.end)}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      <footer>
        Smart Campus · Fictional room catalog
      </footer>
    </main>
  );
}

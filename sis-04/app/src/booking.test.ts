
import { describe, test, expect } from 'vitest';
import { canBook, checkRoom } from './booking';
import { filterRooms } from './filter';
import type { Room } from './rooms';

const rooms: Room[] = [
    {
        id: 'a',
        name: 'Room A',
        capacity: 10,
        equipment: ['Projector', 'Whiteboard'],
        blocked: false,
        bookings: [{ start: 600, end: 660 }]
    },
    {
        id: 'b',
        name: 'Room B',
        capacity: 20,
        equipment: ['Projector'],
        blocked: false,
        bookings: []
    },
    {
        id: 'c',
        name: 'Room C',
        capacity: 30,
        equipment: ['Projector', 'Computers'],
        blocked: true,
        bookings: []
    },
    {
        id: 'd',
        name: 'Room D',
        capacity: 50,
        equipment: ['Projector', 'Whiteboard', 'Computers'],
        blocked: false,
        bookings: []
    }
];

const base = {
    start: 660,
    end: 720,
    now: 540,
    blocked: false,
    bookings: [{ start: 600, end: 660 }]
};

describe('Booking rules', () => {
    test('AC1: start equal to now is invalid', () => {
        expect(canBook({
            ...base, start: 540, end: 570
        })).toBe(false);
    });

    test('AC1: zero duration is invalid', () => {
        expect(canBook({
            ...base, start: 720, end: 720
        })).toBe(false);
    });

    test('AC1: reversed interval is invalid', () => {
        expect(canBook({
            ...base, start: 750, end: 720
        })).toBe(false);
    });

    test('AC1: end after midnight is invalid', () => {
        expect(canBook({
            ...base, start: 1380, end: 1441
        })).toBe(false);
    });

    test('AC2 B1: exactly 120 minutes is available', () => {
        expect(canBook({
            ...base, start: 720, end: 840
        })).toBe(true);
    });

    test('AC2 B2: 121 minutes is unavailable', () => {
        expect(canBook({
            ...base, start: 720, end: 841
        })).toBe(false);
    });

    test('AC3: blocked room is unavailable', () => {
        expect(canBook({
            ...base, blocked: true
        })).toBe(false);
    });

    test('AC4 B3: touching after is available', () => {
        expect(canBook(base)).toBe(true);
    });

    test('AC4: touching before is available', () => {
        expect(canBook({
            ...base, start: 570, end: 600
        })).toBe(true);
    });

    test('AC4 B4: overlapping is unavailable', () => {
        expect(canBook({
            ...base, start: 630, end: 690
        })).toBe(false);
    });

    test('AC5: booking data remains unchanged', () => {
        const bookings = [{ start: 600, end: 660 }];
        const before = bookings.map(b => ({ ...b }));

        expect(canBook({
            ...base, bookings
        })).toBe(true);

        expect(bookings).toEqual(before);
    });
});

describe('Room catalog and filters', () => {
    test('F1: capacity meets attendee requirement', () => {
        const result = filterRooms(rooms, {
            attendees: 20, equipment: []
        });

        expect(result.map(r => r.id))
            .toEqual(['b', 'c', 'd']);
    });

    test('F2: all selected equipment is required', () => {
        const result = filterRooms(rooms, {
            attendees: 1,
            equipment: ['Projector', 'Whiteboard']
        });

        expect(result.map(r => r.id))
            .toEqual(['a', 'd']);
    });

    test('F3: blocked room stays visible but unavailable', () => {
        const result = filterRooms(rooms, {
            attendees: 30, equipment: ['Computers']
        });

        expect(result.map(r => r.id)).toContain('c');

        expect(checkRoom(rooms, 'c', {
            start: 660, end: 720, now: 540
        })).toBe(false);
    });

    test('F4: no matching rooms returns empty array', () => {
        expect(filterRooms(rooms, {
            attendees: 100, equipment: []
        })).toEqual([]);
    });

    test('F5: selected room uses its own bookings', () => {
        const request = {
            start: 600, end: 660, now: 540
        };

        expect(checkRoom(rooms, 'a', request)).toBe(false);
        expect(checkRoom(rooms, 'b', request)).toBe(true);
    });

    test('B5: capacity equal to attendees is included', () => {
        expect(filterRooms(rooms, {
            attendees: 10, equipment: []
        }).map(r => r.id)).toContain('a');
    });

    test('B6: capacity one below attendees is excluded', () => {
        expect(filterRooms(rooms, {
            attendees: 11, equipment: []
        }).map(r => r.id)).not.toContain('a');
    });

    test('INT: filter rooms then check availability', () => {
        const result = filterRooms(rooms, {
            attendees: 20,
            equipment: ['Projector']
        });

        expect(result[0].id).toBe('b');

        expect(checkRoom(rooms, result[0].id, {
            start: 600, end: 660, now: 540
        })).toBe(true);
    });
});

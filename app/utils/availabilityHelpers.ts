import { TimeBlock, Weekday } from 'app/types/availability.types';

/**
 * Detects if two time blocks overlap
 */
export const detectTimeOverlap = (block1: TimeBlock, block2: TimeBlock): boolean => {
    const start1 = block1.startTime.getTime();
    const end1 = block1.endTime.getTime();
    const start2 = block2.startTime.getTime();
    const end2 = block2.endTime.getTime();

    return (start1 < end2 && end1 > start2);
};

/**
 * Validates all time blocks to ensure no overlaps
 */
export const validateTimeBlocks = (timeBlocks: TimeBlock[]): {
    isValid: boolean;
    message?: string;
} => {
    if (!timeBlocks || timeBlocks.length === 0) {
        return { isValid: false, message: 'At least one time block is required' };
    }

    // Check if start time is before end time for each block
    for (const block of timeBlocks) {
        if (block.startTime.getTime() >= block.endTime.getTime()) {
            return { isValid: false, message: 'Start time must be before end time' };
        }
    }

    // Check for overlaps
    for (let i = 0; i < timeBlocks.length; i++) {
        for (let j = i + 1; j < timeBlocks.length; j++) {
            if (detectTimeOverlap(timeBlocks[i], timeBlocks[j])) {
                return { isValid: false, message: 'Time blocks cannot overlap' };
            }
        }
    }

    return { isValid: true };
};

/**
 * Checks if a date falls within a given date range
 */
export const isDateInRange = (
    date: Date,
    startDate: Date,
    endDate: Date
): boolean => {
    const checkDate = new Date(date).setHours(0, 0, 0, 0);
    const start = new Date(startDate).setHours(0, 0, 0, 0);
    const end = new Date(endDate).setHours(23, 59, 59, 999);

    return checkDate >= start && checkDate <= end;
};

/**
 * Formats a time block for display
 */
/**
 * Formats a single time date object
 */
export const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
};

/**
 * Formats a time block for display
 */
export const formatTimeBlock = (block: TimeBlock): string => {
    return `${formatTime(block.startTime)} - ${formatTime(block.endTime)}`;
};

/**
 * Formats selected weekdays for display
 */
export const formatWeekdays = (weekdays: Weekday[]): string => {
    if (!weekdays || weekdays.length === 0) return 'No days selected';

    if (weekdays.length === 7) return 'Every day';

    // Check for weekdays only (Mon-Fri)
    const weekdayValues = [
        Weekday.MONDAY,
        Weekday.TUESDAY,
        Weekday.WEDNESDAY,
        Weekday.THURSDAY,
        Weekday.FRIDAY,
    ];

    if (weekdays.length === 5 && weekdayValues.every(day => weekdays.includes(day))) {
        return 'Weekdays';
    }

    // Check for weekends only
    if (weekdays.length === 2 &&
        weekdays.includes(Weekday.SATURDAY) &&
        weekdays.includes(Weekday.SUNDAY)) {
        return 'Weekends';
    }

    // Abbreviate day names
    const abbreviations: Record<Weekday, string> = {
        [Weekday.MONDAY]: 'Mon',
        [Weekday.TUESDAY]: 'Tue',
        [Weekday.WEDNESDAY]: 'Wed',
        [Weekday.THURSDAY]: 'Thu',
        [Weekday.FRIDAY]: 'Fri',
        [Weekday.SATURDAY]: 'Sat',
        [Weekday.SUNDAY]: 'Sun',
    };

    return weekdays.map(day => abbreviations[day]).join(', ');
};

/**
 * Formats a date for display
 */
export const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

/**
 * Formats a date range for display
 */
export const formatDateRange = (startDate: Date, endDate: Date): string => {
    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};

/**
 * Creates a new time block with unique ID
 */
export const createTimeBlock = (startTime?: Date, endTime?: Date): TimeBlock => {
    const now = new Date();
    const defaultStart = new Date(now);
    defaultStart.setHours(9, 0, 0, 0);

    const defaultEnd = new Date(now);
    defaultEnd.setHours(17, 0, 0, 0);

    return {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        startTime: startTime || defaultStart,
        endTime: endTime || defaultEnd,
    };
};

/**
 * Gets all weekdays as an array
 */
export const getAllWeekdays = (): Weekday[] => {
    return Object.values(Weekday);
};

/**
 * Gets weekday abbreviation
 */
export const getWeekdayAbbreviation = (weekday: Weekday): string => {
    const abbreviations: Record<Weekday, string> = {
        [Weekday.MONDAY]: 'Mon',
        [Weekday.TUESDAY]: 'Tue',
        [Weekday.WEDNESDAY]: 'Wed',
        [Weekday.THURSDAY]: 'Thu',
        [Weekday.FRIDAY]: 'Fri',
        [Weekday.SATURDAY]: 'Sat',
        [Weekday.SUNDAY]: 'Sun',
    };

    return abbreviations[weekday];
};

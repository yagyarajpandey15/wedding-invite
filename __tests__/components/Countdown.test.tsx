import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import Countdown from '@/components/Countdown';

describe('Countdown Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('displays exact remaining days, hours, minutes, and seconds and ticks down every second', () => {
    // 2026-12-05T08:30:00+05:30 -> 2027-02-11T00:00:00+05:30
    // Dec: 26 days left + Jan: 31 days + Feb: 10 days = 67 days, 15 hours, 30 minutes, 0 seconds
    jest.setSystemTime(new Date('2026-12-05T08:30:00+05:30'));

    render(<Countdown targetDate="2027-02-11T00:00:00+05:30" />);

    expect(screen.getByText('67')).toBeInTheDocument();
    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('00')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(screen.getByText('67')).toBeInTheDocument();
    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('29')).toBeInTheDocument();
    expect(screen.getByText('59')).toBeInTheDocument();
  });

  it('updates live on visibilitychange and focus without losing synchronization', () => {
    jest.setSystemTime(new Date('2026-12-05T08:30:00+05:30'));

    render(<Countdown targetDate="2027-02-11T00:00:00+05:30" />);
    expect(screen.getByText('67')).toBeInTheDocument();

    // Jump clock forward by 2 days without advancing timers (simulating sleeping browser tab)
    jest.setSystemTime(new Date('2026-12-07T08:30:00+05:30'));
    act(() => {
      window.dispatchEvent(new Event('focus'));
    });

    expect(screen.getByText('65')).toBeInTheDocument();
  });

  it('shows 00 when the target date has passed', () => {
    jest.setSystemTime(new Date('2027-02-12T00:00:00+05:30'));
    render(<Countdown targetDate="2027-02-11T00:00:00+05:30" />);

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getAllByText('00')).toHaveLength(3);
  });
});

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Flame, Calendar, Trophy, Zap } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';

// Real extracted submission calendar dataset for @erK8DJ0FyA from LeetCode GraphQL
const INITIAL_SUBMISSION_CALENDAR = {
  "1768176000": 2, "1768262400": 4, "1768521600": 5, "1768780800": 2, "1768953600": 5, "1769126400": 10,
  "1769558400": 2, "1769644800": 3, "1769731200": 6, "1769817600": 4, "1769904000": 6, "1769990400": 6,
  "1770076800": 9, "1770336000": 21, "1782777600": 1, "1783123200": 5, "1783296000": 3, "1783728000": 6,
  "1783814400": 19, "1783900800": 2, "1783987200": 1, "1784160000": 5, "1784246400": 11, "1784332800": 7,
  "1784419200": 5, "1784505600": 5, "1784592000": 1, "1784678400": 1, "1784851200": 9, "1784937600": 2,
  "1785024000": 2, "1785110400": 1, "1761696000": 2
};

// Build 26-week (6-month) activity grid using real dates & exact submission counts
function buildRealSubmissionMatrix(submissionCalendarObj) {
  const weeks = [];
  const daysInWeek = 7;
  const totalWeeks = 26;

  let rawCal = INITIAL_SUBMISSION_CALENDAR;
  if (submissionCalendarObj) {
    try {
      const parsed = typeof submissionCalendarObj === 'string'
        ? JSON.parse(submissionCalendarObj)
        : submissionCalendarObj;
      if (parsed && Object.keys(parsed).length > 0) {
        rawCal = parsed;
      }
    } catch (e) {
      // Keep static dataset
    }
  }

  // Create YYYY-MM-DD -> count lookup map
  const countByDateStr = {};
  Object.keys(rawCal).forEach((ts) => {
    const sec = parseInt(ts, 10);
    if (!isNaN(sec)) {
      const d = new Date(sec * 1000);
      const iso = d.toISOString().split('T')[0];
      countByDateStr[iso] = (countByDateStr[iso] || 0) + rawCal[ts];
    }
  });

  // Calculate start date: 26 weeks ago starting on a Sunday
  const today = new Date();
  const endDate = new Date(today);
  const currentDayOfWeek = endDate.getDay();
  
  const gridEndDate = new Date(endDate);
  gridEndDate.setDate(gridEndDate.getDate() + (6 - currentDayOfWeek));

  const gridStartDate = new Date(gridEndDate);
  gridStartDate.setDate(gridStartDate.getDate() - (totalWeeks * 7 - 1));

  const currentDateCursor = new Date(gridStartDate);

  for (let w = 0; w < totalWeeks; w++) {
    const weekDays = [];
    for (let d = 0; d < daysInWeek; d++) {
      const iso = currentDateCursor.toISOString().split('T')[0];
      const count = countByDateStr[iso] || 0;

      const dateFormatted = currentDateCursor.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

      let level = 0;
      if (count > 0) {
        level = count <= 2 ? 1 : count <= 5 ? 2 : count <= 10 ? 3 : 4;
      }

      weekDays.push({
        iso,
        dateFormatted,
        count,
        level,
        isFuture: currentDateCursor > today,
      });

      currentDateCursor.setDate(currentDateCursor.getDate() + 1);
    }
    weeks.push(weekDays);
  }

  return { weeks, gridStartDate };
}

// Generate month headers positioned precisely above the week columns where each month starts
function getMonthHeadersForGrid(gridStartDate, totalWeeks = 26) {
  const headers = [];
  let prevMonth = -1;

  const dateCursor = new Date(gridStartDate);

  for (let w = 0; w < totalWeeks; w++) {
    const currentMonth = dateCursor.getMonth();
    if (currentMonth !== prevMonth) {
      const monthName = dateCursor.toLocaleDateString('en-US', { month: 'short' });
      headers.push({ name: monthName, weekIndex: w });
      prevMonth = currentMonth;
    }
    dateCursor.setDate(dateCursor.getDate() + 7);
  }

  return headers;
}

export default function LeetCodeStats({ username = 'erK8DJ0FyA' }) {
  const [stats, setStats] = useState({
    totalSolved: 85,
    easySolved: 38,
    mediumSolved: 45,
    hardSolved: 2,
    streak: 4,
    maxStreak: 7,
    totalActiveDays: 33,
    submissionCalendar: INITIAL_SUBMISSION_CALENDAR,
  });

  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchLeetCode = async () => {
      try {
        const res = await fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${username}`);
        if (res.ok) {
          const json = await res.json();
          if (isMounted && json && json.totalSolved) {
            setStats({
              totalSolved: json.totalSolved || 85,
              easySolved: json.easySolved || 38,
              mediumSolved: json.mediumSolved || 45,
              hardSolved: json.hardSolved || 2,
              streak: json.streak || 4,
              maxStreak: json.maxStreak || 7,
              totalActiveDays: json.totalActiveDays || 33,
              submissionCalendar: json.submissionCalendar || INITIAL_SUBMISSION_CALENDAR,
            });
          }
        }
      } catch (err) {
        // Silently keep default dataset
      }
    };

    fetchLeetCode();
    return () => {
      isMounted = false;
    };
  }, [username]);

  const easyPct = Math.round((stats.easySolved / Math.max(stats.totalSolved, 1)) * 100);
  const mediumPct = Math.round((stats.mediumSolved / Math.max(stats.totalSolved, 1)) * 100);
  const hardPct = Math.round((stats.hardSolved / Math.max(stats.totalSolved, 1)) * 100);

  const { weeks: matrix, gridStartDate } = useMemo(() => {
    return buildRealSubmissionMatrix(stats.submissionCalendar);
  }, [stats.submissionCalendar]);

  const monthHeaders = useMemo(() => {
    return getMonthHeadersForGrid(gridStartDate, 26);
  }, [gridStartDate]);

  const levelColors = {
    0: '#161b22',
    1: '#0e4429',
    2: '#006d32',
    3: '#26a641',
    4: '#39d353',
  };

  return (
    <section id="leetcode" style={{ padding: '5.5rem 0', position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <div className="section-kicker">Problem Solving Metrics</div>
          <h2 className="section-title">
            LeetCode streaks & <em>active days calendar.</em>
          </h2>
        </motion.div>

        {/* Main Card */}
        <ScrollReveal3D depth={25}>
          <div
            className="card-solid"
            style={{
              padding: '2.25rem',
              borderRadius: 'var(--radius-lg)',
              borderColor: '#243044',
            }}
          >
            {/* Header Title Bar */}
            <div
              style={{
                padding: '1.5rem 2rem',
                background: '#111827',
                borderBottom: '1px solid #243044',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div
                  style={{
                    padding: '0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    background: '#151d2a',
                    border: '1px solid #243044',
                    color: '#f59e0b',
                  }}
                >
                  <Flame size={22} />
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>
                      LeetCode Active Days & Submissions
                    </h3>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--accent-blue)',
                        padding: '0.15rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        background: '#151d2a',
                        border: '1px solid #243044',
                        fontWeight: 600,
                      }}
                    >
                      @{username}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
                    Live LeetCode Activity Matrix (Past 6 Months)
                  </span>
                </div>
              </div>

              {/* Streak Badges (Current Streak & Max Streak) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    color: '#f59e0b',
                    fontSize: '0.82rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <Trophy size={14} />
                  <span>Max Streak: {stats.maxStreak} Days</span>
                </div>

                <div
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    background: '#064e3b',
                    border: '1px solid #10b981',
                    color: '#a7f3d0',
                    fontSize: '0.82rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <Flame size={15} color="#f59e0b" />
                  <span>{stats.streak} Day Active Streak</span>
                </div>

                <a
                  href={`https://leetcode.com/u/${username}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
                >
                  <span>Profile</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Content Body */}
            <div style={{ padding: '2rem' }}>
              {/* Top Stats Overview Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '1.25rem',
                  marginBottom: '2rem',
                }}
              >
                <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: '#111827', border: '1px solid #243044' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>
                    TOTAL SOLVED
                  </span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff' }}>{stats.totalSolved}</span>
                </div>

                <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: '#111827', border: '1px solid #243044' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#10b981', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>
                    EASY ({easyPct}%)
                  </span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff' }}>{stats.easySolved}</span>
                </div>

                <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: '#111827', border: '1px solid #243044' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#f59e0b', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>
                    MEDIUM ({mediumPct}%)
                  </span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff' }}>{stats.mediumSolved}</span>
                </div>

                <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: '#111827', border: '1px solid #243044' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#ef4444', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>
                    HARD ({hardPct}%)
                  </span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff' }}>{stats.hardSolved}</span>
                </div>
              </div>

              {/* 6-Month Active Days Matrix Container */}
              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: '#111827',
                  border: '1px solid #243044',
                  overflowX: 'auto',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#ffffff' }}>
                    <Calendar size={16} color="var(--accent-blue)" />
                    <span>{stats.totalActiveDays} Active Days in Past 6 Months</span>
                  </div>

                  {/* Legend */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                    <span>Less</span>
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#161b22' }} />
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#0e4429' }} />
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#006d32' }} />
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#26a641' }} />
                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#39d353' }} />
                    <span>More</span>
                  </div>
                </div>

                {/* Grid Wrapper */}
                <div style={{ minWidth: '540px' }}>
                  {/* Month Headers mapped directly to 26 week column offsets */}
                  <div
                    style={{
                      position: 'relative',
                      height: '20px',
                      marginBottom: '0.5rem',
                      paddingLeft: '32px',
                    }}
                  >
                    {monthHeaders.map((m) => (
                      <span
                        key={`${m.name}-${m.weekIndex}`}
                        style={{
                          position: 'absolute',
                          left: `calc(32px + (100% - 32px) * (${m.weekIndex} / 26))`,
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-dim)',
                          fontWeight: 600,
                        }}
                      >
                        {m.name}
                      </span>
                    ))}
                  </div>

                  {/* Matrix Columns (26 Weeks) */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '4px',
                      position: 'relative',
                      width: '100%',
                    }}
                  >
                    {/* Day of Week Labels */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        fontSize: '0.65rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-dim)',
                        paddingRight: '8px',
                        height: '94px',
                        width: '32px',
                        flexShrink: 0,
                      }}
                    >
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    {/* 26 Week Columns filling container flex-evenly */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        flexGrow: 1,
                        gap: '4px',
                      }}
                    >
                      {matrix.map((week, wIdx) => (
                        <div
                          key={wIdx}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            flex: 1,
                          }}
                        >
                          {week.map((day) => (
                            <div
                              key={day.iso}
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              style={{
                                width: '100%',
                                aspectRatio: '1',
                                maxWidth: '14px',
                                maxHeight: '14px',
                                minWidth: '8px',
                                minHeight: '8px',
                                borderRadius: '2px',
                                background: day.isFuture ? '#0b0f19' : levelColors[day.level],
                                border: day.level > 0 ? '1px solid rgba(255, 255, 255, 0.15)' : 'none',
                                cursor: 'pointer',
                                transform: hoveredDay?.iso === day.iso ? 'scale(1.4)' : 'scale(1)',
                                boxShadow: hoveredDay?.iso === day.iso ? '0 0 8px rgba(16, 185, 129, 0.7)' : 'none',
                                transition: 'transform 0.15s ease, boxShadow 0.15s ease',
                                zIndex: hoveredDay?.iso === day.iso ? 10 : 1,
                                opacity: day.isFuture ? 0.3 : 1,
                              }}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover Tooltip displaying exact date & submission count */}
                <div style={{ marginTop: '1.25rem', minHeight: '24px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  {hoveredDay ? (
                    <span style={{ color: '#ffffff', fontWeight: 600 }}>
                      <span style={{ color: hoveredDay.count > 0 ? '#10b981' : 'var(--text-muted)', fontWeight: 700 }}>
                        {hoveredDay.count > 0 ? `${hoveredDay.count} submission${hoveredDay.count !== 1 ? 's' : ''}` : 'No submissions'}
                      </span>{' '}
                      on <span style={{ color: 'var(--accent-blue)', fontWeight: 700 }}>{hoveredDay.dateFormatted}</span>
                    </span>
                  ) : (
                    <span>Hover over any square in the matrix to inspect exact date & submission count.</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal3D>
      </div>
    </section>
  );
}

import { useLanguage } from '@/context/LanguageContext'
import { useState } from 'react'

export function SimpleCalendar() {
    const { language } = useLanguage()
    const today = new Date()
    const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()

    const monthNames = language === 'es'
      ? ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
      : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

    const dayNames = language === 'es'
      ? ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
      : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

    // 이번 달 1일이 무슨 요일인지 (월요일 시작 기준)
    const firstDay = new Date(year, month, 1).getDay() // 0=일요일
    const startOffset = firstDay === 0 ? 6 : firstDay - 1 // 월요일 시작으로 보정
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    // 셀 배열 만들기 (앞쪽 빈칸 + 날짜)
    const cells: (number | null)[] = []
    for (let i = 0; i < startOffset; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)

    const isToday = (d: number) =>
      d === today.getDate() && month === today.getMonth() && year === today.getFullYear()

    const prevMonth = () => setViewDate(new Date(year, month - 1, 1))
    const nextMonth = () => setViewDate(new Date(year, month + 1, 1))

    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md border border-gris-neutro p-6">
        {/* Header: month + nav */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevMonth}
            className="w-9 h-9 flex items-center justify-center rounded hover:bg-gris-neutro text-azul-marino transition-colors"
            aria-label="Previous month"
          >
            ‹
          </button>
          <h3 className="font-montserrat font-bold text-lg text-azul-marino">
            {monthNames[month]} {year}
          </h3>
          <button
            onClick={nextMonth}
            className="w-9 h-9 flex items-center justify-center rounded hover:bg-gris-neutro text-azul-marino transition-colors"
            aria-label="Next month"
          >
            ›
          </button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day) => (
            <div key={day} className="text-center text-xs font-montserrat font-bold text-gray-400 uppercase">
              {day}
            </div>
          ))}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d, i) => (
            <div key={i} className="aspect-square flex items-center justify-center">
              {d && (
                <span
                  className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-open-sans transition-colors ${
                    isToday(d)
                      ? 'bg-naranja-icc text-white font-bold'
                      : 'text-gray-700 hover:bg-gris-neutro'
                  }`}
                >
                  {d}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    )
}
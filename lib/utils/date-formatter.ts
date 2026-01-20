/**
 * Format date string from YYYY-MM format to readable format
 * @param dateString - Date in YYYY-MM format
 * @returns Formatted date string (e.g., "Jan 2023")
 */
export function formatMonthYear(dateString: string): string {
  if (!dateString) return ''
  
  const [year, month] = dateString.split('-')
  if (!year || !month) return dateString
  
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]
  
  const monthIndex = parseInt(month, 10) - 1
  const monthName = monthNames[monthIndex]
  
  if (!monthName) return dateString
  
  return `${monthName} ${year}`
}

/**
 * Format date range for experience/education
 * @param startDate - Start date in YYYY-MM format
 * @param endDate - End date in YYYY-MM format
 * @param current - Whether this is current/ongoing
 * @returns Formatted date range (e.g., "Jan 2020 - Present")
 */
export function formatDateRange(startDate: string, endDate: string, current?: boolean): string {
  const start = formatMonthYear(startDate)
  
  if (current) {
    return start ? `${start} - Present` : 'Present'
  }
  
  const end = formatMonthYear(endDate)
  
  if (start && end) {
    return `${start} - ${end}`
  } else if (start) {
    return start
  } else if (end) {
    return end
  }
  
  return ''
}
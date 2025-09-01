/**
 * Summary Component
 * Displays the parking availability summary
 * @param {number} totalSlots - Total number of parking slots
 * @param {number} occupiedSlots - Number of occupied parking slots
 * @param {number} freeSlots - Number of free parking slots
 */
const Summary = ({ totalSlots, occupiedSlots, freeSlots }) => {
  return (
    <div className="summary">
      <h2 className="summary-title">Parking Availability Summary</h2>
      <div className="summary-stats">
        <div className="stat total">
          <div className="stat-value">{totalSlots}</div>
          <div className="stat-label">Total Slots</div>
        </div>
        <div className="stat occupied">
          <div className="stat-value">{occupiedSlots}</div>
          <div className="stat-label">Occupied</div>
        </div>
        <div className="stat free">
          <div className="stat-value">{freeSlots}</div>
          <div className="stat-label">Free</div>
        </div>
      </div>
    </div>
  )
}

export default Summary
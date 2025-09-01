/**
 * ParkingSlot Component
 * Represents an individual parking slot
 * @param {number} slotNumber - The number/identifier of the parking slot
 * @param {boolean} isOccupied - Whether the slot is occupied or free
 * @param {function} onToggle - Function to call when the slot is clicked
 */
const ParkingSlot = ({ slotNumber, isOccupied, onToggle }) => {
  return (
    <div 
      className={`parking-slot ${isOccupied ? 'occupied' : 'free'}`}
      onClick={() => onToggle(slotNumber)}
    >
      <div className="slot-number">Slot {slotNumber}</div>
      <div className="slot-status">{isOccupied ? 'Occupied' : 'Free'}</div>
    </div>
  )
}

export default ParkingSlot
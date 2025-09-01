import { useState } from 'react'
import Navbar from '../components/Navbar'
import ParkingSlot from '../components/ParkingSlot'
import Summary from '../components/Summary'

/**
 * ParkingLot Page Component
 * Main page that manages the parking slot states and renders all components
 */
const ParkingLot = () => {
  // Number of parking slots to display
  const TOTAL_SLOTS = 10
  
  // Initialize state for parking slots
  const [slots, setSlots] = useState(
    // Create an array of slot objects with initial occupied status set to false
    Array.from({ length: TOTAL_SLOTS }, (_, index) => ({
      id: index + 1,
      occupied: false
    }))
  )

  /**
   * Toggles the occupied status of a parking slot
   * @param {number} slotNumber - The number of the slot to toggle
   */
  const toggleSlotStatus = (slotNumber) => {
    setSlots(prevSlots => 
      prevSlots.map(slot => 
        slot.id === slotNumber 
          ? { ...slot, occupied: !slot.occupied } 
          : slot
      )
    )
  }

  // Calculate summary statistics
  const totalSlots = slots.length
  const occupiedSlots = slots.filter(slot => slot.occupied).length
  const freeSlots = totalSlots - occupiedSlots

  return (
    <div className="parking-lot-page">
      <Navbar />
      
      <div className="container">
        <Summary 
          totalSlots={totalSlots}
          occupiedSlots={occupiedSlots}
          freeSlots={freeSlots}
        />
        
        <div className="parking-grid">
          {slots.map(slot => (
            <ParkingSlot
              key={slot.id}
              slotNumber={slot.id}
              isOccupied={slot.occupied}
              onToggle={toggleSlotStatus}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ParkingLot
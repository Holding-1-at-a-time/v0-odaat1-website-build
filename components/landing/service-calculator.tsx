"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Check } from "lucide-react"

interface ServiceCalculatorProps {
  serviceName: string
  basePrice: number
}

export function ServiceCalculator({ serviceName, basePrice }: ServiceCalculatorProps) {
  const [vehicleSize, setVehicleSize] = useState("sedan")
  const [addOns, setAddOns] = useState<string[]>([])

  const vehiclePricing = {
    sedan: 1.0,
    suv: 1.3,
    truck: 1.3,
    luxury: 1.5,
  }

  const availableAddOns = [
    { id: "interior", name: "Interior Deep Clean", price: 50 },
    { id: "engine", name: "Engine Bay Detail", price: 75 },
    { id: "headlights", name: "Headlight Restoration", price: 100 },
    { id: "wheels", name: "Wheel & Tire Detail", price: 60 },
  ]

  const toggleAddOn = (id: string) => {
    setAddOns((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]))
  }

  const calculateTotal = () => {
    const vehicleMultiplier = vehiclePricing[vehicleSize as keyof typeof vehiclePricing]
    const baseTotal = basePrice * vehicleMultiplier
    const addOnsTotal = availableAddOns
      .filter((addon) => addOns.includes(addon.id))
      .reduce((sum, addon) => sum + addon.price, 0)
    return baseTotal + addOnsTotal
  }

  const total = calculateTotal()
  const deposit = total * 0.2

  return (
    <section className="py-16 bg-background">
      <div className="container max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Calculate Your {serviceName} Cost</h2>
          <p className="text-lg text-muted-foreground">Get an instant quote for your vehicle</p>
        </div>

        <Card className="p-6 md:p-8">
          <div className="space-y-6">
            {/* Vehicle Size */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Select Your Vehicle Type</Label>
              <RadioGroup value={vehicleSize} onValueChange={setVehicleSize}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.keys(vehiclePricing).map((size) => (
                    <label
                      key={size}
                      className={`flex items-center space-x-2 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        vehicleSize === size ? "border-primary bg-primary/5" : "border-muted hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value={size} id={size} />
                      <Label htmlFor={size} className="cursor-pointer capitalize">
                        {size}
                      </Label>
                    </label>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {/* Add-ons */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">Add Extra Services (Optional)</Label>
              <div className="grid md:grid-cols-2 gap-3">
                {availableAddOns.map((addon) => (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddOn(addon.id)}
                    aria-pressed={addOns.includes(addon.id)}
                    className={`flex items-center justify-between p-4 border-2 rounded-lg transition-colors text-left ${
                      addOns.includes(addon.id) ? "border-primary bg-primary/5" : "border-muted hover:border-primary/50"
                    }`}
                  >
                    <div>
                      <p className="font-medium">{addon.name}</p>
                      <p className="text-sm text-muted-foreground">+${addon.price}</p>
                      <span>${addon.price.toFixed(2)}</span>                    {addOns.includes(addon.id) && <Check className="w-5 h-5 text-primary" />}
                  </button>                ))}              </div>
            </div>

            {/* Price Breakdown */}
            <div className="border-t pt-6 mt-6">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-muted-foreground">
                  <span>
                    {serviceName} ({vehicleSize})
                  </span>
                  <span>${(basePrice * vehiclePricing[vehicleSize as keyof typeof vehiclePricing]).toFixed(2)}</span>
                </div>
                {availableAddOns
                  .filter((addon) => addOns.includes(addon.id))
                  .map((addon) => (
                    <div key={addon.id} className="flex justify-between text-muted-foreground">
                      <span>{addon.name}</span>
                      <span>${addon.price}</span>
                    </div>
                  ))}
              </div>

              <div className="flex justify-between text-2xl font-bold border-t pt-4">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-lg text-primary mt-2">
                <span>Deposit Required (20%)</span>
                <span>${deposit.toFixed(2)}</span>
              </div>

              <Button size="lg" className="w-full mt-6">
                Book Now - Reserve with ${deposit.toFixed(2)} Deposit
              </Button>

              <p className="text-sm text-center text-muted-foreground mt-4">
                Free valet service included • Serving all San Antonio neighborhoods
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

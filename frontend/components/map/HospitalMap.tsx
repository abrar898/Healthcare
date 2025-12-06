'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'

interface Hospital {
    _id: string
    name: string
    location: string
    latitude: number | null
    longitude: number | null
    phone: string | null
    specialization: string[]
    distance?: number
}

interface HospitalMapProps {
    hospitals: Hospital[]
    userLocation: { lat: number; lng: number }
    selectedHospital: Hospital | null
    onSelectHospital: (hospital: Hospital) => void
}

function HospitalMap({ hospitals, userLocation, selectedHospital, onSelectHospital }: HospitalMapProps) {
    const mapRef = useRef<L.Map | null>(null)
    const mapContainerRef = useRef<HTMLDivElement>(null)
    const markersRef = useRef<{ [key: string]: L.Marker }>({})
    const routeLineRef = useRef<L.Polyline | null>(null)

    // Initialize map
    useEffect(() => {
        if (!mapContainerRef.current || mapRef.current) return

        // Create map
        const map = L.map(mapContainerRef.current).setView([userLocation.lat, userLocation.lng], 12)

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map)

        mapRef.current = map

        // Add user location marker
        const userIcon = L.divIcon({
            html: `<div style="background: #3B82F6; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
            className: 'user-marker',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        })

        L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
            .addTo(map)
            .bindPopup('<strong>📍 Your Location</strong>')

        // Add hospital markers
        hospitals.forEach(hospital => {
            if (!hospital.latitude || !hospital.longitude) return

            const hospitalIcon = L.divIcon({
                html: `<div style="background: #EF4444; width: 30px; height: 30px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"><span style="transform: rotate(45deg); color: white; font-weight: bold; font-size: 14px;">H</span></div>`,
                className: 'hospital-marker',
                iconSize: [30, 30],
                iconAnchor: [15, 30]
            })

            const marker = L.marker([hospital.latitude, hospital.longitude], { icon: hospitalIcon })
                .addTo(map)
                .bindPopup(`
                    <div style="min-width: 180px;">
                        <strong style="font-size: 13px;">${hospital.name}</strong>
                        <p style="font-size: 11px; color: #666; margin: 4px 0;">${hospital.location}</p>
                        ${hospital.distance !== undefined ? `<p style="font-size: 11px; color: #3B82F6; font-weight: 500;">📏 ${hospital.distance.toFixed(1)} km away</p>` : ''}
                        ${hospital.phone ? `<p style="font-size: 11px; color: #666;">📞 ${hospital.phone}</p>` : ''}
                        <button onclick="window.open('https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${hospital.latitude},${hospital.longitude}', '_blank')" style="width: 100%; margin-top: 8px; padding: 6px 8px; background: #3B82F6; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 11px;">🧭 Get Directions</button>
                    </div>
                `)

            marker.on('click', () => {
                onSelectHospital(hospital)
            })

            markersRef.current[hospital._id] = marker
        })

        return () => {
            map.remove()
            mapRef.current = null
        }
    }, [userLocation, hospitals, onSelectHospital])

    // Update when selected hospital changes
    useEffect(() => {
        if (!mapRef.current) return

        // Remove old route line
        if (routeLineRef.current) {
            routeLineRef.current.remove()
            routeLineRef.current = null
        }

        // Update marker icons and draw route
        Object.entries(markersRef.current).forEach(([id, marker]) => {
            const isSelected = selectedHospital?._id === id
            const hospital = hospitals.find(h => h._id === id)

            if (!hospital?.latitude || !hospital?.longitude) return

            const icon = L.divIcon({
                html: `<div style="background: ${isSelected ? '#10B981' : '#EF4444'}; width: ${isSelected ? '36px' : '30px'}; height: ${isSelected ? '36px' : '30px'}; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"><span style="transform: rotate(45deg); color: white; font-weight: bold; font-size: ${isSelected ? '16px' : '14px'};">H</span></div>`,
                className: 'hospital-marker',
                iconSize: isSelected ? [36, 36] : [30, 30],
                iconAnchor: isSelected ? [18, 36] : [15, 30]
            })
            marker.setIcon(icon)
        })

        // Draw route line to selected hospital
        if (selectedHospital?.latitude && selectedHospital?.longitude) {
            routeLineRef.current = L.polyline(
                [[userLocation.lat, userLocation.lng], [selectedHospital.latitude, selectedHospital.longitude]],
                { color: '#3B82F6', weight: 3, opacity: 0.7, dashArray: '10, 10' }
            ).addTo(mapRef.current)

            // Fit bounds to show both points
            const bounds = L.latLngBounds(
                [userLocation.lat, userLocation.lng],
                [selectedHospital.latitude, selectedHospital.longitude]
            )
            mapRef.current.fitBounds(bounds, { padding: [50, 50] })
        }
    }, [selectedHospital, hospitals, userLocation])

    return (
        <div
            ref={mapContainerRef}
            style={{ height: '600px', width: '100%' }}
            className="rounded-xl z-0"
        />
    )
}

export default HospitalMap

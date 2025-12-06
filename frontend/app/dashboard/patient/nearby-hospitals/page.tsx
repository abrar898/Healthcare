'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layouts/DashboardLayout'
import dynamic from 'next/dynamic'
import { toast } from 'react-toastify'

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

// Dynamic import for Leaflet components (no SSR) with proper typing
const HospitalMapComponent = dynamic(
    () => import('@/components/map/HospitalMap').then(mod => mod.default),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-[500px] bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-3"></div>
                    <p className="text-gray-500">Loading map...</p>
                </div>
            </div>
        )
    }
)

export default function NearbyHospitalsPage() {
    const [hospitals, setHospitals] = useState<Hospital[]>([])
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
    const [loading, setLoading] = useState(true)
    const [locationError, setLocationError] = useState<string | null>(null)
    const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null)

    useEffect(() => {
        // Get user's location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    })
                    setLocationError(null)
                },
                (error) => {
                    console.error('Location error:', error)
                    setLocationError('Unable to get your location. Using default location.')
                    // Default to Islamabad if location fails
                    setUserLocation({ lat: 33.6844, lng: 73.0479 })
                },
                { enableHighAccuracy: true }
            )
        } else {
            setLocationError('Geolocation is not supported by your browser')
            setUserLocation({ lat: 33.6844, lng: 73.0479 })
        }

        fetchHospitals()
    }, [])

    const fetchHospitals = async () => {
        try {
            const token = localStorage.getItem('token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/hospitals`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            if (response.ok) {
                const data = await response.json()
                setHospitals(data.filter((h: Hospital) => h.latitude && h.longitude))
            }
        } catch (error) {
            console.error('Failed to fetch hospitals:', error)
            toast.error('Failed to load hospitals')
        } finally {
            setLoading(false)
        }
    }

    // Calculate distance between two coordinates (Haversine formula)
    const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
        const R = 6371 // Earth's radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180
        const dLng = (lng2 - lng1) * Math.PI / 180
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2)
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
        return R * c
    }

    // Get hospitals sorted by distance
    const sortedHospitals = userLocation
        ? hospitals
            .map(h => ({
                ...h,
                distance: h.latitude && h.longitude
                    ? calculateDistance(userLocation.lat, userLocation.lng, h.latitude, h.longitude)
                    : 999
            }))
            .sort((a, b) => a.distance - b.distance)
        : hospitals

    const openDirections = (hospital: Hospital) => {
        if (userLocation && hospital.latitude && hospital.longitude) {
            const url = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${hospital.latitude},${hospital.longitude}`
            window.open(url, '_blank')
        }
    }

    if (loading) {
        return (
            <DashboardLayout role="patient">
                <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-3"></div>
                        <p className="text-gray-500">Finding nearby hospitals...</p>
                    </div>
                </div>
            </DashboardLayout>
        )
    }

    return (
        <DashboardLayout role="patient">
            <div className="p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <span className="text-2xl">📍</span> Nearby Hospitals
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            {userLocation ? 'Showing hospitals near your location' : 'Loading your location...'}
                        </p>
                    </div>
                    {locationError && (
                        <div className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-sm">
                            ⚠️ {locationError}
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Map */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
                            {userLocation && (
                                <HospitalMapComponent
                                    hospitals={sortedHospitals}
                                    userLocation={userLocation}
                                    selectedHospital={selectedHospital}
                                    onSelectHospital={setSelectedHospital}
                                />
                            )}
                        </div>
                    </div>

                    {/* Hospital List */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-[600px] overflow-hidden flex flex-col">
                            <div className="p-3 border-b border-gray-100 dark:border-gray-700">
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Hospitals ({sortedHospitals.length})
                                </h2>
                            </div>
                            <div className="flex-1 overflow-y-auto">
                                {sortedHospitals.map((hospital, index) => (
                                    <div
                                        key={hospital._id}
                                        className={`p-3 border-b border-gray-50 dark:border-gray-700 cursor-pointer transition-colors ${selectedHospital?._id === hospital._id
                                            ? 'bg-blue-50 dark:bg-blue-900/20'
                                            : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                                            }`}
                                        onClick={() => setSelectedHospital(hospital)}
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${index === 0 ? 'bg-green-500' : index < 3 ? 'bg-blue-500' : 'bg-gray-400'
                                                }`}>
                                                {index + 1}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                                    {hospital.name}
                                                </h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                                    {hospital.location}
                                                </p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    {hospital.distance !== undefined && (
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${hospital.distance < 5
                                                            ? 'bg-green-100 text-green-700'
                                                            : hospital.distance < 10
                                                                ? 'bg-yellow-100 text-yellow-700'
                                                                : 'bg-gray-100 text-gray-700'
                                                            }`}>
                                                            {hospital.distance.toFixed(1)} km
                                                        </span>
                                                    )}
                                                    {index === 0 && (
                                                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                                                            Nearest
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex gap-2 mt-2 ml-11">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    openDirections(hospital)
                                                }}
                                                className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                                            >
                                                🧭 Directions
                                            </button>
                                            {hospital.phone && (
                                                <a
                                                    href={`tel:${hospital.phone}`}
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="text-xs px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                                                >
                                                    📞 Call
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {sortedHospitals.length === 0 && (
                                    <div className="p-6 text-center text-gray-500">
                                        <p>No hospitals with location data found</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Selected Hospital Details */}
                {selectedHospital && (
                    <div className="mt-4 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-gray-900 dark:text-white">{selectedHospital.name}</h2>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">{selectedHospital.location}</p>
                            </div>
                            <button
                                onClick={() => openDirections(selectedHospital)}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <span>🧭</span> Get Directions
                            </button>
                        </div>

                        {selectedHospital.specialization && selectedHospital.specialization.length > 0 && (
                            <div className="mt-3">
                                <p className="text-xs text-gray-500 mb-2">Specializations:</p>
                                <div className="flex flex-wrap gap-2">
                                    {selectedHospital.specialization.map((spec, i) => (
                                        <span key={i} className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                                            {spec}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {selectedHospital.distance !== undefined && (
                            <div className="mt-3 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                <span>📏 Distance: <strong>{selectedHospital.distance.toFixed(1)} km</strong></span>
                                <span>🚗 Est. time: <strong>~{Math.round(selectedHospital.distance * 3)} min</strong></span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

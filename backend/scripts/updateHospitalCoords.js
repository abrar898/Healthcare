/**
 * Script to update hospitals with coordinates
 * Run with: npm run update-hospital-coords
 */

require('dotenv').config()
const mongoose = require('mongoose')
const Hospital = require('../models/hospital')

// Coordinates for hospitals in Rawalpindi and Islamabad
const hospitalCoordinates = {
    // ISLAMABAD
    'Shifa International Hospital': { lat: 33.6938, lng: 73.0551 },
    'Maroof International Hospital': { lat: 33.6985, lng: 73.0228 },
    'Pakistan Institute of Medical Sciences (PIMS)': { lat: 33.7026, lng: 73.0589 },
    'Advanced International Hospital': { lat: 33.7018, lng: 73.0567 },
    'Quaid-E-Azam International Hospital': { lat: 33.6500, lng: 72.9800 },
    'Dr. Akbar Niazi Teaching Hospital': { lat: 33.7600, lng: 73.1500 },
    'Islamabad Private Hospital': { lat: 33.7294, lng: 73.0931 },
    'Shifa Medical Center G-10': { lat: 33.6862, lng: 73.0140 },
    'KRL Hospital': { lat: 33.6960, lng: 73.0423 },
    'PNS Hafeez Hospital': { lat: 33.7150, lng: 73.0700 },
    'Kulsum International Hospital': { lat: 33.6887, lng: 73.0100 },
    'Nuclear Oncology & Radiotherapy Institute (NORI)': { lat: 33.7026, lng: 73.0580 },
    'Capital International Hospital': { lat: 33.6750, lng: 73.0750 },
    'Ali Medical Centre (AMC)': { lat: 33.7100, lng: 73.0450 },

    // RAWALPINDI
    'Rawalpindi International Hospital': { lat: 33.6200, lng: 73.0700 },
    'Hearts International Hospital': { lat: 33.5970, lng: 73.0650 },
    'Bilal Hospital': { lat: 33.6150, lng: 73.0650 },
    'Al Ihsan Hospital': { lat: 33.5970, lng: 73.0550 },
    'Maryam Memorial Hospital': { lat: 33.5800, lng: 73.0300 },
    'Medicent Hospital': { lat: 33.5200, lng: 73.0900 },
    'Spring North Hospital': { lat: 33.5100, lng: 73.1000 },
    'Nazeer Begum Memorial Hospital': { lat: 33.5050, lng: 73.0850 },
    'Holy Family Hospital': { lat: 33.5950, lng: 73.0500 },
    'Benazir Bhutto Hospital (BBH)': { lat: 33.5970, lng: 73.0480 },
    'District Headquarter Hospital (DHQ)': { lat: 33.5900, lng: 73.0600 },
    'CMH Rawalpindi (Combined Military Hospital)': { lat: 33.5850, lng: 73.0700 },
    'Fauji Foundation Hospital': { lat: 33.5600, lng: 73.0800 },
    'Satellite Specialist Clinic': { lat: 33.6100, lng: 73.0550 },
    'Reliance Hospital': { lat: 33.5150, lng: 73.0950 }
}

async function updateCoordinates() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('✅ Connected to MongoDB')

        let updatedCount = 0
        let skippedCount = 0

        for (const [name, coords] of Object.entries(hospitalCoordinates)) {
            const result = await Hospital.findOneAndUpdate(
                { name: name },
                { latitude: coords.lat, longitude: coords.lng },
                { new: true }
            )

            if (result) {
                console.log(`✅ Updated: ${name} (${coords.lat}, ${coords.lng})`)
                updatedCount++
            } else {
                console.log(`⏭️  Not found: ${name}`)
                skippedCount++
            }
        }

        console.log('\n📊 Summary:')
        console.log(`   - Updated: ${updatedCount} hospitals`)
        console.log(`   - Not found: ${skippedCount}`)

        process.exit(0)
    } catch (error) {
        console.error('❌ Error:', error)
        process.exit(1)
    }
}

module.exports = { hospitalCoordinates }

if (require.main === module) {
    updateCoordinates()
}

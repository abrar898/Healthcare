/**
 * Seed script for hospitals in Rawalpindi and Islamabad
 * Run with: npm run seed-hospitals
 */

require('dotenv').config()
const mongoose = require('mongoose')
const Hospital = require('../models/hospital')

const hospitals = [
    // ============ ISLAMABAD HOSPITALS ============
    {
        name: 'Shifa International Hospital',
        location: 'Pitras Bukhari Road, Sector H-8/4, Islamabad',
        specialization: ['Cardiology', 'Neurology', 'Oncology', 'Orthopedics', 'General Medicine', 'Emergency']
    },
    {
        name: 'Maroof International Hospital',
        location: '10th Ave F-10/3, F-10 Markaz, Islamabad',
        specialization: ['Cardiology', 'Gastroenterology', 'Nephrology', 'General Medicine']
    },
    {
        name: 'Pakistan Institute of Medical Sciences (PIMS)',
        location: 'G-8/3, Islamabad',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics', 'Gynecology', 'Cardiology', 'Emergency']
    },
    {
        name: 'Advanced International Hospital',
        location: 'G-8 Markaz, Islamabad',
        specialization: ['Cardiology', 'Neurology', 'Orthopedics', 'General Surgery']
    },
    {
        name: 'Quaid-E-Azam International Hospital',
        location: 'Near Golra Morr, H-13, Main Peshawar Road, Islamabad',
        specialization: ['Cardiology', 'Neurology', 'Oncology', 'General Medicine']
    },
    {
        name: 'Dr. Akbar Niazi Teaching Hospital',
        location: 'Bhara Kahu, Phulgran, Murree Rd, Islamabad',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics', 'Gynecology']
    },
    {
        name: 'Islamabad Private Hospital',
        location: 'Ataturk Ave, Blue Area, Islamabad',
        specialization: ['General Medicine', 'Cardiology', 'Orthopedics']
    },
    {
        name: 'Shifa Medical Center G-10',
        location: '3rd Road, G-10/4, Islamabad',
        specialization: ['General Medicine', 'Pediatrics', 'Gynecology']
    },
    {
        name: 'KRL Hospital',
        location: 'Sector G-9/1, Islamabad',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics']
    },
    {
        name: 'PNS Hafeez Hospital',
        location: 'Sector E-8, Islamabad',
        specialization: ['General Medicine', 'Surgery', 'Cardiology', 'Orthopedics']
    },
    {
        name: 'Kulsum International Hospital',
        location: 'Street 1, Sector F-11, Islamabad',
        specialization: ['Cardiology', 'Neurology', 'Oncology', 'General Surgery']
    },
    {
        name: 'Nuclear Oncology & Radiotherapy Institute (NORI)',
        location: 'G-8/3, Islamabad',
        specialization: ['Oncology', 'Radiology', 'Nuclear Medicine']
    },
    {
        name: 'Capital International Hospital',
        location: 'I-8/3, Islamabad',
        specialization: ['Cardiology', 'Neurology', 'Orthopedics', 'General Medicine']
    },
    {
        name: 'Ali Medical Centre (AMC)',
        location: 'F-8 Markaz, Islamabad',
        specialization: ['General Medicine', 'Pediatrics', 'Gynecology']
    },

    // ============ RAWALPINDI HOSPITALS ============
    {
        name: 'Rawalpindi International Hospital',
        location: '57/A-Block A, Satellite Town, Iran Road, Rawalpindi',
        specialization: ['Cardiology', 'Neurology', 'Orthopedics', 'Emergency', 'General Surgery']
    },
    {
        name: 'Hearts International Hospital',
        location: 'Plot 192-A, Mall Road, Near PC Hotel, Saddar, Cantt, Rawalpindi',
        specialization: ['Cardiology', 'Cardiac Surgery', 'General Medicine']
    },
    {
        name: 'Bilal Hospital',
        location: '38-A, Satellite Town, Sadiqabad Road, Rawalpindi',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics', 'Gynecology']
    },
    {
        name: 'Al Ihsan Hospital',
        location: 'Near Mureer Chowk, 142 Murree Rd, Saddar, Rawalpindi',
        specialization: ['General Medicine', 'Surgery', 'Orthopedics']
    },
    {
        name: 'Maryam Memorial Hospital',
        location: '2/311, Peshawar Road, Rawalpindi',
        specialization: ['General Medicine', 'Pediatrics', 'Gynecology']
    },
    {
        name: 'Medicent Hospital',
        location: '44 Marina Commercial, Corniche Road Phase 4, Bahria Town, Rawalpindi',
        specialization: ['Cardiology', 'Neurology', 'Orthopedics', 'General Medicine']
    },
    {
        name: 'Spring North Hospital',
        location: 'Intellectual Village, Bahria Town, Rawalpindi',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics', 'Gynecology']
    },
    {
        name: 'Nazeer Begum Memorial Hospital',
        location: '143 Hub Commercial, Phase 8, Bahria Town, Rawalpindi',
        specialization: ['General Medicine', 'Pediatrics', 'Gynecology']
    },
    {
        name: 'Holy Family Hospital',
        location: 'Murree Road, Rawalpindi',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics', 'Gynecology', 'Emergency']
    },
    {
        name: 'Benazir Bhutto Hospital (BBH)',
        location: 'Murree Road, Rawalpindi',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics', 'Gynecology', 'Emergency']
    },
    {
        name: 'District Headquarter Hospital (DHQ)',
        location: 'Rawal Road, Rawalpindi',
        specialization: ['General Medicine', 'Surgery', 'Pediatrics', 'Gynecology']
    },
    {
        name: 'CMH Rawalpindi (Combined Military Hospital)',
        location: 'The Mall Road, Rawalpindi Cantt',
        specialization: ['General Medicine', 'Surgery', 'Cardiology', 'Neurology', 'Orthopedics', 'Emergency']
    },
    {
        name: 'Fauji Foundation Hospital',
        location: 'Fauji Foundation Colony, Rawalpindi',
        specialization: ['General Medicine', 'Surgery', 'Cardiology', 'Orthopedics']
    },
    {
        name: 'Satellite Specialist Clinic',
        location: '1, E-23 Saidpur Rd, Block E, Satellite Town, Rawalpindi',
        specialization: ['General Medicine', 'Dermatology', 'ENT']
    },
    {
        name: 'Reliance Hospital',
        location: 'Bahria Town Phase 7, Rawalpindi',
        specialization: ['General Medicine', 'Cardiology', 'Pediatrics']
    }
]

async function seedHospitals() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI)
        console.log('✅ Connected to MongoDB')

        // Get existing hospital count
        const existingCount = await Hospital.countDocuments()
        console.log(`📊 Existing hospitals: ${existingCount}`)

        // Insert new hospitals (skip if name already exists)
        let addedCount = 0
        let skippedCount = 0

        for (const hospital of hospitals) {
            const exists = await Hospital.findOne({ name: hospital.name })
            if (exists) {
                console.log(`⏭️  Skipping: ${hospital.name} (already exists)`)
                skippedCount++
                continue
            }

            await Hospital.create(hospital)
            console.log(`✅ Added: ${hospital.name}`)
            addedCount++
        }

        console.log('\n📊 Summary:')
        console.log(`   - Added: ${addedCount} hospitals`)
        console.log(`   - Skipped: ${skippedCount} hospitals (already exist)`)
        console.log(`   - Total now: ${await Hospital.countDocuments()} hospitals`)

        process.exit(0)
    } catch (error) {
        console.error('❌ Error seeding hospitals:', error)
        process.exit(1)
    }
}

module.exports = { hospitals }

if (require.main === module) {
    seedHospitals()
}

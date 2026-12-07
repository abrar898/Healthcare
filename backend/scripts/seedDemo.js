/**
 * Idempotent demo seed, safe to run on every deploy.
 *
 * Creates one account per role (password: demo1234), a few extra doctors,
 * hospitals with map coordinates and the pharmacy catalogue. Existing records
 * are left untouched; nothing is deleted.
 *
 * Run with: npm run seed:demo
 */
require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const User = require('../models/user')
const Admin = require('../models/admin')
const Doctor = require('../models/doctor')
const Patient = require('../models/patient')
const Hospital = require('../models/hospital')
const Medication = require('../models/medication')
const { hospitals } = require('./seedHospitals')
const { medications } = require('./seedMedications')
const { hospitalCoordinates } = require('./updateHospitalCoords')

const PASSWORD = 'demo1234'

const ACCOUNTS = [
    { role: 'admin', name: 'Ayesha Admin', email: 'admin@demo.care' },
    { role: 'doctor', name: 'Dr. Sara Khan', email: 'doctor@demo.care', specialization: 'General Medicine' },
    { role: 'patient', name: 'Ali Raza', email: 'patient@demo.care', age: 34, gender: 'male' },
    { role: 'lhw', name: 'Nadia Bibi', email: 'lhw@demo.care' },
    { role: 'pharmacist', name: 'Usman Tariq', email: 'pharmacist@demo.care' },
    { role: 'doctor', name: 'Dr. Hamza Malik', email: 'hamza.malik@demo.care', specialization: 'Cardiology' },
    { role: 'doctor', name: 'Dr. Fatima Noor', email: 'fatima.noor@demo.care', specialization: 'Pediatrics' },
    { role: 'doctor', name: 'Dr. Bilal Ahmed', email: 'bilal.ahmed@demo.care', specialization: 'Dermatology' },
]

const WEEKDAY_SLOTS = [
    { from: '09:00', to: '10:00' }, { from: '10:00', to: '11:00' },
    { from: '11:00', to: '12:00' }, { from: '14:00', to: '15:00' },
    { from: '15:00', to: '16:00' },
]

async function ensureAccount(account, hash) {
    let user = await User.findOne({ email: account.email })
    if (!user) {
        user = await User.create({ email: account.email, password: hash, role: account.role, name: account.name })
        console.log(`  + ${account.role.padEnd(10)} ${account.email}`)
    }
    if (account.role === 'admin' && !(await Admin.findOne({ userId: user._id }))) {
        await Admin.create({ userId: user._id, name: account.name })
    }
    if (account.role === 'doctor' && !(await Doctor.findOne({ userId: user._id }))) {
        await Doctor.create({ userId: user._id, name: account.name, specialization: account.specialization, availability: WEEKDAY_SLOTS })
    }
    if (account.role === 'patient' && !(await Patient.findOne({ userId: user._id }))) {
        await Patient.create({ userId: user._id, name: account.name, age: account.age, gender: account.gender })
    }
    return user
}

async function seedDemo() {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/healthcare'
    await mongoose.connect(uri)
    console.log('Seeding demo data...')

    const hash = await bcrypt.hash(PASSWORD, 10)
    for (const account of ACCOUNTS) await ensureAccount(account, hash)

    let added = 0
    for (const h of hospitals) {
        const coords = hospitalCoordinates[h.name]
        const res = await Hospital.updateOne(
            { name: h.name },
            { $setOnInsert: { ...h, latitude: coords?.lat ?? null, longitude: coords?.lng ?? null } },
            { upsert: true },
        )
        added += res.upsertedCount
    }
    // Fill in coordinates for hospitals created before coordinates existed.
    for (const [name, c] of Object.entries(hospitalCoordinates)) {
        await Hospital.updateOne({ name, latitude: null }, { latitude: c.lat, longitude: c.lng })
    }
    console.log(`  hospitals: +${added} (${await Hospital.countDocuments()} total)`)

    // Demo doctors are pre-approved, available, and attached to a matching hospital.
    const doctors = await Doctor.find({ name: { $in: ACCOUNTS.filter((a) => a.role === 'doctor').map((a) => a.name) } })
    for (const doctor of doctors) {
        const hospital = await Hospital.findOne({ specialization: doctor.specialization }) || await Hospital.findOne()
        if (hospital && !hospital.doctors.some((id) => id.equals(doctor._id))) {
            hospital.doctors.push(doctor._id)
            await hospital.save()
        }
        if (doctor.status !== 'approved' || !doctor.hospitalId) {
            doctor.status = 'approved'
            doctor.approvedAt = doctor.approvedAt || new Date()
            doctor.isAvailable = true
            doctor.currentStatus = 'available'
            doctor.hospitalId = doctor.hospitalId || hospital?._id
            await doctor.save()
        }
    }

    if ((await Medication.countDocuments()) === 0) {
        await Medication.insertMany(medications)
        console.log(`  medications: +${medications.length}`)
    }

    console.log(`Done. Demo accounts use the password "${PASSWORD}".`)
}

if (require.main === module) {
    if (process.env.NODE_ENV === 'production' && !process.env.MONGO_URI) {
        console.warn('MONGO_URI is not set; skipping demo seed.')
        process.exit(0)
    }
    seedDemo()
        .then(() => mongoose.disconnect())
        .catch((err) => { console.error(err); process.exit(1) })
}

module.exports = { seedDemo, ACCOUNTS, PASSWORD }

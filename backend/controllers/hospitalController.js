const Hospital = require('../models/hospital')

exports.getNearbyHospitals = async (req, res) => {
    try {
        const { location } = req.query
        const hospitals = await Hospital.find({
            location: { $regex: location, $options: 'i' }
        }).populate('doctors')
        res.json(hospitals)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const EDITABLE_FIELDS = ['name', 'location', 'specialization', 'phone', 'latitude', 'longitude']

const pickHospitalFields = (body) => {
    const data = {}
    for (const key of EDITABLE_FIELDS) {
        if (body[key] !== undefined) data[key] = body[key]
    }
    for (const key of ['latitude', 'longitude']) {
        if (data[key] === '' || data[key] === null) data[key] = null
        else if (data[key] !== undefined) data[key] = Number(data[key])
    }
    return data
}

exports.createHospital = async (req, res) => {
    try {
        const data = pickHospitalFields(req.body)
        if (!data.name || !data.location) {
            return res.status(400).json({ message: 'Name and location are required' })
        }
        const hospital = await Hospital.create(data)
        res.status(201).json(hospital)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.updateHospital = async (req, res) => {
    try {
        const hospital = await Hospital.findByIdAndUpdate(req.params.id, pickHospitalFields(req.body), { new: true, runValidators: true })
        if (!hospital) return res.status(404).json({ message: 'Hospital not found' })
        res.json(hospital)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.deleteHospital = async (req, res) => {
    try {
        const hospital = await Hospital.findByIdAndDelete(req.params.id)
        if (!hospital) return res.status(404).json({ message: 'Hospital not found' })
        res.json({ message: 'Hospital deleted' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

exports.getAllHospitals = async (req, res) => {
    try {
        const hospitals = await Hospital.find().populate('doctors')
        res.json(hospitals)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


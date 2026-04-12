/**
 * Seed script — run once after deployment to create initial HR admin
 * Usage: node src/utils/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const TransferCycle = require('../models/TransferCycle');

const MONGO_URI = process.env.MONGODB_URI;
if (!MONGO_URI) { console.error('MONGODB_URI not set in .env'); process.exit(1); }

const seedData = {
  hrAdmin: {
    employeeId: 'HR0001',
    name: 'HR Administrator',
    email: 'hr.admin@bescom.karnataka.gov.in',
    phone: '9876543210',
    password: 'BescomHR@2025',
    role: 'hr_corporate',
    joiningDate: new Date('2010-01-15'),
    dateOfBirth: new Date('1975-06-20'),
    designation: 'Asst. General Manager (HR)',
    group: 'C',
    isVerified: true,
    isActive: true,
    currentPosting: {
      zone: 'Corporate',
      circle: 'Head Office',
      division: 'HR Division',
      subDivision: 'Transfer Cell',
      section: 'Transfer Management',
      postingSince: new Date('2018-04-01')
    }
  },
  officeAdmins: [
    {
      employeeId: 'OA0001',
      name: 'Jayanagar Division Admin',
      email: 'admin.jayanagar@bescom.karnataka.gov.in',
      phone: '9845012345',
      password: 'Office@2025',
      role: 'office_admin',
      joiningDate: new Date('2015-03-10'),
      dateOfBirth: new Date('1980-08-15'),
      designation: 'Junior Engineer',
      group: 'C',
      isVerified: true,
      isActive: true,
      currentPosting: {
        zone: 'Southern Zone', circle: 'Bengaluru South Circle',
        division: 'Jayanagar Division', subDivision: 'BTM Layout Sub-division',
        section: 'BTM 2nd Stage O&M', postingSince: new Date('2019-06-01')
      },
      managedUnit: {
        unitType: 'division', zone: 'Southern Zone',
        circle: 'Bengaluru South Circle', division: 'Jayanagar Division'
      }
    },
    {
      employeeId: 'OA0002',
      name: 'Rajajinagar Division Admin',
      email: 'admin.rajajinagar@bescom.karnataka.gov.in',
      phone: '9845023456',
      password: 'Office@2025',
      role: 'office_admin',
      joiningDate: new Date('2016-07-22'),
      dateOfBirth: new Date('1982-03-11'),
      designation: 'Junior Engineer',
      group: 'C',
      isVerified: true,
      isActive: true,
      currentPosting: {
        zone: 'Northern Zone', circle: 'Bengaluru North Circle',
        division: 'Rajajinagar Division', subDivision: 'Vijayanagar Sub-division',
        section: 'Vijayanagar O&M', postingSince: new Date('2020-01-15')
      },
      managedUnit: {
        unitType: 'division', zone: 'Northern Zone',
        circle: 'Bengaluru North Circle', division: 'Rajajinagar Division'
      }
    }
  ],
  sampleEmployees: [
    {
      employeeId: 'EMP0001',
      name: 'Ravi Kumar S',
      email: 'ravi.kumar@bescom.karnataka.gov.in',
      phone: '9900112233',
      password: 'Employee@2025',
      role: 'employee',
      joiningDate: new Date('2017-06-14'),
      dateOfBirth: new Date('1985-04-22'),
      designation: 'Junior Engineer',
      group: 'C',
      isVerified: true,
      isActive: true,
      currentPosting: {
        zone: 'Southern Zone', circle: 'Bengaluru South Circle',
        division: 'Jayanagar Division', subDivision: 'BTM Layout Sub-division',
        section: 'BTM 2nd Stage O&M', postingSince: new Date('2017-08-01')
      }
    },
    {
      employeeId: 'EMP0002',
      name: 'Sunita Patil',
      email: 'sunita.patil@bescom.karnataka.gov.in',
      phone: '9900223344',
      password: 'Employee@2025',
      role: 'employee',
      joiningDate: new Date('2018-10-02'),
      dateOfBirth: new Date('1988-11-30'),
      designation: 'Assistant Engineer',
      group: 'C',
      isVerified: true,
      isActive: true,
      currentPosting: {
        zone: 'Southern Zone', circle: 'Bengaluru South Circle',
        division: 'Basavanagudi Division', subDivision: 'Basavanagudi Sub-division',
        section: 'Gandhi Bazaar O&M', postingSince: new Date('2018-12-01')
      }
    },
    {
      employeeId: 'EMP0003',
      name: 'Anand Nair',
      email: 'anand.nair@bescom.karnataka.gov.in',
      phone: '9900334455',
      password: 'Employee@2025',
      role: 'employee',
      joiningDate: new Date('2019-03-20'),
      dateOfBirth: new Date('1990-07-05'),
      designation: 'Junior Engineer',
      group: 'C',
      isVerified: true,
      isActive: true,
      currentPosting: {
        zone: 'Southern Zone', circle: 'Bengaluru South Circle',
        division: 'Jayanagar Division', subDivision: 'BTM Layout Sub-division',
        section: 'BTM 2nd Stage O&M', postingSince: new Date('2019-05-01')
      }
    },
    {
      employeeId: 'EMP0004',
      name: 'Meena Devi R',
      email: 'meena.devi@bescom.karnataka.gov.in',
      phone: '9900445566',
      password: 'Employee@2025',
      role: 'employee',
      joiningDate: new Date('2020-08-10'),
      dateOfBirth: new Date('1992-01-18'),
      designation: 'Junior Lineman',
      group: 'D',
      isVerified: true,
      isActive: true,
      currentPosting: {
        zone: 'Northern Zone', circle: 'Bengaluru North Circle',
        division: 'Malleshwaram Division', subDivision: 'Sadashivanagar Sub-division',
        section: 'Sadashivanagar O&M', postingSince: new Date('2020-10-01')
      }
    }
  ]
};

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Create HR admin
    const hrExists = await User.findOne({ employeeId: seedData.hrAdmin.employeeId });
    if (!hrExists) {
      await User.create(seedData.hrAdmin);
      console.log('✓ HR Admin created — login: HR0001 / BescomHR@2025');
    } else {
      console.log('⚠ HR Admin already exists, skipping');
    }

    // Create office admins
    for (const oa of seedData.officeAdmins) {
      const exists = await User.findOne({ employeeId: oa.employeeId });
      if (!exists) {
        await User.create(oa);
        console.log(`✓ Office Admin created: ${oa.employeeId} / Office@2025`);
      }
    }

    // Create sample employees
    for (const emp of seedData.sampleEmployees) {
      const exists = await User.findOne({ employeeId: emp.employeeId });
      if (!exists) {
        await User.create(emp);
        console.log(`✓ Sample employee created: ${emp.employeeId} — ${emp.name}`);
      }
    }

    // Create a sample transfer cycle
    const cycleExists = await TransferCycle.findOne({ financialYear: '2025-26' });
    if (!cycleExists) {
      const hr = await User.findOne({ employeeId: 'HR0001' });
      await TransferCycle.create({
        name: 'Annual Transfer 2025-26',
        financialYear: '2025-26',
        status: 'application_open',
        vacancyDeadline:      new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        applicationStartDate: new Date(),
        applicationEndDate:   new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        createdBy: hr?._id,
        notes: 'First annual transfer cycle — seeded automatically'
      });
      console.log('✓ Sample transfer cycle created (open for 30 days)');
    }

    console.log('\n--- Seed complete ---');
    console.log('Login credentials:');
    console.log('  HR Admin:     HR0001    / BescomHR@2025');
    console.log('  Office Admin: OA0001    / Office@2025');
    console.log('  Employee:     EMP0001   / Employee@2025');

  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();

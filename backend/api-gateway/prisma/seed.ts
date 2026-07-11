import { PrismaClient, Role, ServiceCategory } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password123!', 12);

  await prisma.user.upsert({
    where: { email: 'patient@example.com' },
    update: {},
    create: { email: 'patient@example.com', name: 'Patient User', phone: '+1 555 010 1000', passwordHash, role: Role.USER }
  });

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', name: 'Platform Admin', passwordHash, role: Role.PLATFORM_ADMIN }
  });

  const catalog = [
    {
      name: 'MRI Scan',
      normalizedName: 'mri',
      category: ServiceCategory.SCAN,
      synonyms: ['mri', 'mri brain', 'magnetic resonance imaging'],
      requiredDepartment: 'Imaging',
      requiredEquipment: ['MRI Machine']
    },
    {
      name: 'Blood Test',
      normalizedName: 'blood-test',
      category: ServiceCategory.TEST,
      synonyms: ['blood test', 'cbc', 'lab test', 'pathology test'],
      requiredDepartment: 'Pathology',
      requiredEquipment: ['Automated Analyzer']
    },
    {
      name: 'CT Scan',
      normalizedName: 'ct-scan',
      category: ServiceCategory.SCAN,
      synonyms: ['ct scan', 'computed tomography'],
      requiredDepartment: 'Imaging',
      requiredEquipment: ['CT Scanner']
    },
    {
      name: 'Kidney Stone Surgery',
      normalizedName: 'kidney-stone-surgery',
      category: ServiceCategory.SURGERY,
      synonyms: ['kidney stone surgery', 'kidney operation', 'laser lithotripsy'],
      requiredDepartment: 'Urology',
      requiredEquipment: ['Laser Lithotripsy']
    },
    {
      name: 'Diabetes Consultation',
      normalizedName: 'diabetes-consultation',
      category: ServiceCategory.CONSULTATION,
      synonyms: ['diabetes consultation', 'sugar doctor', 'diabetes diagnosis'],
      requiredDepartment: 'Endocrinology',
      requiredEquipment: ['HbA1c Analyzer']
    },
    {
      name: 'Heart Surgery',
      normalizedName: 'heart-surgery',
      category: ServiceCategory.SURGERY,
      synonyms: ['heart surgery', 'cardiac surgery', 'bypass surgery'],
      requiredDepartment: 'Cardiology',
      requiredEquipment: ['Cath Lab']
    },
    {
      name: 'Eye Checkup',
      normalizedName: 'eye-checkup',
      category: ServiceCategory.CONSULTATION,
      synonyms: ['eye checkup', 'eye operation', 'ophthalmology'],
      requiredDepartment: 'Ophthalmology',
      requiredEquipment: ['OCT Scanner']
    }
  ];

  for (const service of catalog) {
    await prisma.healthcareService.upsert({
      where: { normalizedName: service.normalizedName },
      update: service,
      create: service
    });
  }

  const facilities = ['ICU', 'Pharmacy', 'Parking', 'Digital Reports', 'Wheelchair Access', 'Emergency Room'];
  const equipment = ['MRI Machine', 'CT Scanner', 'Digital X-Ray', 'Automated Analyzer', 'Laser Lithotripsy', 'Cath Lab', 'OCT Scanner'];
  const insurance = ['Aetna', 'Blue Cross', 'Cigna', 'United Health'];

  for (const name of facilities) await prisma.facility.upsert({ where: { name }, update: {}, create: { name } });
  for (const name of equipment) await prisma.equipment.upsert({ where: { name }, update: {}, create: { name } });
  for (const name of insurance) await prisma.insuranceProvider.upsert({ where: { name }, update: {}, create: { name } });

  const hospitalData = [
    { name: 'Apollo City Hospital', slug: 'apollo-city-hospital', type: 'Multi-specialty', address: 'MG Road Medical District', phone: '+1 555 010 1001', lat: 40.7128, lng: -74.006, googleRating: 4.8, emergency: true, open24x7: true },
    { name: 'Practo Prime Diagnostics', slug: 'practo-prime-diagnostics', type: 'Diagnostics', address: 'Green Park Health Avenue', phone: '+1 555 010 1002', lat: 40.721, lng: -74.001, googleRating: 4.6, emergency: false, open24x7: false },
    { name: 'CarePlus Surgical Centre', slug: 'careplus-surgical-centre', type: 'Surgical Center', address: 'Central Surgery Complex', phone: '+1 555 010 1003', lat: 40.706, lng: -74.012, googleRating: 4.7, emergency: true, open24x7: true }
  ];

  for (const item of hospitalData) {
    const hospital = await prisma.hospital.upsert({
      where: { slug: item.slug },
      update: item,
      create: { ...item, isVerified: true, photoUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80' }
    });

    for (const facilityName of facilities.slice(0, 4)) {
      const facility = await prisma.facility.findUniqueOrThrow({ where: { name: facilityName } });
      await prisma.hospitalFacility.upsert({ where: { hospitalId_facilityId: { hospitalId: hospital.id, facilityId: facility.id } }, update: {}, create: { hospitalId: hospital.id, facilityId: facility.id } });
    }

    for (const equipmentName of equipment.slice(0, 5)) {
      const itemEquipment = await prisma.equipment.findUniqueOrThrow({ where: { name: equipmentName } });
      await prisma.hospitalEquipment.upsert({ where: { hospitalId_equipmentId: { hospitalId: hospital.id, equipmentId: itemEquipment.id } }, update: {}, create: { hospitalId: hospital.id, equipmentId: itemEquipment.id } });
    }

    for (const insuranceName of insurance.slice(0, 3)) {
      const provider = await prisma.insuranceProvider.findUniqueOrThrow({ where: { name: insuranceName } });
      await prisma.hospitalInsurance.upsert({ where: { hospitalId_insuranceId: { hospitalId: hospital.id, insuranceId: provider.id } }, update: {}, create: { hospitalId: hospital.id, insuranceId: provider.id } });
    }
  }

  const allHospitals = await prisma.hospital.findMany();
  const allServices = await prisma.healthcareService.findMany();
  for (const hospital of allHospitals) {
    for (const service of allServices) {
      const basePrice = service.category === ServiceCategory.SURGERY ? 1200 : service.category === ServiceCategory.SCAN ? 180 : 75;
      const hospitalService = await prisma.hospitalService.upsert({
        where: { hospitalId_serviceId: { hospitalId: hospital.id, serviceId: service.id } },
        update: {},
        create: { hospitalId: hospital.id, serviceId: service.id, price: basePrice + Math.floor(Math.random() * 90) }
      });

      for (let day = 0; day < 5; day++) {
        const startsAt = new Date();
        startsAt.setDate(startsAt.getDate() + day);
        startsAt.setHours(9 + day, 0, 0, 0);
        const endsAt = new Date(startsAt);
        endsAt.setMinutes(endsAt.getMinutes() + 30);
        await prisma.appointmentSlot.create({ data: { hospitalServiceId: hospitalService.id, startsAt, endsAt, capacity: 4 } });
      }
    }
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });


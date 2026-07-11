import { ServiceCategory } from '@prisma/client';
import { ServiceCatalogRepository } from '../repositories/service-catalog.repository';

type AnalyzedSearch = {
  originalQuery: string;
  searchTerm: string;
  category: string;
  department: string;
  equipment: string[];
  synonyms: string[];
  serviceIds: string[];
};

const categoryHints: Record<string, { category: ServiceCategory; department: string; equipment: string[]; searchTerm: string; synonyms: string[] }> = {
  mri: { category: ServiceCategory.SCAN, department: 'Imaging', equipment: ['MRI Machine'], searchTerm: 'MRI', synonyms: ['mri brain', 'magnetic resonance imaging'] },
  'ct scan': { category: ServiceCategory.SCAN, department: 'Imaging', equipment: ['CT Scanner'], searchTerm: 'CT Scan', synonyms: ['computed tomography'] },
  'blood test': { category: ServiceCategory.TEST, department: 'Pathology', equipment: ['Automated Analyzer'], searchTerm: 'Blood Test', synonyms: ['cbc', 'lab test'] },
  'kidney stone': { category: ServiceCategory.SURGERY, department: 'Urology', equipment: ['Laser Lithotripsy'], searchTerm: 'Kidney Stone Surgery', synonyms: ['kidney operation'] },
  diabetes: { category: ServiceCategory.CONSULTATION, department: 'Endocrinology', equipment: ['HbA1c Analyzer'], searchTerm: 'Diabetes Consultation', synonyms: ['sugar doctor', 'diabetes diagnosis'] },
  heart: { category: ServiceCategory.SURGERY, department: 'Cardiology', equipment: ['Cath Lab'], searchTerm: 'Heart Surgery', synonyms: ['cardiac surgery', 'heart checkup'] },
  eye: { category: ServiceCategory.CONSULTATION, department: 'Ophthalmology', equipment: ['OCT Scanner'], searchTerm: 'Eye Checkup', synonyms: ['eye operation'] }
};

export class HealthcareSearchEngineService {
  constructor(private readonly catalog = new ServiceCatalogRepository()) {}

  async analyze(query: string): Promise<AnalyzedSearch> {
    const normalized = query.toLowerCase().trim();
    const hintKey = Object.keys(categoryHints).find((key) => normalized.includes(key));
    const hint = hintKey ? categoryHints[hintKey] : categoryHints['blood test'];
    const matching = await this.catalog.findMatching(hint.searchTerm);
    const fallback = matching.length ? matching : await this.catalog.findByCategory(hint.category);

    return {
      originalQuery: query,
      searchTerm: hint.searchTerm,
      category: hint.category,
      department: hint.department,
      equipment: hint.equipment,
      synonyms: hint.synonyms,
      serviceIds: fallback.map((service) => service.id)
    };
  }
}


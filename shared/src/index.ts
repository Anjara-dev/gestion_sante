export interface FhirResource {
  resourceType: string;
  id?: string;
  [key: string]: unknown;
}

export interface PatientPayload {
  resourceType: 'Patient';
  id: string;
  name: Array<{ given: string[]; family: string }>;
}

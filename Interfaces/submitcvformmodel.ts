export interface SubmitCVFormModel {
    general: string;
    phone: string;
    dob: string;
    gender: string;
    nationality: string;
    salutation: string;
    nationalId: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    rightToWork: string;
    documentType: string;
    preferredJobType: string;
    willingToTravel: string;
    willingToRelocate: string;
    ownACar: string;
    skill1: string;
    skill2: string;
    skill3: string;
}

export function generateRandomSubmitCVFormData(): SubmitCVFormModel {
    const randomPhone = `+61${Math.floor(100000000 + Math.random() * 900000000)}`;
    const randomDob = `${randomInt(1970, 2000)}-${randomInt(1, 12).toString().padStart(2, '0')}-${randomInt(1, 28).toString().padStart(2, '0')}`;
    const genders = ['Female', 'Not Specific'];
    const nationalities = ['Australian', 'New Zealander', 'British', 'Indian'];
    const jobTypes = ['Full Time', 'Part Time'];
    const skills = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'SQL'];

    return {
        general: `Test user ${Math.random().toString(36).substring(2, 8)}`,
        phone: randomPhone,
        dob: randomDob,
        gender: randomChoice(genders),
        nationality: randomChoice(nationalities),
        salutation: "mss",
        nationalId: `${Math.floor(100000000 + Math.random() * 900000000)}`,
        address: `${randomInt(1, 999)} Test Street`,
        city: 'Amman',
        postalCode: `${randomInt(1000, 9999)}`,
        country: 'Jordan',
        rightToWork: 'Jordan',
        documentType: "pdf",
        preferredJobType: randomChoice(jobTypes),
        willingToTravel: "Yes",
        willingToRelocate: "Yes",
        ownACar: "No",
        skill1: randomChoice(skills),
        skill2: randomChoice(skills),
        skill3: randomChoice(skills),
    };
}

function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}
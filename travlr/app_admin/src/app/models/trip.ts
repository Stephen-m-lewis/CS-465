// Stephen Lewis
// Matches the trip fields in the MongoDB model.
export interface Trip {
    _id?: string;
    code: string;
    name: string;
    length: string;
    start: string;
    resort: string;
    perPerson: string;
    image: string;
    description: string;
}

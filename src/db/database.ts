import Dexie, { type Table} from "dexie";

export interface Customer {
    id: string,
    name: string,
    email: string,
    address: string,
    hourlyRate: number,
    createdAt: Date,
    updatedAt: Date
}

export interface ServiceLog {
    id: string,
    customerId: string,
    date: string,
    hoursWorked: number,
    notes?: string,
    isSynced: boolean,
    createdAt: Date,
    updatedAt: Date
}

export class LocalServicesDatabase extends Dexie {
    customers!: Table<Customer, string>;
    service_logs!: Table<ServiceLog, string>;

    constructor() {
        super("LocalServicesDatabase");
        this.version(1).stores({
            customers: "id, name, email",
            service_logs: "id, customerId, date, isSynced"
        });
    }
}

export const db = new LocalServicesDatabase();
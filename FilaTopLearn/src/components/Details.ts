export class Details {
    private additionalInfo: Record<string, any>;

    constructor() {
        this.additionalInfo = {};
    }

    getDetails(key: string): any {
        return this.additionalInfo[key];
    }

    updateDetails(key: string, value: any): void {
        this.additionalInfo[key] = value;
    }
}
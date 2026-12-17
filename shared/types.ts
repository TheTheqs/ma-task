export type Task = {
    id: string;
    externalId?: string;
    title: string;
    context: string;
    actions: string[];
    results: string;
    unforeseenIssues?: string;
    startDate: Date;
    endDate?: Date;
    credits?: string[];
    tags: string[];
}

export type Activity = {
    id: string;
    title: string;
    description: string;
    companions?: string[];
    results: string;
    startDate: Date;
    endDate?: Date;
    tags: string[];
}
export type Task = {
    id: string;
    externalId?: string;
    title: string;
    context: string;
    actions: string[];
    results: string;
    unforeseenIssues?: string;
    period: Period;
    credits?: string[];
    tags: Tag[];
}

export type Activity = {
    id: string;
    title: string;
    description: string;
    companions?: string[];
    results: string;
    period: Period;
    tags: Tag[];
}

export type Tag = {
    id: string;
    name: string;
    description?: string;
}

export type Period = {
    start: Date;
    end?: Date;
}
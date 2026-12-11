export function asset(folder: string): string {
    return `${import.meta.env.BASE_URL}${folder}`;
}

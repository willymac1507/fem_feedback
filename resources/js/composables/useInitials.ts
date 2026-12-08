export type UseInitialsReturn = {
    getInitials: (fullName?: string) => string;
};

function getInitial(name: string): string {
    return Array.from(name)[0] ?? '';
}

export function getInitials(fullName?: string): string {
    if (!fullName) {
        return '';
    }

    const names = fullName.trim().split(/\s+/u).filter(Boolean);

    if (names.length === 0) {
        return '';
    }

    if (names.length === 1) {
        return getInitial(names[0]).toUpperCase();
    }

    return `${getInitial(names[0])}${getInitial(names[names.length - 1])}`.toUpperCase();
}

export function useInitials(): UseInitialsReturn {
    return {getInitials};
}

export function capitalise(word: string): string {
    let hyphenPosition: number = word.indexOf('-')
    if (hyphenPosition !== -1) {
        let firstWord = word.slice(0, hyphenPosition)
        let lastWord = word.slice(hyphenPosition + 1)
        return firstWord[0].toUpperCase() + firstWord.slice(1) + '-' + lastWord[0].toUpperCase() + lastWord.slice(1)
    }
    return word[0].toUpperCase() + word.slice(1);
}

